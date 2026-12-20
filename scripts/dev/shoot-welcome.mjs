import puppeteer from 'puppeteer-core';
const b = await puppeteer.launch({executablePath:'/usr/bin/google-chrome',headless:'new',args:['--no-sandbox','--disable-dev-shm-usage']});
const p = await b.newPage();
await p.setViewport({width:390,height:844,deviceScaleFactor:2});
await p.goto('http://127.0.0.1:8123/nurseverse-v3/',{waitUntil:'networkidle0',timeout:60000});
await new Promise(r=>setTimeout(r,1500));
await p.screenshot({path:process.env.HOME+'/shots/'+(process.argv[2]||'welcome')+'.png',fullPage:true});
await b.close();
