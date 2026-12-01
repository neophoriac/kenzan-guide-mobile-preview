function mountTopicFilters(layout, signal) {
  const filters = layout.querySelector('#guide-page-filters');
  const home = filters.parentElement;
  const chapterControls = filters.querySelectorAll('[data-chapter-filter]');

  layout.addEventListener('kenzan:topic-shown', ({ target: page }) => {
    const slot = page.querySelector('[data-topic-filters]');
    (slot ?? home).append(filters);
    for (const control of chapterControls) control.hidden = slot?.dataset.topicFilters !== 'chapter';
  }, { signal });
}
