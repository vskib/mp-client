// Puts the rendered page into dist/index.html, so its text shows before any code loads.
import { readFile, rm, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";

const file = new URL("../dist/index.html", import.meta.url);
const slot = '<div id="root"></div>';
const parts = (await readFile(file, "utf8")).split(slot);
if (parts.length !== 2)
  throw new Error(`Expected ${slot} exactly once in dist/index.html`);
await writeFile(file, parts.join(`<div id="root">${render()}</div>`));
await rm(new URL("../dist-ssr", import.meta.url), { recursive: true });
