import { useCallback, useEffect, useRef, useState } from "react";
import { readProject, withProject } from "../lib/projectUrl";

// The address (?project=lys) decides which project is open, so it can be shared
// and the back button closes it. `ids` must not change between renders.
export default function useProjectParam(ids) {
  // Read after mounting: the pre-rendered page never has a project open.
  const [id, setId] = useState(null);
  const leaving = useRef(false);

  useEffect(() => {
    const sync = () => {
      leaving.current = false;
      const next = readProject(location.search, ids);
      if (!next && new URLSearchParams(location.search).has("project"))
        history.replaceState(null, "", withProject(location.href, null));
      setId(next);
    };
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, [ids]);

  const open = useCallback((next) => {
    history.pushState({ project: true }, "", withProject(location.href, next));
    setId(next);
  }, []);

  const close = useCallback(() => {
    if (leaving.current) return;
    if (history.state?.project) {
      leaving.current = true; // until popstate, so closing twice can't leave the site
      history.back();
    } else {
      // Opened from a direct link: there is no earlier step to go back to.
      history.replaceState(null, "", withProject(location.href, null));
      setId(null);
    }
  }, []);

  return { id, open, close };
}
