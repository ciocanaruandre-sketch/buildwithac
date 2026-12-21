// Capturile fluxurilor n8n pentru site: deschide modelele într-un n8n local, gol, aranjate compact (asezari.json), și le fotografiază.
//   1. pornește n8n separat de cel obișnuit, în modul de previzualizare (fără cont):
//      N8N_USER_FOLDER=<dosar temporar> N8N_PREVIEW_MODE=true N8N_PORT=5680 N8N_LISTEN_ADDRESS=127.0.0.1 N8N_DIAGNOSTICS_ENABLED=false n8n start
//   2. IESIRE=<dosar> node servicii/automatizari/capturi/capturi.cjs light [nume]
// Versiunile nodurilor sunt coborâte doar în copia din memorie (MAX = n8n 1.121.3), iar butoanele editorului sunt ascunse.
const {chromium}=require('../../../site/node_modules/playwright');const fs=require('fs');
const path=require('path');const S=process.env.IESIRE||require('os').tmpdir(),M=path.join(__dirname,'../modele/');
const MAX={'n8n-nodes-base.executeWorkflowTrigger':1.1,'n8n-nodes-base.executeWorkflow':1.3,'n8n-nodes-base.splitOut':1,'n8n-nodes-base.googleCalendar':1.3,'@n8n/n8n-nodes-langchain.chatTrigger':1.4,'@n8n/n8n-nodes-langchain.agent':3,'@n8n/n8n-nodes-langchain.lmChatAnthropic':1.3,'@n8n/n8n-nodes-langchain.memoryBufferWindow':1.3,'n8n-nodes-base.if':2.2,'n8n-nodes-base.switch':3.3,'n8n-nodes-base.webhook':2.1,'n8n-nodes-base.googleCalendarTrigger':1,'n8n-nodes-base.gmail':2.1,'n8n-nodes-base.gmailTool':2.1,'n8n-nodes-base.scheduleTrigger':1.3};
const FL=JSON.parse(fs.readFileSync(path.join(__dirname,'asezari.json'),'utf8'));
const teme=(process.argv[2]||'light,dark').split(','), doar=process.argv[3];
(async()=>{const b=await chromium.launch();
for(const tema of teme){const c=await b.newContext({viewport:{width:1600,height:1000},deviceScaleFactor:2,colorScheme:tema});
 await c.addInitScript(t=>{try{localStorage.setItem('N8N_THEME',t)}catch{}},tema);
 await c.route('**/rest/settings',async r=>{const x=await r.fetch();const j=await x.json();j.data.previewMode=true;j.data.userManagement.showSetupOnFirstLoad=false;await r.fulfill({response:x,json:j})});
 for(const [nume,{flux,gx=208,gy=200,poz,scoate=[],nume:alt={},raport=1.6}] of Object.entries(FL)){ if(doar&&doar!==nume)continue;
  const w=JSON.parse(fs.readFileSync(M+flux,'utf8'));w.nodes=w.nodes.filter(n=>!scoate.includes(n.name));
  for(const n of w.nodes){if(MAX[n.type]&&n.typeVersion>MAX[n.type])n.typeVersion=MAX[n.type];const p=poz&&poz[n.name];if(poz&&!p&&!/sticky/.test(n.type))console.log('fără loc:',nume,n.name);if(p)n.position=[Math.round(p[0]*gx/16)*16,Math.round(p[1]*gy/16)*16]}
  // `nume`: cum apar pașii în captură, la modelele cu nume vechi, fără diacritice
  for(const n of w.nodes)n.name=alt[n.name]||n.name;
  w.connections=Object.fromEntries(Object.entries(w.connections).map(([k,v])=>[alt[k]||k,JSON.parse(JSON.stringify(v),(ch,x)=>ch==='node'?alt[x]||x:x)]));
  const g=await c.newPage();await g.goto('http://localhost:5680/workflows/demo');await g.waitForTimeout(3000);
  await g.evaluate(w=>window.postMessage(JSON.stringify({command:'openWorkflow',workflow:w}),'*'),w);
  await g.waitForSelector('.vue-flow__node',{timeout:8000}).catch(()=>console.log('nu s-a deschis',nume,g.url()));await g.waitForTimeout(2500);
  await g.addStyleTag({content:'[data-test-id=canvas-controls],.vue-flow__controls,.vue-flow__minimap,[class*=subtitle],[data-test-id=canvas-handle-plus-wrapper],[class*=handlePlus]{display:none!important}'});
  // fundalul în dungi înseamnă doar „numai citire”; punem culoarea simplă a pânzei
  await g.evaluate(()=>document.querySelectorAll('.vue-flow__background').forEach(e=>e.style.display='none'));
  await g.waitForTimeout(300);
  const k=await g.evaluate(()=>{const r=[...document.querySelectorAll('.vue-flow__node,.vue-flow__node *,.vue-flow__edge path')].map(e=>e.getBoundingClientRect()).filter(r=>r.width&&r.height);return [Math.min(...r.map(x=>x.left)),Math.min(...r.map(x=>x.top)),Math.max(...r.map(x=>x.right)),Math.max(...r.map(x=>x.bottom))]});
  let [x0,y0,x1,y1]=k;const P=34;let W=x1-x0+2*P,H=y1-y0+2*P;if(W/H>raport)H=W/raport;else W=H*raport;
  const cx=(x0+x1)/2,cy=(y0+y1)/2;const clip={x:Math.max(0,cx-W/2),y:Math.max(0,cy-H/2),width:Math.min(W,1600),height:Math.min(H,1000)};
  await g.screenshot({path:`${S}/brut-${nume}-${tema}.png`,clip});console.log(JSON.stringify(clip));console.log(nume,tema,await g.locator('.vue-flow__node').count());await g.close();}
 await c.close();}
await b.close()})();
