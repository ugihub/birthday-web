export const HUB_SECTIONS = ['letter', 'gifts', 'memories', 'finale'];

export function createRouter({ initialScene = 'teaser', onChange } = {}) {
  const visitedHubSections = new Set();
  const subscribers = new Set();
  if (typeof onChange === 'function') subscribers.add(onChange);

  let currentScene = initialScene;
  if (HUB_SECTIONS.includes(initialScene)) {
    visitedHubSections.add(initialScene);
  }

  function getState() {
    return {
      currentScene,
      visitedHubSections: new Set(visitedHubSections),
    };
  }

  function notify() {
    const snapshot = getState();
    for (const fn of subscribers) fn(snapshot);
  }

  function navigate(sceneId) {
    currentScene = sceneId;
    if (HUB_SECTIONS.includes(sceneId)) {
      visitedHubSections.add(sceneId);
    }
    notify();
  }

  function isVisited(sectionId) {
    return visitedHubSections.has(sectionId);
  }

  function visitedCount() {
    return visitedHubSections.size;
  }

  function subscribe(fn) {
    subscribers.add(fn);
    return () => subscribers.delete(fn);
  }

  return {
    navigate,
    getState,
    isVisited,
    visitedCount,
    subscribe,
  };
}
