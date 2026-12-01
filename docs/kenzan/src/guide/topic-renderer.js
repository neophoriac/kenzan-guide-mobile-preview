// Topic elements stay connected so completion, save sync and the tools keep
// their existing controls and state. Hidden pages take no layout or paint.
function mountGuideTopics(root) {
  const registry = JSON.parse(document.getElementById('guide-topic-registry').textContent);
  const pages = new Map([...root.querySelectorAll('[data-guide-topic]')].map(page => [page.dataset.guideTopic, page]));
  const topics = new Map([...registry.tools, ...registry.groups.flatMap(group => group.topics)].map(topic => [topic.id, topic]));
  const announcement = document.getElementById('guide-topic-announcement');
  const initialTopic = registry.groups[0].topics[0].id;
  let current;
  let page;

  function resolve(id) {
    return Object.hasOwn(registry.anchors, id) ? registry.anchors[id] : initialTopic;
  }

  function show(id, { announce = false } = {}) {
    if (id === current) return false;
    for (const dialog of page?.querySelectorAll('dialog[open]') ?? []) dialog.close();
    for (const [key, element] of pages) element.hidden = key !== id;
    current = id;
    page = pages.get(id);
    const topic = topics.get(id);
    document.title = topic.title + ' · ' + kenzanViews.title;
    if (announce) announcement.textContent = topic.title;
    page.dispatchEvent(new CustomEvent('kenzan:topic-shown', { bubbles: true }));
    return true;
  }

  return { registry, resolve, show, get page() { return page; }, get current() { return current; } };
}
