/** The project named in the address, or null when there is none we know. */
export function readProject(search, ids) {
  const id = new URLSearchParams(search).get("project");
  return ids.includes(id) ? id : null;
}

/** The same address with this project open, or with none when id is null. */
export function withProject(href, id) {
  const url = new URL(href);
  if (id) url.searchParams.set("project", id);
  else url.searchParams.delete("project");
  return url.pathname + url.search + url.hash;
}
