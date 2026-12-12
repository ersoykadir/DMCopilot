import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('.', import.meta.url));
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.jpeg':'image/jpeg','.txt':'text/plain; charset=utf-8','.json':'application/json'};
export const server = http.createServer(async (req,res) => {
  try {
    const raw = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    const file = path.resolve(root, '.' + (raw === '/' ? '/index.html' : raw));
    const relative = path.relative(root,file);
    if(relative.startsWith('..') || relative.split(path.sep).some(p=>p.startsWith('.'))) { res.writeHead(403).end('Erişim yok'); return; }
    const body = await readFile(file);
    res.writeHead(200,{'Content-Type':mime[path.extname(file)] || 'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'}).end(body);
  } catch { res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'}).end('Bulunamadı'); }
});
if(process.argv[1] === fileURLToPath(import.meta.url)) server.listen(Number(process.env.PORT || 4173),'127.0.0.1',()=>console.log('DM Copilot: http://localhost:' + server.address().port));
