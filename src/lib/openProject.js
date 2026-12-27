const NAME = "open-project";

/** Asks the projects section to open a project from anywhere on the page. */
export const requestProject = (id) =>
  window.dispatchEvent(new CustomEvent(NAME, { detail: id }));

/** Calls `handler` with each requested id. Returns a function that stops it. */
export function onProjectRequest(handler) {
  const listen = (e) => handler(e.detail);
  window.addEventListener(NAME, listen);
  return () => window.removeEventListener(NAME, listen);
}
