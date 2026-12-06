import { createServer } from "node:http";
import { createReadStream, existsSync } from "node:fs";
import { extname, join, normalize } from "node:path";
const MIME:Record<string,string>={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.svg':'image/svg+xml'};
export function startServer({root=process.cwd(),port=4173}:{root?:string;port?:number}={}){const server=createServer((req,res)=>{const p=decodeURIComponent((req.url||'/').split('?')[0]);const file=normalize(join(root,p==='/'?'/game/index.html':p));if(!file.startsWith(root)||!existsSync(file)){res.writeHead(404);res.end('not found');return;}res.setHeader('Content-Type',MIME[extname(file)]||'application/octet-stream');createReadStream(file).pipe(res);});server.listen(port,'0.0.0.0',()=>console.log(`Kepler Drift ready on http://localhost:${port}`));return server;}
