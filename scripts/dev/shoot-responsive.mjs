import puppeteer from 'puppeteer-core';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root=path.resolve('dist'); const mime={'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.ico':'image/x-icon','.mp3':'audio/mpeg'};
const srv=http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]).replace(/^\/nurseverse-v3\//,'/'); if(p==='/')p='/index.html'; const f=path.join(root,p); if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){const idx=path.join(root,'index.html');res.writeHead(200,{'content-type':'text/html'});return fs.createReadStream(idx).pipe(res)} res.writeHead(200,{'content-type':mime[path.extname(f)]||'application/octet-stream'}); fs.createReadStream(f).pipe(res)});
await new Promise(r=>srv.listen(8124,r));
const profile={profile:{name:'Ahmed',email:'ahmed@example.com',role:'Nurse',academic:{},createdAtISO:'2026-11-01T10:00:00.000Z'},signedIn:true};
const browser=await puppeteer.launch({executablePath:'/home/hatch/workspace/tmp/puppeteer/chrome-headless-shell/linux-158.0.8127.107/chrome-headless-shell-linux64/chrome-headless-shell',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const sizes=[[320,568],[390,844],[844,390],[768,1024],[1440,900],[2560,1080]];
for(const [w,h] of sizes){
 const page=await browser.newPage(); await page.setViewport({width:w,height:h});
 await page.evaluateOnNewDocument(p=>localStorage.setItem('@nurseverse/profile/v1',JSON.stringify(p)),profile);
 await page.goto('http://127.0.0.1:8124/nurseverse-v3/',{waitUntil:'networkidle2',timeout:90000}).catch(e=>console.log(w,'goto',e.message));
 await new Promise(r=>setTimeout(r,3500));
 const info=await page.evaluate(()=>({sw:document.documentElement.scrollWidth,iw:innerWidth,text:document.body.innerText.slice(0,120).replace(/\n/g,' | ')}));
 console.log(w+'x'+h, JSON.stringify(info));
 await page.screenshot({path:`/home/hatch/workspace/your_files/nurseverse-design-evidence/home-${w}x${h}.png`});
 // Tools -> Drug Reference
 const clicked=await page.evaluate(()=>{const els=[...document.querySelectorAll('div,span')];const el=els.find(e=>e.children.length===0&&e.textContent.trim()==='Tools');if(!el)return false;let t=el;for(let n=el;n;n=n.parentElement){if(n.getAttribute('role')==='button'||n.tabIndex>=0){t=n;break}}t.dispatchEvent(new MouseEvent('click',{bubbles:true}));return true});
 console.log(w,'tools click',clicked); await new Promise(r=>setTimeout(r,2500));
 const drug=await page.evaluate(()=>{const els=[...document.querySelectorAll('div,span')];const el=els.find(e=>e.children.length===0&&/Drug Reference/.test(e.textContent));if(!el)return document.body.innerText.slice(0,200);let t=el;for(let n=el;n;n=n.parentElement){if(n.getAttribute('role')==='button'||n.tabIndex>=0){t=n;break}}t.dispatchEvent(new MouseEvent('click',{bubbles:true}));return 'clicked'});
 console.log(w,'drug',drug); await new Promise(r=>setTimeout(r,3000));
 console.log(w,'after drug',await page.evaluate(()=>document.body.innerText.slice(0,160).replace(/\n/g,' | ')));
 if(w===390) await page.screenshot({path:'/home/hatch/workspace/your_files/nurseverse-design-evidence/drug-reference-390.png'});
 await page.close();
}
await browser.close(); srv.close(); console.log('DONE');
