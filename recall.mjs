// Standalone recall script. Reads the prebuilt gmem.db and prints results
// for ad-hoc queries passed on the command line.
//
//   node recall.mjs "anchor toolchain"
//   node recall.mjs "custom heap" Decision

import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { Store } from "@yksanjo/gmem/dist/db.js";

const here = dirname(fileURLToPath(import.meta.url));
process.env.GMEM_DB = resolve(here, "gmem.db");

const query = process.argv[2];
if (!query) {
  console.error("usage: node recall.mjs <query> [Kind1] [Kind2] ...");
  process.exit(1);
}
const kinds = process.argv.slice(3);

const store = new Store();
const results = store.recall(query, kinds.length ? kinds : undefined, 10);
console.log(JSON.stringify(results, null, 2));
store.close();
