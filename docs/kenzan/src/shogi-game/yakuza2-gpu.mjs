const CAMERA_HEIGHT = 9;
const BOARD_WIDTH = 9;
const BOARD_HEIGHT = 9.9;
const MAX_PIECES = 81;
const INSTANCE_FLOATS = 8;

const shader = /* wgsl */ `
  struct MeshVertex {
    positionU: vec4f,
    normalV: vec4f,
    face: vec4f,
  }

  struct Camera {
    projection: vec4f,
    setup: vec4f,
  }

  struct VertexOutput {
    @builtin(position) position: vec4f,
    @location(0) uv: vec2f,
    @location(1) labelUV: vec2f,
    @location(2) @interpolate(flat) appearance: vec3f,
  }

  @group(0) @binding(0) var<storage, read> mesh: array<MeshVertex>;
  @group(0) @binding(1) var<storage, read> tints: array<mat3x3f>;
  @group(0) @binding(2) var pieceSampler: sampler;
  @group(0) @binding(3) var pieceTexture: texture_2d<f32>;
  @group(0) @binding(4) var labelSampler: sampler;
  @group(0) @binding(5) var labelTexture: texture_2d<f32>;
  @group(1) @binding(0) var<uniform> camera: Camera;

  @vertex fn vertexMain(
    @builtin(vertex_index) vertexIndex: u32,
    @location(0) placement: vec4f,
    @location(1) appearance: vec4f,
  ) -> VertexOutput {
    let vertex = mesh[u32(placement.w) * u32(camera.setup.y) + vertexIndex];
    let local = vertex.positionU.xyz;
    let facing = vec3f(appearance.x, appearance.x, 1.0);
    let world = local * facing + placement.xyz;
    let distance = camera.setup.x - world.z;
    let projection = camera.projection;
    let xy = world.xy * camera.setup.x * projection.xy + distance * projection.zw;
    let light = normalize(vec3f(-0.35, -0.5, 0.82));
    let shade = 0.36 + 0.64 * max(dot(vertex.normalV.xyz * facing, light), 0.0);
    let labelY = (local.y + 0.55) / 1.1;
    var out: VertexOutput;
    out.position = vec4f(xy, distance - 0.1, distance);
    out.uv = vec2f(vertex.positionU.w, vertex.normalV.w);
    out.labelUV = vec2f(local.x + 0.5, (appearance.z + labelY) / camera.setup.z);
    out.appearance = vec3f(shade, appearance.y, select(0.0, vertex.face.x, appearance.z >= 0.0));
    return out;
  }

  @fragment fn fragmentMain(in: VertexOutput) -> @location(0) vec4f {
    let wood = textureSample(pieceTexture, pieceSampler, in.uv);
    if wood.a <= 0.25 { discard; }
    let adjusted = tints[u32(in.appearance.y)] * (wood.rgb * in.appearance.x);
    var color = clamp(adjusted, vec3f(0.0), vec3f(1.0));
    if in.appearance.z > 0.0 {
      let label = textureSampleLevel(labelTexture, labelSampler, in.labelUV, 0.0);
      color = mix(color, label.rgb, label.a);
    }
    return vec4f(color, 1.0);
  }
`;

function triangleNormal(a, b, c) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
  const v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
  const normal = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const length = Math.hypot(...normal);
  if (!length) return [0, 0, 1];
  return normal.map(value => value * (normal[2] < 0 ? -1 : 1) / length);
}

function packMesh(meshes) {
  const forms = Object.keys(meshes);
  const verticesPerForm = Math.max(...forms.map(form => meshes[form].triangles.length * 3));
  const packed = new Float32Array(forms.length * verticesPerForm * 12);
  for (const [row, form] of forms.entries()) {
    const { vertices, triangles } = meshes[form];
    const levels = vertices.map(vertex => vertex[2]);
    const halfway = (Math.min(...levels) + Math.max(...levels)) / 2;
    let offset = row * verticesPerForm * 12;
    for (const triangle of triangles) {
      const points = triangle.map(index => vertices[index]);
      const normal = triangleNormal(...points);
      const face = Number(points.every(vertex => vertex[2] > halfway));
      for (const [x, y, z, u, v] of points) {
        packed.set([x, y, z, u, ...normal, v, face], offset);
        offset += 12;
      }
    }
  }
  return { packed, verticesPerForm, formIndex: new Map(forms.map((form, row) => [form, row])) };
}

function saturation(amount, weights = [.213, .715, .072]) {
  return weights.map((_, row) => weights.map((weight, column) =>
    weight * (1 - amount) + (row === column ? amount : 0)));
}

function hueRotation(degrees) {
  const radians = degrees * Math.PI / 180;
  const c = Math.cos(radians);
  const s = Math.sin(radians);
  return [
    [.213 + .787 * c - .213 * s, .715 - .715 * c - .715 * s, .072 - .072 * c + .928 * s],
    [.213 - .213 * c + .143 * s, .715 + .285 * c + .140 * s, .072 - .072 * c - .283 * s],
    [.213 - .213 * c - .787 * s, .715 - .715 * c + .715 * s, .072 + .928 * c + .072 * s],
  ];
}

function compose(left, right) {
  return left.map(row => right[0].map((_, column) =>
    row.reduce((sum, value, index) => sum + value * right[index][column], 0)));
}

const tintDefinitions = [
  ['', saturation(1)],
  ['P', saturation(.7)],
  ['L', compose(saturation(.85), hueRotation(78))],
  ['N', hueRotation(156)],
  ['S', saturation(.12, [.2126, .7152, .0722]).map(row => row.map(value => value * 1.13))],
  ['G', compose(saturation(1.65), hueRotation(18)).map(row => row.map(value => value * 1.1))],
  ['B', compose(saturation(1.15), hueRotation(220))],
  ['R', compose(saturation(1.3), hueRotation(-33))],
  ['K', compose(saturation(1.25), hueRotation(286))],
];
const tintIndex = new Map(tintDefinitions.map(([name], index) => [name, index]));
const packedTints = new Float32Array(tintDefinitions.flatMap(([, rows]) =>
  rows.flatMap((_, column) => [...rows.map(row => row[column]), 0])));

export async function createYakuza2Gpu(window, assets) {
  const gpu = window.isSecureContext && window.navigator.gpu;
  if (!gpu) throw new Error('WebGPU is unavailable on this page.');
  const adapter = await gpu.requestAdapter();
  if (!adapter) throw new Error('The browser did not provide a WebGPU adapter.');
  const device = await adapter.requestDevice();
  const { GPUBufferUsage: buffers, GPUTextureUsage: textures } = window;
  const format = gpu.getPreferredCanvasFormat();
  const sampleCount = window.devicePixelRatio >= 2 ? 1 : 4;
  const surfaces = new Set();
  const sharedResources = [];
  let disposed = false;
  let deviceLost = false;
  const lost = device.lost.then(info => {
    deviceLost = true;
    return info;
  });

  function dispose() {
    if (disposed) return;
    disposed = true;
    for (const surface of surfaces) surface.dispose();
    for (const resource of sharedResources) resource.destroy();
    device.destroy();
  }

  function uploadBuffer(data) {
    const buffer = device.createBuffer({ size: data.byteLength, usage: buffers.STORAGE | buffers.COPY_DST });
    sharedResources.push(buffer);
    device.queue.writeBuffer(buffer, 0, data);
    return buffer;
  }

  async function uploadTexture(image) {
    const source = image && await window.createImageBitmap(image, { premultiplyAlpha: 'none' });
    try {
      const size = { width: source?.width ?? 1, height: source?.height ?? 1 };
      const texture = device.createTexture({
        size, format: 'rgba8unorm',
        usage: textures.TEXTURE_BINDING | textures.COPY_DST | textures.RENDER_ATTACHMENT,
      });
      sharedResources.push(texture);
      if (source) {
        device.queue.copyExternalImageToTexture({ source }, { texture, premultipliedAlpha: false }, size);
      }
      return texture;
    } finally {
      source?.close();
    }
  }

  try {
    const { packed, verticesPerForm, formIndex } = packMesh(assets.meshes);
    const labelIndex = new Map(assets.labelForms?.map((form, index) => [form, index]));
    const mesh = uploadBuffer(packed);
    const tints = uploadBuffer(packedTints);
    const pieceTexture = await uploadTexture(assets.texture);
    const labelTexture = await uploadTexture(assets.labelTexture);
    const module = device.createShaderModule({ code: shader });
    const pipeline = await device.createRenderPipelineAsync({
      layout: 'auto',
      vertex: {
        module, entryPoint: 'vertexMain',
        buffers: [{
          arrayStride: INSTANCE_FLOATS * 4, stepMode: 'instance',
          attributes: [
            { shaderLocation: 0, offset: 0, format: 'float32x4' },
            { shaderLocation: 1, offset: 16, format: 'float32x4' },
          ],
        }],
      },
      fragment: { module, entryPoint: 'fragmentMain', targets: [{ format }] },
      depthStencil: { format: 'depth24plus', depthWriteEnabled: true, depthCompare: 'less' },
      multisample: { count: sampleCount },
    });
    const pieceSampler = device.createSampler({ addressModeU: 'repeat', addressModeV: 'repeat', magFilter: 'linear', minFilter: 'linear' });
    const labelSampler = device.createSampler({ magFilter: 'linear', minFilter: 'linear' });
    const artwork = device.createBindGroup({
      layout: pipeline.getBindGroupLayout(0),
      entries: [
        { binding: 0, resource: { buffer: mesh } },
        { binding: 1, resource: { buffer: tints } },
        { binding: 2, resource: pieceSampler },
        { binding: 3, resource: pieceTexture.createView() },
        { binding: 4, resource: labelSampler },
        { binding: 5, resource: labelTexture.createView() },
      ],
    });

    function createSurface(canvas) {
      if (disposed || deviceLost) throw new Error('The WebGPU device is unavailable.');
      const context = canvas.getContext('webgpu');
      if (!context) throw new Error('The browser could not create a WebGPU canvas.');
      const placement = new Float32Array(MAX_PIECES * INSTANCE_FLOATS);
      const instanceBuffer = device.createBuffer({ size: placement.byteLength, usage: buffers.VERTEX | buffers.COPY_DST });
      const camera = new Float32Array(8);
      camera.set([CAMERA_HEIGHT, verticesPerForm, Math.max(labelIndex.size, 1), 0], 4);
      const cameraBuffer = device.createBuffer({ size: camera.byteLength, usage: buffers.UNIFORM | buffers.COPY_DST });
      let attachments;
      let destroyed = false;
      const surface = { draw, dispose: destroySurface };
      surfaces.add(surface);

      function destroySurface() {
        if (destroyed) return;
        destroyed = true;
        context.unconfigure();
        attachments?.depth.destroy();
        attachments?.color?.destroy();
        cameraBuffer.destroy();
        instanceBuffer.destroy();
        surfaces.delete(surface);
      }

      function sizeToViewport(width, height, pixelRatio) {
        const scale = Math.min(pixelRatio, device.limits.maxTextureDimension2D / Math.max(width, height));
        const size = [Math.max(1, Math.round(width * scale)), Math.max(1, Math.round(height * scale))];
        if (attachments && canvas.width === size[0] && canvas.height === size[1]) return;
        attachments?.depth.destroy();
        attachments?.color?.destroy();
        [canvas.width, canvas.height] = size;
        const depth = device.createTexture({ size, format: 'depth24plus', usage: textures.RENDER_ATTACHMENT, sampleCount });
        const color = sampleCount > 1 ? device.createTexture({ size, format, usage: textures.RENDER_ATTACHMENT, sampleCount }) : undefined;
        attachments = { depth, depthView: depth.createView(), color, colorView: color?.createView() };
      }

      let projection;
      try {
        context.configure({ device, format, alphaMode: 'premultiplied' });
        projection = device.createBindGroup({
          layout: pipeline.getBindGroupLayout(1),
          entries: [{ binding: 0, resource: { buffer: cameraBuffer } }],
        });
      } catch (error) {
        destroySurface();
        throw error;
      }

      function draw(pieces, { width, height, boardWidth, boardHeight, centerX = 0, centerY = 0,
        pixelRatio = window.devicePixelRatio || 1 }) {
        if (destroyed || deviceLost || !width || !height || !boardWidth || !boardHeight) return false;
        if (pieces.length > MAX_PIECES) return false;
        let offset = 0;
        for (const piece of pieces) {
          const index = formIndex.get(piece.form);
          if (index === undefined) return false;
          placement[offset++] = piece.x;
          placement[offset++] = piece.y;
          placement[offset++] = piece.lift ?? 0;
          placement[offset++] = index;
          placement[offset++] = piece.away ? -1 : 1;
          placement[offset++] = tintIndex.get(piece.tint) ?? 0;
          placement[offset++] = piece.labels && assets.labelTexture ? labelIndex.get(piece.form) ?? -1 : -1;
          placement[offset++] = 0;
        }
        sizeToViewport(width, height, pixelRatio);
        camera[0] = 2 * boardWidth / (BOARD_WIDTH * width);
        camera[1] = -2 * boardHeight / (BOARD_HEIGHT * height);
        camera[2] = -2 * centerX / width;
        camera[3] = 2 * centerY / height;
        device.queue.writeBuffer(cameraBuffer, 0, camera);
        if (offset) device.queue.writeBuffer(instanceBuffer, 0, placement, 0, offset);

        const output = context.getCurrentTexture().createView();
        const encoder = device.createCommandEncoder();
        const pass = encoder.beginRenderPass({
          colorAttachments: [{
            view: attachments.colorView ?? output,
            resolveTarget: attachments.colorView ? output : undefined,
            clearValue: [0, 0, 0, 0], loadOp: 'clear', storeOp: attachments.colorView ? 'discard' : 'store',
          }],
          depthStencilAttachment: { view: attachments.depthView, depthClearValue: 1, depthLoadOp: 'clear', depthStoreOp: 'discard' },
        });
        pass.setPipeline(pipeline);
        pass.setBindGroup(0, artwork);
        pass.setBindGroup(1, projection);
        pass.setVertexBuffer(0, instanceBuffer);
        pass.draw(verticesPerForm, pieces.length);
        pass.end();
        device.queue.submit([encoder.finish()]);
        return true;
      }

      return surface;
    }

    return { createSurface, dispose, lost };
  } catch (error) {
    dispose();
    throw error;
  }
}
