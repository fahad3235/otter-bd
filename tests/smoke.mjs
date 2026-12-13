import {spawn} from "node:child_process";import fs from "node:fs";import os from "node:os";import path from "node:path";
const shell=fs.readdirSync(path.join(os.homedir(),".cache/ms-playwright")).find(d=>d.startsWith("chromium_headless_shell"));
const bin=path.join(os.homedir(),".cache/ms-playwright",shell,"chrome-linux","headless_shell");
const url="file://"+path.resolve("index.html");
let pass=0,fail=0;const check=(name,ok)=>{ok?pass++:fail++;console.log(ok?"ok":"FAIL",name);};
for(const width of [1280,390]){
 const port=9300+width%100;
 const chrome=spawn(bin,["--headless","--no-sandbox","--disable-gpu",`--remote-debugging-port=${port}`,"about:blank"],{stdio:"ignore"});
 try{
  let targets;for(let i=0;i<50;i++){try{targets=await(await fetch(`http://127.0.0.1:${port}/json`)).json();break;}catch{await new Promise(r=>setTimeout(r,200));}}
  const ws=new WebSocket(targets[0].webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
  let id=0;const pending=new Map();const errors=[];const net=[];
  ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id&&pending.has(m.id)){pending.get(m.id)(m);pending.delete(m.id);}
   if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);
   if(m.method==="Network.requestWillBeSent"&&/^https?:/.test(m.params.request.url))net.push(m.params.request.url);};
  const send=(method,params={})=>new Promise(res=>{const i=++id;pending.set(i,res);ws.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable");await send("Network.enable");await send("Page.enable");
  await send("Emulation.setDeviceMetricsOverride",{width,height:900,deviceScaleFactor:1,mobile:width<500});
  await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,800));
  const ev=async expr=>{const r=await send("Runtime.evaluate",{expression:expr,returnByValue:true});return r.result?.result?.value;};
  check(`${width} title`,await ev(`document.title.includes("Otter BD")`));
  check(`${width} 6 tabs`,await ev(`document.querySelectorAll("[data-tab]").length===6`));
  check(`${width} fact cards`,await ev(`document.querySelectorAll("#view-overview .card").length===6`));
  check(`${width} species 3`,await ev(`document.querySelectorAll("#view-species .card").length===3`));
  check(`${width} no overflow`,await ev(`document.documentElement.scrollWidth<=${width}+1`));
  await ev(`document.querySelector("[data-tab='2']").click();document.querySelectorAll(".idf").forEach((c,i)=>{if(i<5){c.checked=true;c.dispatchEvent(new Event("change"));}})`);
  check(`${width} identify verdict`,await ev(`document.getElementById("verdict").textContent.includes("5/6")`));
  await ev(`document.querySelector("[data-tab='3']").click();document.getElementById("dCalc").click()`);
  check(`${width} decline -77.8`,await ev(`document.getElementById("dOut").textContent.includes("-77.8")`));
  await ev(`document.querySelector("[data-tab='4']").click();
    document.getElementById("sDate").value="2026-12-01";document.getElementById("sPlace").value="Chitra River, Narail";
    document.getElementById("sCount").value="3";document.getElementById("sAdd").click()`);
  check(`${width} sighting added+persisted`,await ev(`JSON.parse(localStorage.getItem("otter-sightings")).length>=1`));
  await ev(`document.getElementById("sDate").value="2999-01-01";document.getElementById("sPlace").value="X";document.getElementById("sAdd").click()`);
  check(`${width} future rejected`,await ev(`document.getElementById("sErr").textContent.includes("future")`));
  await ev(`document.querySelector("[data-tab='5']").click();document.querySelector("[data-opt='0']").click()`);
  check(`${width} quiz feedback`,await ev(`document.getElementById("qFact").textContent.includes("✓")`));
  await ev(`document.getElementById("langBtn").click()`);
  check(`${width} bangla toggle`,await ev(`document.body.textContent.includes("ভোঁদড়")&&document.documentElement.lang==="bn"`));
  check(`${width} 0 page errors`,errors.length===0);
  check(`${width} 0 http network`,net.length===0);
  ws.close();
 }finally{chrome.kill();}
}
console.log(`\n${pass}/${pass+fail} smoke checks passed`);process.exit(fail?1:0);
