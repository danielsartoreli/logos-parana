import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { readFile, mkdtemp, rm, realpath } from 'node:fs/promises';
import { createServer } from 'node:http';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

// Requires an installed Chromium-based browser. Sets up only a local HTTP server and a temporary browser profile.
const browser = process.env.CHROME_PATH || (process.platform === 'win32'
  ? 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe' : 'chromium');
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const contentTypes = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.mjs':'text/javascript', '.json':'application/json', '.png':'image/png', '.svg':'image/svg+xml', '.webp':'image/webp', '.jpg':'image/jpeg', '.jpeg':'image/jpeg' };
const catalog = JSON.parse(await readFile(path.join(root,'logos-parana.json'),'utf8'));
const prefix = 'logos-parana-smoke-';
const tempRoot = await realpath(tmpdir());
const profile = await mkdtemp(path.join(tempRoot, prefix));
const server = createServer(async (req,res) => {
  try {
    const url = new URL(req.url,'http://127.0.0.1');
    const rel = url.pathname === '/' ? 'index.html' : decodeURIComponent(url.pathname.slice(1));
    const resolved = path.resolve(root,rel);
    if (!resolved.startsWith(root + path.sep) || !contentTypes[path.extname(resolved)]) {
      res.writeHead(404); return res.end();
    }
    const bytes = await readFile(resolved);
    res.writeHead(200,{'Content-Type':contentTypes[path.extname(resolved)]});
    res.end(bytes);
  } catch { res.writeHead(404); res.end(); }
});
const run = (args) => new Promise((resolve,reject) => {
  const child = spawn(browser, args, { windowsHide:true, stdio:['ignore','pipe','pipe'] });
  let stdout='',stderr='';
  const timer = setTimeout(() => { child.kill(); reject(new Error('Browser smoke test timed out')); }, 25000);
  child.stdout.on('data',data => { stdout+=data; });
  child.stderr.on('data',data => { stderr+=data; });
  child.on('error',error => { clearTimeout(timer); reject(error); });
  child.on('close',(code) => { clearTimeout(timer); code===0 ? resolve(stdout) : reject(new Error('Browser failed: '+stderr.slice(-1200))); });
});
try {
  await new Promise((resolve,reject) => { server.once('error',reject); server.listen(0,'127.0.0.1',resolve); });
  const url = 'http://127.0.0.1:' + server.address().port + '/';
  const args = ['--headless=new','--disable-gpu','--disable-background-networking','--no-first-run','--no-default-browser-check','--user-data-dir='+profile, '--virtual-time-budget=4000'];
  const dom = await run([...args,'--window-size=1280,900','--dump-dom',url]);
  assert.equal((dom.match(/<article class="card">/g)||[]).length,catalog.brands.length);
  assert.match(dom,/Copel/);
  assert.match(dom,/Sanepar/);
  assert.match(dom,new RegExp(catalog.brands.length + ' de ' + catalog.brands.length + ' marcas'));
  assert.doesNotMatch(dom,/<p id="error"[^>]*class="empty">/);
  if (process.env.GALLERY_SCREENSHOT) {
    const screenshot = path.resolve(process.env.GALLERY_SCREENSHOT);
    await run([...args,'--window-size='+(process.env.GALLERY_VIEWPORT || '1280,900'),'--screenshot='+screenshot,url]);
  }
  console.log('Browser smoke test passed: '+catalog.brands.length+' cards rendered over HTTP');
} finally {
  await new Promise(resolve=>server.close(resolve));
  // Only remove the exact isolated profile created by mkdtemp above.
  try {
    const target = await realpath(profile);
    if (path.dirname(target) === tempRoot && path.basename(target).startsWith(prefix)) await rm(target,{recursive:true,force:true,maxRetries:4,retryDelay:100});
  } catch (error) { console.warn('Unable to delete isolated profile: '+error.message); }
}
