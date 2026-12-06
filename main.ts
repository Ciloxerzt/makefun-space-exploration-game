import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = process.cwd();
const serverPath = resolve(root, "serve.ts");
const { startServer } = await import(pathToFileURL(serverPath).href);
await startServer({ root, port: 4173 });
