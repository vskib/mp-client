let engine = null;

/** Motion's animate(), or null while it can't run. Until then, projects open and
 *  close at once. Importing it directly would put the whole engine in the first load. */
export const motionEngine = () => engine;

const idle = () =>
  new Promise((resolve) => {
    const wait = () =>
      window.requestIdleCallback
        ? requestIdleCallback(resolve, { timeout: 2000 })
        : setTimeout(resolve, 200);
    if (document.readyState === "complete") wait();
    else window.addEventListener("load", wait, { once: true });
  });

/** For LazyMotion. If the download fails, it stays pending and nothing animates. */
export const loadMotion = () =>
  idle()
    .then(() => import("./motionFeatures"))
    .then((m) => {
      engine = m.animate;
      return m.domMax;
    })
    .catch(() => new Promise(() => {}));
