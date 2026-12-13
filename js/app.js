"use strict";
/* Otter BD — run #618. Facts verified 2026-12-13; sources named in-app. */
const SPECIES=[
{id:"smooth",en:"Smooth-coated otter",bn:"মসৃণ-লোম ভোঁদড়",sci:"Lutrogale perspicillata",status:"confirmed",global:"Vulnerable (IUCN)",national:"Critically Endangered (BD Red List 2015)",
 where:{en:"Large rivers and the Sundarbans; wild stronghold reported around Rajshahi chars; fishing families of Narail & Gopalganj.",bn:"বড় নদী ও সুন্দরবন; রাজশাহীর চরে বন্য অবস্থান জানা গেছে; নড়াইল ও গোপালগঞ্জের মৎস্যজীবী পরিবার।"},
 idtip:{en:"Bangladesh's largest otter; sleek smooth coat, pale throat, domed head, long muscular tail.",bn:"বাংলাদেশের সবচেয়ে বড় ভোঁদড়; মসৃণ লোম, ফ্যাকাশে গলা, গম্বুজাকার মাথা, লম্বা পেশিবহুল লেজ।"},
 diet:{en:"Mostly fish, also crabs and other aquatic prey.",bn:"প্রধানত মাছ, এছাড়া কাঁকড়া ও অন্যান্য জলজ শিকার।"}},
{id:"smallclaw",en:"Asian small-clawed otter",bn:"ছোট নখর ভোঁদড়",sci:"Aonyx cinereus",status:"confirmed",global:"Vulnerable (IUCN)",national:"Endangered (BD Red List 2015, as reported)",
 where:{en:"Sundarbans and forested streams; one researcher identifies the Chitra River fishing otters as this species (disputed — see Fishing tab).",bn:"সুন্দরবন ও বনাঞ্চলের ঝরনা; একজন গবেষক চিত্রা নদীর মাছ-ধরা ভোঁদড়কে এই প্রজাতি বলেছেন (বিতর্কিত — মাছ ধরা ট্যাব দেখুন)।"},
 idtip:{en:"World's smallest otter; short claws, nimble partly-webbed paws used like hands to probe mud.",bn:"বিশ্বের সবচেয়ে ছোট ভোঁদড়; ছোট নখর, কাদায় হাতড়ানোর মতো চটপটে আংশিক পর্দাযুক্ত থাবা।"},
 diet:{en:"Crabs, snails, shellfish and small fish.",bn:"কাঁকড়া, শামুক, ঝিনুক ও ছোট মাছ।"}},
{id:"eurasian",en:"Eurasian otter",bn:"ইউরেশীয় ভোঁদড়",sci:"Lutra lutra",status:"uncertain",global:"Near Threatened (IUCN)",national:"Not confirmed in Bangladesh",
 where:{en:"Only unconfirmed reports in Bangladesh (Daily Star, 2019). Shown here so you do not over-claim a sighting.",bn:"বাংলাদেশে শুধু অনিশ্চিত খবর (ডেইলি স্টার, ২০১৯)। ভুল দাবি এড়াতে এখানে দেখানো হয়েছে।"},
 idtip:{en:"Would need expert verification — photo, location and date — before any claim.",bn:"দাবির আগে বিশেষজ্ঞ যাচাই লাগবে — ছবি, স্থান ও তারিখ।"},
 diet:{en:"Fish and other aquatic prey (elsewhere in its range).",bn:"মাছ ও অন্যান্য জলজ শিকার (অন্যান্য অঞ্চলে)।"}}];
const FACTS=[
{n:"2",en:"otter species confirmed in Bangladesh — smooth-coated and Asian small-clawed (Daily Star, 2019). A third, Eurasian, is unconfirmed.",bn:"বাংলাদেশে নিশ্চিত ভোঁদড় প্রজাতি ২টি — মসৃণ-লোম ও ছোট নখর (ডেইলি স্টার, ২০১৯)। তৃতীয়টি অনিশ্চিত।"},
{n:"176 → 39",en:"semi-captive fishing otters: 176 in Narail & Khulna in 2011 (Feeroz et al.) vs 39 in 15 families in Narail & Gopalganj in the 2022 survey (Khatun et al. 2024).",bn:"আধা-বন্দি মাছ-ধরা ভোঁদড়: ২০১১ সালে নড়াইল ও খুলনায় ১৭৬টি বনাম ২০২২ সালের জরিপে নড়াইল ও গোপালগঞ্জে ১৫ পরিবারে ৩৯টি।"},
{n:"−77%",en:"decline in captive fishing otters over about a decade (Khatun et al. 2024). The same paper's body text says 41 individuals — both numbers shown, not merged.",bn:"প্রায় এক দশকে বন্দি মাছ-ধরা ভোঁদড় কমেছে ৭৭% (খাতুন প্রমুখ ২০২৪)। একই গবেষণার মূল লেখায় ৪১টি বলা হয়েছে — দুটি সংখ্যাই দেখানো হয়েছে।"},
{n:"5 families",en:"still kept otters at Malopara, Goalbari village on the Chitra River, Narail — 16 otters between them (The Business Standard, Nov 2023).",bn:"নড়াইলের চিত্রা নদীর তীরে গোয়ালবাড়ির মালোপাড়ায় মাত্র ৫ পরিবার ভোঁদড় রাখে — মোট ১৬টি (দ্য বিজনেস স্ট্যান্ডার্ড, নভেম্বর ২০২৩)।"},
{n:"~200 yrs",en:"otter fishing has been practised in south-west Bangladesh for at least two centuries; otters herd fish into nets — they do not catch fish for the fishers.",bn:"দক্ষিণ-পশ্চিম বাংলাদেশে অন্তত দুই শতাব্দী ধরে ভোঁদড় দিয়ে মাছ ধরা হয়; ভোঁদড় মাছ তাড়িয়ে জালে ঢোকায় — নিজে ধরে দেয় না।"},
{n:"2012",en:"all otters are protected under the Wildlife (Conservation and Security) Act, 2012. Killing, trading or keeping one is punishable.",bn:"বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২ অনুযায়ী সব ভোঁদড় সংরক্ষিত। হত্যা, বাণিজ্য বা পোষা শাস্তিযোগ্য।"}];
const QUIZ=[
{q:{en:"How many otter species are confirmed in Bangladesh?",bn:"বাংলাদেশে নিশ্চিত ভোঁদড় প্রজাতি কয়টি?"},o:[{en:"Two",bn:"দুটি"},{en:"Five",bn:"পাঁচটি"},{en:"Thirteen",bn:"তেরোটি"}],a:0,f:{en:"Smooth-coated + Asian small-clawed; Eurasian is unconfirmed.",bn:"মসৃণ-লোম ও ছোট নখর; ইউরেশীয় অনিশ্চিত।"}},
{q:{en:"In otter fishing, what do the otters actually do?",bn:"ভোঁদড় দিয়ে মাছ ধরায় ভোঁদড় আসলে কী করে?"},o:[{en:"Catch fish and bring them to the boat",bn:"মাছ ধরে নৌকায় আনে"},{en:"Herd hiding fish into the net",bn:"লুকানো মাছ তাড়িয়ে জালে ঢোকায়"},{en:"Guard the boat",bn:"নৌকা পাহারা দেয়"}],a:1,f:{en:"They work like sheepdogs, driving fish into the mesh.",bn:"মেষপালক কুকুরের মতো মাছ জালে তাড়িয়ে দেয়।"}},
{q:{en:"Which river is home to the Malopara otter-fishing families?",bn:"মালোপাড়ার ভোঁদড়-মৎস্যজীবী পরিবার কোন নদীর তীরে?"},o:[{en:"Padma",bn:"পদ্মা"},{en:"Chitra",bn:"চিত্রা"},{en:"Meghna",bn:"মেঘনা"}],a:1,f:{en:"Chitra River, Narail Sadar Upazila.",bn:"চিত্রা নদী, নড়াইল সদর উপজেলা।"}},
{q:{en:"The 2022 survey counted how many fishing otters (abstract figure)?",bn:"২০২২ সালের জরিপে কয়টি মাছ-ধরা ভোঁদড় গণনা করা হয় (সারসংক্ষেপের সংখ্যা)?"},o:[{en:"176",bn:"১৭৬"},{en:"39",bn:"৩৯"},{en:"500",bn:"৫০০"}],a:1,f:{en:"39 in 15 families; the paper body says 41 — shown honestly in-app.",bn:"১৫ পরিবারে ৩৯টি; মূল লেখায় ৪১ — অ্যাপে সত্যভাবে দেখানো।"}},
{q:{en:"Bangladesh's largest otter is the…",bn:"বাংলাদেশের সবচেয়ে বড় ভোঁদড় কোনটি?"},o:[{en:"Asian small-clawed",bn:"ছোট নখর"},{en:"Smooth-coated",bn:"মসৃণ-লোম"},{en:"Eurasian",bn:"ইউরেশীয়"}],a:1,f:{en:"Smooth-coated otter, Lutrogale perspicillata.",bn:"মসৃণ-লোম ভোঁদড়।"}},
{q:{en:"The world's smallest otter is the…",bn:"বিশ্বের সবচেয়ে ছোট ভোঁদড় কোনটি?"},o:[{en:"Asian small-clawed",bn:"ছোট নখর"},{en:"Smooth-coated",bn:"মসৃণ-লোম"},{en:"Giant otter",bn:"দৈত্য ভোঁদড়"}],a:0,f:{en:"Aonyx cinereus, with hand-like paws.",bn:"হাতের মতো থাবাওয়ালা ছোট নখর ভোঁদড়।"}},
{q:{en:"Otters in Bangladesh are protected under which law?",bn:"বাংলাদেশে ভোঁদড় কোন আইনে সংরক্ষিত?"},o:[{en:"Fisheries Act 1950",bn:"মৎস্য আইন ১৯৫০"},{en:"Wildlife (Conservation and Security) Act 2012",bn:"বন্যপ্রাণী আইন ২০১২"},{en:"No law",bn:"কোনো আইন নেই"}],a:1,f:{en:"Wildlife (Conservation and Security) Act, 2012.",bn:"বন্যপ্রাণী (সংরক্ষণ ও নিরাপত্তা) আইন, ২০১২।"}},
{q:{en:"Why is otter fishing fading?",bn:"ভোঁদড় দিয়ে মাছ ধরা কেন হারিয়ে যাচ্ছে?"},o:[{en:"Fish scarcity, pollution and low income",bn:"মাছের অভাব, দূষণ ও কম আয়"},{en:"Otters learned to fly",bn:"ভোঁদড় উড়তে শিখেছে"},{en:"Nets were banned",bn:"জাল নিষিদ্ধ হয়েছে"}],a:0,f:{en:"Sedimentation, pollution, overcatching — and feeding otters costs about 1 kg fish per adult per day.",bn:"পলি, দূষণ, অতিরিক্ত মাছ ধরা — আর প্রতি প্রাপ্তবয়স্ক ভোঁদড়ের খাবারে দিনে প্রায় ১ কেজি মাছ লাগে।"}}];
const ID_FEATURES=[
{en:"Seen swimming/diving in a river, haor or mangrove creek",bn:"নদী, হাওর বা ম্যানগ্রোভ খাঁড়িতে সাঁতার/ডুব দিতে দেখা"},
{en:"Long thick tapering tail, about half the body length",bn:"লম্বা মোটা সরু লেজ, দেহের প্রায় অর্ধেক"},
{en:"Small ears, blunt muzzle with prominent whiskers",bn:"ছোট কান, ভোঁতা মুখ ও স্পষ্ট গোঁফ"},
{en:"Sleek wet-looking coat, paler throat",bn:"মসৃণ ভেজা-দেখানো লোম, ফ্যাকাশে গলা"},
{en:"In a family group, calling/whistling to each other",bn:"পরিবার দলে, পরস্পরকে ডাকছে/শিস দিচ্ছে"},
{en:"Fish, crab or shell remains on a bank 'feeding spot'",bn:"তীরে মাছ/কাঁকড়া/ঝিনুকের অবশেষ"}];
const T={en:{tabs:["Overview","Species","Identify","Fishing tradition","My sightings","Quiz"],species:"Species of Bangladesh",where:"Where",idtip:"Identify",diet:"Diet",confirmed:"Confirmed",uncertain:"Uncertain record",
identify:"Is it an otter? Tick what you saw",verdicts:["Not enough signs — keep watching from a distance.","Possible — note date, place and behaviour.","Likely an otter — record it in My sightings.","Very likely an otter — record it, and never approach or feed it."],
fishing:"The fishing partnership",decline:"Decline calculator",from:"From (otters)",to:"To (otters)",calc:"Calculate",sight:"My sightings",add:"Add sighting",quiz:"Quiz",best:"Best score",export:"Export JSON",import:"Import JSON",erase:"Erase all",date:"Date",place:"Place (district / river)",count:"How many",note:"Note (optional)",speciesL:"Species",seen:"Seen",heard:"Heard / signs only"},
bn:{tabs:["সারসংক্ষেপ","প্রজাতি","শনাক্তকরণ","মাছ ধরার ঐতিহ্য","আমার দেখা","কুইজ"],species:"বাংলাদেশের প্রজাতি",where:"কোথায়",idtip:"শনাক্তকরণ",diet:"খাদ্য",confirmed:"নিশ্চিত",uncertain:"অনিশ্চিত খবর",
identify:"এটি কি ভোঁদড়? যা দেখেছেন টিক দিন",verdicts:["যথেষ্ট লক্ষণ নেই — দূর থেকে দেখতে থাকুন।","সম্ভব — তারিখ, স্থান ও আচরণ লিখুন।","সম্ভবত ভোঁদড় — আমার দেখা-তে লিখুন।","খুব সম্ভবত ভোঁদড় — লিখুন, কখনো কাছে যাবেন না বা খাওয়াবেন না।"],
fishing:"মাছ ধরার অংশীদারিত্ব",decline:"হ্রাস হিসাব",from:"আগে (ভোঁদড়)",to:"পরে (ভোঁদড়)",calc:"হিসাব করুন",sight:"আমার দেখা",add:"দেখা যোগ করুন",quiz:"কুইজ",best:"সেরা স্কোর",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",date:"তারিখ",place:"স্থান (জেলা / নদী)",count:"কয়টি",note:"নোট (ঐচ্ছিক)",speciesL:"প্রজাতি",seen:"দেখেছি",heard:"শুনেছি / শুধু চিহ্ন"}};
const bnDigits=s=>String(s).replace(/\d/g,d=>"০১২৩৪৫৬৭৮৯"[d]);
function declinePct(from,to){from=+from;to=+to;if(!isFinite(from)||!isFinite(to)||from<=0||to<0)return null;return Math.round((to-from)/from*1000)/10;}
function verdict(score){if(score<=1)return 0;if(score===2)return 1;if(score<=4)return 2;return 3;}
function validSighting(s,today){if(!s||!SPECIES.some(x=>x.id===s.species))return"species";if(!/^\d{4}-\d{2}-\d{2}$/.test(s.date||""))return"date";
 const[y,mo,da]=s.date.split("-").map(Number);const d=new Date(Date.UTC(y,mo-1,da));
 if(d.getUTCFullYear()!==y||d.getUTCMonth()!==mo-1||d.getUTCDate()!==da)return"date";if(s.date>today)return"future";
 if(!s.place||!String(s.place).trim())return"place";const c=+s.count;if(!Number.isInteger(c)||c<1||c>50)return"count";
 if(s.kind!=="seen"&&s.kind!=="heard")return"kind";return null;}
function parseImport(text){let v;try{v=JSON.parse(text);}catch(e){return null;}if(!Array.isArray(v))return null;
 const today=new Date().toISOString().slice(0,10);for(const s of v){if(validSighting(s,today))return null;}return v;}
if(typeof module!=="undefined"&&module.exports){module.exports={SPECIES,FACTS,QUIZ,ID_FEATURES,declinePct,verdict,validSighting,parseImport,bnDigits};}
if(typeof document!=="undefined"){
let lang=localStorage.getItem("otter-lang")||"en",tab=0,sightings=[];try{sightings=JSON.parse(localStorage.getItem("otter-sightings")||"[]");}catch(e){sightings=[];}
let quizI=0,quizScore=0,quizDone=false;const $=id=>document.getElementById(id);const L=()=>T[lang];const num=s=>lang==="bn"?bnDigits(s):String(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
function save(){localStorage.setItem("otter-sightings",JSON.stringify(sightings));}
function renderTabs(){$("tabs").innerHTML=L().tabs.map((t,i)=>`<button role="tab" data-tab="${i}" class="${i===tab?"active":""}">${t}</button>`).join("");
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 ["overview","species","identify","fishing","sightings","quiz"].forEach((v,i)=>$("view-"+v).classList.toggle("hidden",i!==tab));}
function renderOverview(){$("view-overview").innerHTML=`<h2>${L().tabs[0]}</h2><div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${num(f.n)}</div><p>${f[lang]}</p></div>`).join("")}</div>
<p class="src">${lang==="bn"?"উৎস: খাতুন প্রমুখ, IUCN Otter Specialist Group Bulletin 2024; দ্য বিজনেস স্ট্যান্ডার্ড ২০২৩; ডেইলি স্টার ২০১৯। বিতর্কিত সংখ্যা দুটোই দেখানো হয়েছে।":"Sources: Khatun et al., IUCN Otter Specialist Group Bulletin 2024; The Business Standard 2023; The Daily Star 2019. Disputed numbers are shown side by side, never merged."}</p>`;}
function renderSpecies(){$("view-species").innerHTML=`<h2>${L().species}</h2><div class="grid">${SPECIES.map(s=>`<div class="card">
<span class="tag ${s.status==="uncertain"?"warn":""}">${s.status==="uncertain"?L().uncertain:L().confirmed}</span>
<h3>${lang==="bn"?s.bn:s.en}</h3><p><em>${s.sci}</em><br>${lang==="bn"?s.en:s.bn}</p>
<p><span class="tag bad">${s.global}</span><span class="tag warn">${s.national}</span></p>
<p><b>${L().where}:</b> ${s.where[lang]}</p><p><b>${L().idtip}:</b> ${s.idtip[lang]}</p><p><b>${L().diet}:</b> ${s.diet[lang]}</p></div>`).join("")}</div>`;}
function renderIdentify(){$("view-identify").innerHTML=`<h2>${L().identify}</h2><div class="card">${ID_FEATURES.map((f,i)=>`<label style="display:block;padding:8px 0"><input type="checkbox" class="idf" style="width:auto"> ${f[lang]}</label>`).join("")}
<p id="verdict" class="ok">${L().verdicts[0]}</p></div>`;
 document.querySelectorAll(".idf").forEach(c=>c.onchange=()=>{const s=[...document.querySelectorAll(".idf")].filter(x=>x.checked).length;$("verdict").textContent=`${num(s)}/6 — ${L().verdicts[verdict(s)]}`;});}
function renderFishing(){const pct=declinePct(176,39);
 $("view-fishing").innerHTML=`<h2>${L().fishing}</h2><div class="grid">
 <div class="card"><h3>${lang==="bn"?"কীভাবে কাজ করে":"How it works"}</h3><p>${lang==="bn"?"জেলে নৌকার পাশে জাল ফেলে; প্রশিক্ষিত ভোঁদড় পানিতে ডুবে লুকানো মাছ তাড়িয়ে জালের দিকে নিয়ে আসে। বাচ্চারা বড়দের দেখে শেখে।":"Fishers set a net by the boat; trained otters dive and herd hiding fish toward the mesh. Pups learn by watching experienced otters."}</p></div>
 <div class="card"><h3>${lang==="bn"?"প্রজাতি বিতর্ক":"Species dispute"}</h3><p>${lang==="bn"?"বেশিরভাগ গবেষক মাছ-ধরা ভোঁদড়কে মসৃণ-লোম বলেন; ঢাকা বিশ্ববিদ্যালয়ের একজন গবেষক চিত্রার ভোঁদড়কে ছোট নখর বলেছেন। দুটি মতই এখানে রাখা হয়েছে।":"Most researchers call the fishing otters smooth-coated; a University of Dhaka researcher identifies the Chitra otters as Asian small-clawed. Both views are kept here."}</p></div>
 <div class="card"><h3>${lang==="bn"?"কেন হারিয়ে যাচ্ছে":"Why it is fading"}</h3><p>${lang==="bn"?"মাছ কমে যাওয়া, পলি, দূষণ, কীটনাশক, অতিরিক্ত মাছ ধরা — আর ভোঁদড়ের খাবারের খরচ। ২০২২ সালে খুলনায় কোনো ভোঁদড়-মৎস্যজীবী পাওয়া যায়নি।":"Scarcer fish, sedimentation, pollution, pesticides, overcatching — and the cost of feeding otters. None were found in Khulna in 2022."}</p></div></div>
 <div class="card"><h3>${L().decline}</h3><p>2011: <b>${num(176)}</b> → 2022: <b>${num(39)}</b> = <b>${num(pct)}%</b></p>
 <div class="bar"><i style="width:${Math.round(39/176*100)}%"></i></div>
 <div class="row" style="margin-top:14px"><div style="flex:1"><label>${L().from}</label><input id="dFrom" type="number" value="176" min="1"></div>
 <div style="flex:1"><label>${L().to}</label><input id="dTo" type="number" value="39" min="0"></div></div>
 <button class="primary" id="dCalc">${L().calc}</button> <span id="dOut" class="ok"></span></div>`;
 $("dCalc").onclick=()=>{const p=declinePct($("dFrom").value,$("dTo").value);$("dOut").textContent=p===null?(lang==="bn"?"সঠিক সংখ্যা দিন":"Enter valid numbers"):`${num(p)}%`;}; }
function renderSightings(){const total=sightings.reduce((a,s)=>a+ +s.count,0);
 $("view-sightings").innerHTML=`<h2>${L().sight} (${num(sightings.length)} · ${num(total)} ${lang==="bn"?"টি ভোঁদড়":"otters"})</h2>
 <div class="card"><label>${L().speciesL}</label><select id="sSpecies">${SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")}</select>
 <label>${L().date}</label><input id="sDate" type="date"><label>${L().place}</label><input id="sPlace" maxlength="80">
 <label>${L().count}</label><input id="sCount" type="number" value="1" min="1" max="50">
 <label><input type="radio" name="sKind" value="seen" checked style="width:auto"> ${L().seen}</label>
 <label><input type="radio" name="sKind" value="heard" style="width:auto"> ${L().heard}</label>
 <label>${L().note}</label><input id="sNote" maxlength="200">
 <button class="primary" id="sAdd">${L().add}</button> <span id="sErr" class="err"></span></div>
 <div class="grid">${sightings.map((s,i)=>`<div class="card"><b>${esc((SPECIES.find(x=>x.id===s.species)||{})[lang==="bn"?"bn":"en"]||s.species)}</b>
 <p>${num(s.date)} · ${esc(s.place)} · ${num(s.count)} · ${s.kind==="seen"?L().seen:L().heard}${s.note?"<br>"+esc(s.note):""}</p>
 <button class="ghost" data-del="${i}">✕</button></div>`).join("")||`<p>${lang==="bn"?"এখনো কোনো দেখা লেখা হয়নি।":"No sightings recorded yet."}</p>`}</div>
 <div class="row"><button class="ghost" id="sExport">${L().export}</button><label class="ghost" style="cursor:pointer">${L().import}<input id="sImport" type="file" accept=".json" class="hidden"></label>
 <button class="ghost" id="sErase">${L().erase}</button></div>`;
 $("sAdd").onclick=()=>{const s={species:$("sSpecies").value,date:$("sDate").value,place:$("sPlace").value.trim(),count:+$("sCount").value,
  kind:document.querySelector("[name=sKind]:checked").value,note:$("sNote").value.trim()};
  const bad=validSighting(s,new Date().toISOString().slice(0,10));
  if(bad){$("sErr").textContent=(lang==="bn"?"ভুল: ":"Invalid: ")+bad;return;}sightings.push(s);save();renderSightings();};
 document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();renderSightings();});
 $("sExport").onclick=()=>{const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));a.download="otter-sightings.json";a.click();};
 $("sImport").onchange=e=>{const f=e.target.files[0];if(!f)return;f.text().then(t=>{const v=parseImport(t);
  if(!v){$("sErr").textContent=lang==="bn"?"আমদানি ব্যর্থ — ফাইল ঠিক নেই":"Import failed — invalid file";return;}sightings=v;save();renderSightings();});};
 $("sErase").onclick=()=>{const w=prompt(lang==="bn"?"নিশ্চিত করতে DELETE লিখুন":"Type DELETE to confirm");if(w==="DELETE"){sightings=[];save();renderSightings();}};}
function renderQuiz(){const best=+(localStorage.getItem("otter-quiz-best")||0);
 if(quizDone){$("view-quiz").innerHTML=`<h2>${L().quiz}</h2><div class="card"><div class="big">${num(quizScore)}/${num(QUIZ.length)}</div>
 <p>${L().best}: ${num(best)}/${num(QUIZ.length)}</p><button class="primary" id="qAgain">↻</button></div>`;
  $("qAgain").onclick=()=>{quizI=0;quizScore=0;quizDone=false;renderQuiz();};return;}
 const q=QUIZ[quizI];
 $("view-quiz").innerHTML=`<h2>${L().quiz} ${num(quizI+1)}/${num(QUIZ.length)}</h2><div class="card"><h3>${q.q[lang]}</h3>
 ${q.o.map((o,i)=>`<button class="ghost opt" data-opt="${i}">${o[lang]}</button>`).join("")}<p id="qFact"></p></div>`;
 document.querySelectorAll("[data-opt]").forEach(b=>b.onclick=()=>{const ok=+b.dataset.opt===q.a;if(ok)quizScore++;
  $("qFact").innerHTML=`<span class="${ok?"ok":"err"}">${ok?"✓":"✕"}</span> ${q.f[lang]} <button class="primary" id="qNext">→</button>`;
  document.querySelectorAll("[data-opt]").forEach(x=>x.disabled=true);
  $("qNext").onclick=()=>{quizI++;if(quizI>=QUIZ.length){quizDone=true;
   if(quizScore>best)localStorage.setItem("otter-quiz-best",quizScore);}renderQuiz();};});}
function render(){document.documentElement.lang=lang==="bn"?"bn":"en";$("langBtn").textContent=lang==="bn"?"English":"বাংলা";
 $("subtitle").textContent=lang==="bn"?"বাংলাদেশের নদীর ভোঁদড় — আর পৃথিবীর প্রায় কোথাও না-থাকা মাছ ধরার অংশীদারিত্ব।":"Bangladesh's river otters — and the fishing partnership found almost nowhere else on Earth.";
 renderTabs();renderOverview();renderSpecies();renderIdentify();renderFishing();renderSightings();renderQuiz();}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("otter-lang",lang);render();};
render();
}
