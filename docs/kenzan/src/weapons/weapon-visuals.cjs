'use strict';
const assert = require('node:assert/strict');
const weaponVisualNote = '<p class="weapon-visual-note">Effect backgrounds use the game’s own sprites, with motion, colors and framing adapted for the guide. Effects that change during play show one version.</p>';

// Web art direction, not native particle parameters. Multi-image textures use
// one visibly separated tile as an illustration; native frame timing is not
// inferred. Normal maps and palette/control textures are never shown as art.
const treatments = {
  e_j_0011_waveface: ['mist', 75], e_j_0014_watersplash_a: ['mist', 80],
  e_j_0021_bldanim_f: ['mist', 85, 4, 4],
  e_j_0081_fireanim_bf: ['flame', 85, 4, 4], e_j_0082_fireanim_beb: ['flame', 85, 4, 4],
  e_j_0090_glass_four: ['sparks', 70, 2, 2], e_j_0091_glow_four: ['aura', 60, 2, 2],
  e_j_0102_hamon_l: ['rays', 70], e_j_0130_kaminari_a: ['arcs', 95],
  e_j_0170_kirari_a: ['sparks', 80], e_j_0181_circle_a: ['aura', 50],
  e_j_0182_circle_b: ['aura', 50], e_j_0233_radialpat_d: ['rays', 65],
  e_j_0234_radialpat_e: ['rays', 70], e_j_0260_sakura: ['petals', 100],
  e_j_0294_smoke_a_white: ['mist', 70], e_j_0296_uneune: ['arcs', 80],
  e_j_0297_waterface: ['mist', 80], e_j_0320_whirl_a: ['rays', 90],
  e_j_0321_whirl_b: ['rays', 60],
  e_j_0354_swordedge_b: ['sweep', 25], e_j_0360_kenatugray_fine: ['sweep', 30],
  e_j_0361_spark_b: ['sparks', 70], e_j_0363_suppari_uv: ['sweep', 30],
  e_o_2001_tubu_a: ['sparks', 40], e_o_2016_tame_hono: ['aura', 65],
  e_o_2032_hit_hikari: ['sparks', 60, 2, 2], e_o_2067_hana_e: ['petals', 100, 2, 2],
  e_o_2081_sakura: ['petals', 100], e_w_1010_ring_blue: ['rays', 85],
};

function buildWeaponVisuals(data, weapons) {
  assert.equal(data.schemaVersion, 1, 'Unsupported weapon visual data');
  const effects = new Map(data.effects.map(effect => [effect.id, effect]));
  const textures = new Map(data.textures.map(texture => [texture.id, texture]));
  const expected = new Map(weapons.map(weapon => [weapon.id, weapon]));
  assert.equal(effects.size, data.effects.length, 'Duplicate native effect');
  assert.equal(textures.size, data.textures.length, 'Duplicate native texture');
  assert.equal(new Set(data.weapons.map(weapon => weapon.id)).size, expected.size, 'Weapon visual coverage differs');
  assert.equal(data.weapons.length, expected.size, 'Weapon visual coverage differs');
  for (const texture of textures.values()) {
    assert(/^assets\/weapon-effects\/[a-z0-9_-]+\.webp$/.test(texture.src), 'Unsafe native effect asset');
    assert(texture.width > 0 && texture.height > 0 && /^[a-f0-9]{64}$/.test(texture.webpSha256));
  }
  for (const effect of effects.values()) {
    assert(['particle', 'conditional'].includes(effect.kind));
    for (const ref of effect.textureRefs) assert(textures.has(ref.textureId), 'Missing native texture reference');
    if (effect.kind === 'conditional') for (const child of effect.children) {
      assert(child.condition && child.qualification, 'Conditional effects need their qualification');
      assert(child.effectId === null || effects.has(child.effectId), 'Missing conditional particle');
    }
  }
  function representative(id, visited = new Set()) {
    assert(effects.has(id) && !visited.has(id), 'Missing or circular native effect');
    const effect = effects.get(id);
    if (effect.kind === 'particle') return { effect, conditional: false };
    // A decorative representative is explicitly not a save-derived state.
    // Select one emitting branch, never union mutually exclusive children.
    const child = effect.children.find(branch => branch.effectId !== null);
    return child ? { ...representative(child.effectId, new Set([...visited, id])), conditional: true, condition: child.condition }
      : { effect: null, conditional: true };
  }
  return new Map(data.weapons.map(weapon => {
    const original = expected.get(weapon.id);
    assert(original && original.name === weapon.name && original.itemId === weapon.itemId, 'Native visual weapon identity differs');
    for (const binding of weapon.bindings) assert(effects.has(binding.effectId), 'Unresolved weapon effect');
    const attached = weapon.bindings.filter(binding => binding.activation === 'attached');
    const candidates = attached.length ? attached : weapon.bindings.filter(binding => binding.activation === 'weapon-event');
    const chosen = candidates.map(binding => representative(binding.effectId));
    const refs = [...new Set(chosen.flatMap(entry => entry.effect?.textureRefs.map(ref => ref.textureId) ?? []))];
    const ranked = refs.map(id => ({ texture: textures.get(id), treatment: treatments[id.replace(/\.dds$/, '')] }))
      .filter(row => row.treatment).sort((a, b) => b.treatment[1] - a.treatment[1] || a.texture.id.localeCompare(b.texture.id));
    const layers = ranked.slice(0, 3).map(({ texture, treatment }) => {
      const columns = treatment[2] ?? 1, rows = treatment[3] ?? 1;
      return { src: texture.src, motion: treatment[0], columns, rows,
        aspect: (texture.width / columns) / (texture.height / rows) };
    });
    // The user observed Sakura Storm's pink aura. This is an authored preview
    // accent, not a claim that the native v8 emitter tint has been decoded.
    if (['weori1023', 'weori7232', 'weori7233'].includes(weapon.id)) {
      const aura = layers.find(layer => layer.motion === 'aura');
      if (aura) aura.color = '#eaa4c3';
    }
    const petal = layers.find(layer => layer.motion === 'petals');
    if (petal && layers.length < 4) layers.push({ ...petal });
    const conditional = chosen.some(entry => entry.conditional);
    const conditions = [...new Set(chosen.map(entry => entry.condition).filter(Boolean))];
    const caption = layers.length ? `${attached.length ? 'Weapon-attached effect preview.' : 'Weapon-event effect preview, shown still.'} ${conditional ? 'One conditional variant is shown; its appearance can change during play. ' : ''}Native sprite artwork with motion, framing and colors adapted for the guide.` : '';
    assert(!weapon.bindings.length || layers.length, 'Bound weapon has no reviewed visual treatment: ' + weapon.name);
    return [weapon.id, { layers, caption, still: !attached.length, conditional, conditions,
      nativeEffects: chosen.flatMap(entry => entry.effect ? [entry.effect.id] : []) }];
  }));
}

module.exports = { buildWeaponVisuals, treatments, weaponVisualNote };
