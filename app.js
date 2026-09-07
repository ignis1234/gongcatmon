const POKE_SPRITES="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites";
const SHOWDOWN="https://play.pokemonshowdown.com/sprites/gen5";
const SHOWDOWN_HOME="https://play.pokemonshowdown.com/sprites/home";
const PIXELMON_FILE="https://pixelmonmod.com/wiki/Special:Redirect/file/";

const SCRIPT_LOADS=new Map();
function loadScriptOnce(src,test){
 if(test?.())return Promise.resolve();
 if(SCRIPT_LOADS.has(src))return SCRIPT_LOADS.get(src);
 const p=new Promise((resolve,reject)=>{
  const el=document.createElement("script");el.src=src;el.async=true;
  el.onload=()=>test&&!test()?reject(new Error(src+" 로드 후 데이터 없음")):resolve();
  el.onerror=()=>reject(new Error(src+" 로드 실패"));
  document.head.appendChild(el);
 });
 SCRIPT_LOADS.set(src,p);return p;
}
function ensureAssetBundle(name){return loadScriptOnce(`assets-${name}.js`,()=>window.GONGKETMON_ASSET_LOADED?.[name]||false)}
async function ensureAssets(...names){
 window.GONGKETMON_ASSET_LOADED=window.GONGKETMON_ASSET_LOADED||{};
 for(const name of names){
  if(window.GONGKETMON_ASSET_LOADED[name])continue;
  await loadScriptOnce(`assets-${name}.js`,()=>!!window.GONGKETMON_ASSET_LOADED?.[name]);
 }
}
function resolveAsset(src=""){return window.GONGKETMON_ASSETS?.[src]||src}
function ensureSiteData(){return loadScriptOnce("site-data.js",()=>!!window.GONGKETMON_STATIC_DATA)}
function ensureRecipeData(){return loadScriptOnce("recipe-data.js",()=>!!window.GONGKETMON_RECIPES)}
function ensureItemMap(){return loadScriptOnce("item-image-map.js",()=>!!window.GONGKETMON_ITEM_IMAGE_MAP)}
const BULBA_FORM_ART="https://archives.bulbagarden.net/wiki/Special:Redirect/file/";

const ROUTES={
 latest:{title:"Pixelmon 9.4.0 신규 포켓몬",subtitle:"2026년 8월 17일 공개된 Pixelmon 9.4.0에서 추가된 포켓몬과 폼입니다.",renderer:"latest"},
 dex:{title:"픽셀몬 도감",subtitle:"이름·타입·종족값·바이옴·시간·아이템으로 검색합니다.",staticKey:"dex",renderer:"dex"},
 mega:{title:"메가진화",subtitle:"메가진화 포켓몬을 인터넷 공식 아트워크와 함께 확인합니다.",staticKey:"mega",renderer:"forms"},
 gmax:{title:"거다이맥스 / 무한다이맥스",subtitle:"거다이맥스 33폼과 무한다이맥스 1폼을 인터넷 이미지로 확인합니다.",staticKey:"gmax",renderer:"forms"},
 mining:{title:"포켓볼 제작 및 광질 팁",subtitle:"포켓볼 사진·포획률·효과와 광물 추천 좌표를 함께 검색합니다.",staticKey:"mining",renderer:"mining"},
 items:{title:"편의성 및 특수 아이템",subtitle:"아이템 이미지·제작법·사용법을 검색합니다.",staticKey:"items",renderer:"items"},
 recipes:{title:"마인크래프트·픽셀몬 전체 조합법",subtitle:"Minecraft 1.21.1과 Pixelmon 9.4.0의 실제 게임 파일에서 추출한 조합법입니다.",renderer:"recipes"},
 guide:{title:"도감 안내",subtitle:"Pixelmon 9.4.0 스폰 시간·조건·바이옴 정보를 보기 좋게 정리했습니다.",staticKey:"guide",renderer:"guide"}
};

const BALL_SLUGS={
 "몬스터볼":"poke-ball","수퍼볼":"great-ball","슈퍼볼":"great-ball","하이퍼볼":"ultra-ball","퀵볼":"quick-ball","다크볼":"dusk-ball",
 "레벨볼":"level-ball","타이마볼":"timer-ball","드림볼":"dream-ball","리피드볼":"repeat-ball","리피트볼":"repeat-ball","다이브볼":"dive-ball",
 "헤비볼":"heavy-ball","스피드볼":"fast-ball","러브러브볼":"love-ball","프레미어볼":"premier-ball","마스터볼":"master-ball","파크볼":"park-ball",
 "프렌드볼":"friend-ball","루어볼":"lure-ball","럭셔리볼":"luxury-ball","문볼":"moon-ball","네스트볼":"nest-ball","넷트볼":"net-ball",
 "사파리볼":"safari-ball","콤페볼":"sport-ball","힐볼":"heal-ball","페더볼":"feather-ball","윙볼":"wing-ball","제트볼":"jet-ball","메가톤볼":"leaden-ball","기가톤볼":"gigaton-ball",
 "프레셔스볼":"cherish-ball","스트레인지볼":"strange-ball","GS볼":"gs-ball","울트라볼":"beast-ball","오리진볼":"origin-ball","크리스마스볼":"christmas-ball",
 "고대의 몬스터볼":"poke-ball-hisui","고대의 수퍼볼":"great-ball-hisui","고대의 하이퍼볼":"ultra-ball-hisui","고대의 헤비볼":"heavy-ball-hisui",
 "(히스이) 몬스터볼":"poke-ball-hisui","(히스이) 슈퍼볼":"great-ball-hisui","(히스이) 수퍼볼":"great-ball-hisui","(히스이) 하이퍼볼":"ultra-ball-hisui","(히스이) 헤비볼":"heavy-ball-hisui","(히스이) 메가톤볼":"leaden-ball","(히스이) 기가톤볼":"gigaton-ball","(히스이) 페더볼":"feather-ball","(히스이) 윙볼":"wing-ball","(히스이) 제트볼":"jet-ball"
};

const BALL_WIKI={
 "오리진볼":"Grid_Origin_Ball.png","GS볼":"Grid_GS_Ball.png","크리스마스볼":"Grid_Christmas_Ball.png","울트라볼":"Grid_Beast_Ball.png",
 "(히스이) 몬스터볼":"Grid_Poke_Ball_(Hisui).png","(히스이) 슈퍼볼":"Grid_Great_Ball_(Hisui).png","(히스이) 하이퍼볼":"Grid_Ultra_Ball_(Hisui).png",
 "(히스이) 헤비볼":"Grid_Heavy_Ball_(Hisui).png","(히스이) 메가톤볼":"Grid_Leaden_Ball.png","(히스이) 기가톤볼":"Grid_Gigaton_Ball.png",
 "(히스이) 페더볼":"Grid_Feather_Ball.png","(히스이) 윙볼":"Grid_Wing_Ball.png","(히스이) 제트볼":"Grid_Jet_Ball.png"
};
const BALL_LOCAL_STEMS={
 "고대의 몬스터볼":"ancient_poke_ball","고대의 수퍼볼":"ancient_great_ball","고대의 하이퍼볼":"ancient_ultra_ball","고대의 헤비볼":"ancient_heavy_ball",
 "(히스이) 몬스터볼":"ancient_poke_ball","(히스이) 수퍼볼":"ancient_great_ball","(히스이) 슈퍼볼":"ancient_great_ball","(히스이) 하이퍼볼":"ancient_ultra_ball","(히스이) 헤비볼":"ancient_heavy_ball",
 "메가톤볼":"leaden_ball","기가톤볼":"gigaton_ball","페더볼":"feather_ball","윙볼":"wing_ball","제트볼":"jet_ball"
};
const BALL_EXACT_PATHS={
 "고대의 수퍼볼":"images/items/exact/0498_ancient_great_ball.png","고대의 슈퍼볼":"images/items/exact/0498_ancient_great_ball.png","고대의 헤비볼":"images/items/exact/0081_ancient_heavy_ball.png","고대의 몬스터볼":"images/items/exact/0333_ancient_poke_ball.png","고대의 하이퍼볼":"images/items/exact/0924_ancient_ultra_ball.png",
 "다이브볼":"images/items/exact/0185_dive_ball.png","드림볼":"images/items/exact/0227_dream_ball.png","다크볼":"images/items/exact/0189_dusk_ball.png","스피드볼":"images/items/exact/0515_fast_ball.png","페더볼":"images/items/exact/0880_feather_ball.png","패더볼":"images/items/exact/0880_feather_ball.png","프렌드볼":"images/items/exact/0902_friend_ball.png","기가톤볼":"images/items/exact/0135_gigaton_ball.png","수퍼볼":"images/items/exact/0499_great_ball.png","슈퍼볼":"images/items/exact/0499_great_ball.png","힐볼":"images/items/exact/0960_heal_ball.png","헤비볼":"images/items/exact/0941_heavy_ball.png","제트볼":"images/items/exact/0733_jet_ball.png","메가톤볼":"images/items/exact/0324_leaden_ball.png","레벨볼":"images/items/exact/0250_level_ball.png","러브러브볼":"images/items/exact/0242_love_ball.png","러브볼":"images/items/exact/0242_love_ball.png","루어볼":"images/items/exact/0273_lure_ball.png","럭셔리볼":"images/items/exact/0244_luxury_ball.png","문볼":"images/items/exact/0339_moon_ball.png","네스트볼":"images/items/exact/0157_nest_ball.png","넷트볼":"images/items/exact/0164_net_ball.png","넷볼":"images/items/exact/0164_net_ball.png","몬스터볼":"images/items/exact/0334_poke_ball.png","포켓볼":"images/items/exact/0334_poke_ball.png","프레미어볼":"images/items/exact/0899_premier_ball.png","프리미어볼":"images/items/exact/0899_premier_ball.png","퀵볼":"images/items/exact/0795_quick_ball.png","리피드볼":"images/items/exact/0295_repeat_ball.png","리피트볼":"images/items/exact/0295_repeat_ball.png","사파리볼":"images/items/exact/0475_safari_ball.png","콤페볼":"images/items/exact/0792_sport_ball.png","타이마볼":"images/items/exact/0816_timer_ball.png","타이머볼":"images/items/exact/0816_timer_ball.png","하이퍼볼":"images/items/exact/0925_ultra_ball.png","윙볼":"images/items/exact/0667_wing_ball.png","울트라볼":"images/items/exact/0656_beast_ball.png","프레셔스볼":"images/items/exact/0901_cherish_ball.png","크리스마스볼":"images/items/exact/0797_christmas_ball.png","GS볼":"images/items/exact/0000_gs_ball.png","마스터볼":"images/items/exact/0309_master_ball.png","오리진볼":"images/items/exact/0634_origin_ball.png","파크볼":"images/items/exact/0875_park_ball.png","스트레인지볼":"images/items/exact/0511_strange_ball.png","미스터볼":"images/items/exact/0309_master_ball.png"
};

const ITEM_SLUG_PATTERNS=[
 ["특성캡슐","ability-capsule"],["특성패치","ability-patch"],["이상한사탕","rare-candy"],["다이맥스사탕","dynamax-candy"],
 ["학습장치","exp-share"],["빨간실","destiny-knot"],["변함없는돌","everstone"],["흉내허브","mirror-herb"],["은왕관","bottle-cap"],["금왕관","gold-bottle-cap"],
 ["PP 업","pp-up"],["포인트 맥스","pp-max"],["천계의피리","azure-flute"],["구슬","orb"],["달의 돌","moon-stone"],["태양의 돌","sun-stone"],
 ["불꽃의 돌","fire-stone"],["천둥의 돌","thunder-stone"],["물의 돌","water-stone"],["리프의 돌","leaf-stone"],["얼음의 돌","ice-stone"],
 ["어둠의 돌","dusk-stone"],["빛의 돌","shiny-stone"],["각성의 돌","dawn-stone"]
];

const PIXELMON_ITEM_FILES=[
 ["오래된 러닝슈즈","Grid_Old_Running_Shoes.png"],["고래왕자물뿌리개","Grid_Wailmer_Pail.png"],["치료기","Grid_Red_Healer.png"],
 ["PC","Grid_Red_PC.png"],["교환기","Grid_Trade_Machine.png"],["엘리베이터","Grid_Elevator.png"],["낡은 낚싯대","Grid_Old_Rod.png"],
 ["좋은 낚싯대","Grid_Good_Rod.png"],["대단한 낚싯대","Grid_Super_Rod.png"],["진화의 돌 삽","Grid_Thunder_Stone_Shovel.png"],
 ["망치","Grid_Iron_Hammer.png"],["주입기","Grid_Infuser.png"],["요리 냄비","Grid_Cooking_Pot.png"],["화석 클리너","Grid_Fossil_Cleaner.png"],
 ["화석 복원기","Grid_Fossil_Machine.png"],["키우미집","Grid_Ranch_Block.png"],["이동 발판","Grid_Movement_Plate.png"],["복제 장치","Grid_Cloning_Machine.png"],
 ["지가르데 조립 장치","Grid_Zygarde_Machine.png"],["지가르데 큐브","Grid_Zygarde_Cube.png"],["미스터리 박스","Grid_Mystery_Box.png"],
 ["천계의피리","Grid_Azure_Flute.png"],["파랑조각","Grid_Blue_Orb_Shard.png"],["빨강조각","Grid_Red_Orb_Shard.png"],["크리스탈방울","Grid_Clear_Bell.png"],
 ["해명의방울","Grid_Tidal_Bell.png"],["포켓 가방","Grid_Poke_Bag.png"],["골드 루어 케이스","Grid_Gold_Lure_Casing.png"],["강한 루어","Grid_Strong_Shiny_Lure.png"]
];



const LATEST_940_SPECIES=[
 {no:"1012",name:"차데스\n(Poltchageist)\nPixelmon 9.4.0 신규",type:"풀/고스트",stat:"308",biome:"정글(Jungle), Evil 지형",time:"밤",condition:"지상",other:"범작(Counterfeit) / 걸작(Artisan) 폼 · 2~3성 레이드",evo:"찻잔 아이템을 사용해 그우린차로 진화"},
 {no:"1013",name:"그우린차\n(Sinistcha)\nPixelmon 9.4.0 신규",type:"풀/고스트",stat:"508",biome:"정글(Jungle), Evil 지형",time:"밤",condition:"지상",other:"범작(Counterfeit) / 걸작(Artisan) 폼 · 4~5성 레이드"},
 {no:"1014",name:"조타구\n(Okidogi)\nPixelmon 9.4.0 신규",type:"독/격투",stat:"555",other:"Pixelmon 9.4.0 신규 전설 포켓몬"},
 {no:"1015",name:"이야후\n(Munkidori)\nPixelmon 9.4.0 신규",type:"독/에스퍼",stat:"555",other:"Pixelmon 9.4.0 신규 전설 포켓몬"},
 {no:"1016",name:"기로치\n(Fezandipiti)\nPixelmon 9.4.0 신규",type:"독/페어리",stat:"555",other:"Pixelmon 9.4.0 신규 전설 포켓몬"},
 {no:"1017",name:"오거폰\n(Ogerpon)\nPixelmon 9.4.0 신규",type:"풀",stat:"550",biome:"Mountainous Forest 지형",time:"새벽/해질녘",condition:"Legendary Tracker 완료 후 The Masked Wanderer 리서치로 스폰 해금",other:"벽록/우물/화덕/주춧돌 가면 폼 · 5성 레이드"},
 {no:"1018",name:"브리두라스\n(Archaludon)\nPixelmon 9.4.0 신규",type:"강철/드래곤",stat:"600",biome:"Mountainous 지형",time:"새벽/해질녘",condition:"지상",other:"5성 레이드"},
 {no:"1024",name:"테라파고스\n(Terapagos)\nPixelmon 9.4.0 신규",type:"노말",stat:"450",other:"노말 폼 BST 450 · 테라스탈 폼 BST 600"},
 {no:"1025",name:"복숭악동\n(Pecharunt)\nPixelmon 9.4.0 신규",type:"독/고스트",stat:"600",other:"Pixelmon 9.4.0 신규 환상 포켓몬"}
];
const LATEST_940_DEX_NUMBERS=new Set([1012,1013,1014,1015,1016,1017,1018,1024,1025]);

const LATEST_940_FORMS=[
 {no:"1012",ko:"차데스 · 범작",en:"Poltchageist Counterfeit",type:"풀/고스트",stat:"308",tokens:["counterfeit","phony","base"]},
 {no:"1012",ko:"차데스 · 걸작",en:"Poltchageist Artisan",type:"풀/고스트",stat:"308",tokens:["artisan"]},
 {no:"1013",ko:"그우린차 · 범작",en:"Sinistcha Counterfeit",type:"풀/고스트",stat:"508",tokens:["counterfeit","phony","base"]},
 {no:"1013",ko:"그우린차 · 걸작",en:"Sinistcha Artisan",type:"풀/고스트",stat:"508",tokens:["artisan"]},
 {no:"1014",ko:"조타구",en:"Okidogi",type:"독/격투",stat:"555",tokens:["base","none"]},
 {no:"1015",ko:"이야후",en:"Munkidori",type:"독/에스퍼",stat:"555",tokens:["base","none"]},
 {no:"1016",ko:"기로치",en:"Fezandipiti",type:"독/페어리",stat:"555",tokens:["base","none"]},
 {no:"1017",ko:"오거폰 · 벽록의 가면",en:"Ogerpon Teal Mask",type:"풀",stat:"550",tokens:["teal"]},
 {no:"1017",ko:"오거폰 · 우물의 가면",en:"Ogerpon Wellspring Mask",type:"풀/물",stat:"550",tokens:["wellspring"]},
 {no:"1017",ko:"오거폰 · 화덕의 가면",en:"Ogerpon Hearthflame Mask",type:"풀/불꽃",stat:"550",tokens:["hearthflame"]},
 {no:"1017",ko:"오거폰 · 주춧돌의 가면",en:"Ogerpon Cornerstone Mask",type:"풀/바위",stat:"550",tokens:["cornerstone"]},
 {no:"1018",ko:"브리두라스",en:"Archaludon",type:"강철/드래곤",stat:"600",tokens:["base","none"]},
 {no:"1024",ko:"테라파고스 · 노말 폼",en:"Terapagos Normal Form",type:"노말",stat:"450",tokens:["normal","base"]},
 {no:"1024",ko:"테라파고스 · 테라스탈 폼",en:"Terapagos Terastal Form",type:"노말",stat:"600",tokens:["terastal"]},
 {no:"1025",ko:"복숭악동",en:"Pecharunt",type:"독/고스트",stat:"600",tokens:["base","none"]}
];

function localData(){return window.PIXELMON_LOCAL||{}}
function localDexImage(no){
 const x=localData().byDex||{};
 return x[String(dexNum(no))]||"";
}
function localSpriteList(no){
 const x=localData().allSpritesByDex||{};
 return x[String(dexNum(no))]||[];
}
function localNamedMap(no){
 const x=localData().namedByDex||{};
 return x[String(dexNum(no))]||{};
}
function localSpriteSearch(no,tokens=[]){
 const all=localSpriteList(no);
 if(!all.length)return "";
 const ts=tokens.map(x=>slugify(x).replaceAll("-","_")).filter(Boolean);
 for(const p of all){
   const low=p.toLowerCase().replaceAll("-","_");
   if(ts.length&&ts.every(t=>low.includes(t)))return p;
 }
 for(const t of ts){
   const hit=all.find(p=>p.toLowerCase().replaceAll("-","_").includes(t));
   if(hit)return hit;
 }
 return "";
}
function localNamedSprite(no,name=""){
 const map=localNamedMap(no);
 const key=slugify(name).replaceAll("-","_");
 if(map[key])return map[key];
 const keys=Object.keys(map);
 const hit=keys.find(k=>k.includes(key)||key.includes(k));
 return hit?map[hit]:"";
}
function localItemByStem(stem=""){
 const map=localData().itemByStem||{};
 const k=slugify(stem).replaceAll("-","_");
 return map[k]||"";
}
function localFormSprite(no,form=""){
 const map=localData().formByDex||{};
 return map[String(dexNum(no))]?.[String(form).toLowerCase()]||"";
}
function formKey(raw,no,route,hint=""){
 const n=splitPokemonName(raw),e=n.en;
 if(route==="mega"){
   const m=e.match(/\s([XY])$/i);
   return m?`mega${m[1].toLowerCase()}`:"mega";
 }
 if(route==="gmax"){
   if(dexNum(no)===890)return "eternamax";
   if(dexNum(no)===892){
     const h=`${e} ${hint}`;
     if(/Rapid Strike|격투\s*\/\s*물|물/i.test(h))return "gmaxrs";
     if(/Single Strike|격투\s*\/\s*악|악/i.test(h))return "gmaxss";
   }
   return "gmax";
 }
 return "";
}

const ARCHIVE_FORM_COUNTS={mega:54,gmax:33,eternamax:1,maxTotal:34};
const state={route:"dex",cache:new Map(),dexRows:[],quick:"",pendingQuery:"",globalIndex:null,globalBuilding:false,counts:{dex:1028,mega:ARCHIVE_FORM_COUNTS.mega,gmax:ARCHIVE_FORM_COUNTS.gmax,eternamax:ARCHIVE_FORM_COUNTS.eternamax}};
const $=(s,p=document)=>p.querySelector(s), $$=(s,p=document)=>[...p.querySelectorAll(s)];
const esc=(v="")=>String(v).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;");
const normalizeText=(v="")=>String(v??"").replace(/\r/g,"").trim();
const rowValue=(r,i)=>normalizeText(r?.[i]??"");

function slugify(s=""){return normalizeText(s).toLowerCase().replace(/[♀♂.'’]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"")}
function splitPokemonName(raw=""){const l=normalizeText(raw).split("\n").filter(Boolean);return{ko:l[0]||"이름 없음",en:(l[1]||"").replace(/^\(/,"").replace(/\)$/,""),tags:l.slice(2).join(" · ")}}
function dexNum(v){const n=parseInt(String(v).match(/\d+/)?.[0]||"",10);return Number.isFinite(n)?n:0}
function pokemonOfficial(no){
 const n=dexNum(no);
 return n?`https://cdn.jsdelivr.net/gh/PokeAPI/sprites@master/sprites/pokemon/other/official-artwork/${n}.png`:"";
}
function pokemonOfficialFallback(no){
 const n=dexNum(no);
 return n?`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${n}.png`:"";
}
function pokemonHomeByName(raw){const n=splitPokemonName(raw);return n.en?`${SHOWDOWN_HOME}/${slugify(n.en)}.png`:""}
function baseShowdownFromName(raw){const n=splitPokemonName(raw);return n.en?`${SHOWDOWN}/${slugify(n.en)}.png`:""}
function formHomeSlug(raw,no,route,hint=""){
 const n=splitPokemonName(raw), e=n.en;
 if(route==="mega"&&/^Mega /i.test(e)){
   const b=e.replace(/^Mega /i,"");
   const m=b.match(/^(.*)\s([XY])$/i);
   return m?`${slugify(m[1])}-mega${m[2].toLowerCase()}`:`${slugify(b)}-mega`;
 }
 if(route==="gmax"){
   if(dexNum(no)===890)return "eternatus-eternamax";
   if(dexNum(no)===892){
     const h=`${e} ${hint}`;
     if(/Rapid Strike|격투\s*\/\s*물|물/i.test(h))return "urshifu-rapidstrike-gmax";
     if(/Single Strike|격투\s*\/\s*악|악/i.test(h))return "urshifu-singlestrike-gmax";
   }
   const baseName=e.replace(/^Gigantamax\s+/i,"").split(":")[0].trim();
   return `${slugify(baseName)}-gmax`;
 }
 return slugify(e);
}
function officialFormArtwork(raw,no,route,hint=""){
 const n=splitPokemonName(raw),e=n.en.trim(),id=String(dexNum(no)).padStart(4,"0");
 let filename="";
 if(route==="mega"&&/^Mega /i.test(e)){
   let base=e.replace(/^Mega /i,"").trim(),suffix="Mega";
   const m=base.match(/^(.*)\s([XY])$/i);
   if(m){base=m[1].trim();suffix=`Mega ${m[2].toUpperCase()}`}
   filename=`${id}${base}-${suffix}.png`;
 }else if(route==="gmax"){
   if(dexNum(no)===890){filename=`${id}Eternatus-Eternamax.png`}
   else{
     let base=e.replace(/^Gigantamax\s+/i,"").replace(/^Eternamax\s+/i,"").trim();
     let suffix="Gigantamax";
     if(dexNum(no)===892){
       const key=formKey(raw,no,route,hint);
       if(key==="gmaxrs")suffix="Gigantamax Rapid Strike";
       else if(key==="gmaxss")suffix="Gigantamax Single Strike";
     }
     filename=`${id}${base}-${suffix}.png`;
   }
 }
 return filename?BULBA_FORM_ART+encodeURIComponent(filename.replaceAll(" ","_")):"";
}

function formImage(raw,no,route,hint=""){
 const official=officialFormArtwork(raw,no,route,hint);
 const slug=formHomeSlug(raw,no,route,hint);
 const render=slug?`${SHOWDOWN_HOME}/${slug}.png`:"";
 return official||render;
}
const SPECIAL_DEX_IMAGES={
 1026:[
  "https://s3.pokeos.com/pokeos-uploads/assets/pokemon/home/render/1026.png?v=3",
  "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A240%2Ccw%3A1440%2Cch%3A1080%2Cq%3A80%2Cw%3A1440/9rnj2Ee7m5gcC7GV26oRcF.jpg",
  "images/starters/1026_browt.png"
 ],
 1029:[
  "https://s3.pokeos.com/pokeos-uploads/assets/pokemon/home/render/1029.png?v=3",
  "https://cdn.mos.cms.futurecdn.net/v2/t%3A0%2Cl%3A420%2Ccw%3A1080%2Cch%3A1080%2Cq%3A80%2Cw%3A1080/PvLCFf4mTgVhgunEnaQ6UM.jpg",
  "images/starters/1029_pombon.png"
 ],
 1032:[
  "https://s3.pokeos.com/pokeos-uploads/assets/pokemon/home/render/1032.png?v=3",
  "https://pbs.twimg.com/profile_images/2027393040663592960/XG2xHKH0.jpg",
  "images/starters/1032_gecqua.png"
 ]
};
function pokemonImageCandidates(raw,no){
 const n=dexNum(no);
 return [...(SPECIAL_DEX_IMAGES[n]||[]),pokemonHomeByName(raw), pokemonOfficial(no), pokemonOfficialFallback(no), baseShowdownFromName(raw)].filter(Boolean);
}
function dexExactImageCandidates(p){
 // For the 1:1 audited dex rows, only use the exact high-res form and then the exact local JAR sprite.
 // Never fall through to a base-species image for a different form.
 const exact=[p?.highresImage,p?.image].filter(Boolean);
 if(exact.length)return [...new Set(exact)];
 return pokemonImageCandidates(p?.name||"",p?.no||p?.dexId||"");
}
function formImageCandidates(raw,no,route,hint=""){
 const official=officialFormArtwork(raw,no,route,hint);
 const slug=formHomeSlug(raw,no,route,hint);
 const render=slug?`${SHOWDOWN_HOME}/${slug}.png`:"";
 // Special-form pages must never fall back to base-species or pixel/JAR artwork.
 return [...new Set([official,render].filter(Boolean))];
}
function itemPokeUrl(slug){return `${POKE_SPRITES}/items/${slug}.png`}
function wikiFile(file){return PIXELMON_FILE+encodeURIComponent(file).replace(/%2F/g,"/")}

function placeholderSvg(label="ITEM"){
 const t=String(label).replace(/[<>&"']/g,"").slice(0,4).toUpperCase();
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#24304c"/><stop offset="1" stop-color="#111827"/></linearGradient></defs><rect width="120" height="120" rx="24" fill="url(#g)"/><circle cx="60" cy="58" r="34" fill="none" stroke="#f4c542" stroke-opacity=".35" stroke-width="4"/><text x="60" y="66" text-anchor="middle" font-family="Arial" font-size="18" font-weight="700" fill="#f4c542">${t}</text></svg>`;
 return "data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);
}
function imgTag(candidates=[],alt="",cls=""){
 const arr=[...new Set(candidates.filter(Boolean).map(resolveAsset))];
 const first=arr.shift()||placeholderSvg(alt);
 const encoded=esc(JSON.stringify(arr));
 return `<img class="${cls}" loading="lazy" src="${esc(first)}" data-fallbacks="${encoded}" data-placeholder="${esc(placeholderSvg(alt))}" alt="${esc(alt)}" onerror="nextImage(this)">`;
}
window.nextImage=function(img){
 let a=[];try{a=JSON.parse(img.dataset.fallbacks||"[]")}catch{}
 if(a.length){img.src=a.shift();img.dataset.fallbacks=JSON.stringify(a)}
 else{img.onerror=null;img.src=img.dataset.placeholder||placeholderSvg(img.alt)}
};


const LOCAL_ITEM_HINTS=[
 ["오래된 러닝슈즈","old_running_shoes"],["고래왕자물뿌리개","wailmer_pail"],["치료기","healer"],
 ["PC","pc"],["교환기","trade_machine"],["엘리베이터","elevator"],["낡은 낚싯대","old_rod"],
 ["좋은 낚싯대","good_rod"],["대단한 낚싯대","super_rod"],["망치","hammer"],["주입기","infuser"],
 ["요리 냄비","cooking_pot"],["화석 클리너","fossil_cleaner"],["화석 복원기","fossil_machine"],
 ["키우미집","ranch"],["이동 발판","movement_plate"],["복제 장치","cloning_machine"],
 ["지가르데 큐브","zygarde_cube"],["미스터리 박스","mystery_box"],["천계의피리","azure_flute"]
];
function localItemCandidates(name=""){
 const clean=normalizeText(name).split("\\n")[0].replace(/\\*.*$/,"").trim();
 const out=[];
 const exactStem=BALL_LOCAL_STEMS?.[clean];
 if(exactStem){const p=localItemByStem(exactStem);if(p)out.push(p)}
 const ballKey=Object.keys(BALL_SLUGS).find(k=>clean===k)||Object.keys(BALL_SLUGS).find(k=>clean.includes(k));
 if(ballKey){
   const slug=BALL_SLUGS[ballKey].replaceAll("-","_");
   [slug,slug.replace("_ball","ball"),slug.replace("poke_","poke")].forEach(s=>{const p=localItemByStem(s);if(p)out.push(p)});
 }
 for(const [ko,hint] of LOCAL_ITEM_HINTS)if(clean.includes(ko)){const p=localItemByStem(hint);if(p)out.push(p)}
 for(const [ko,slug] of ITEM_SLUG_PATTERNS)if(clean.includes(ko)){const p=localItemByStem(slug.replaceAll("-","_"));if(p)out.push(p)}
 return [...new Set(out)];
}


const ITEM_LOCAL_IMAGES=[
 ["N-루나라이저","images/items/n_lunarizer.png"],
 ["N-솔라라이저","images/items/n_solarizer.png"],
 ["Oa10712의 낚시 낚싯대","images/items/oasrod.png"],
 ["PP 맥스","images/items/pp_max.png"],
 ["오래된 러닝슈즈","images/items/oldrunningboots.png"],
 ["고래왕자물뿌리개","images/items/wailmerpail.png"],
 ["치료기","images/items/healer.png"],
 ["PC","images/items/pc.png"],
 ["교환기","images/items/trademachine.png"],
 ["엘리베이터","images/items/elevator.png"],
 ["낡은 낚싯대","images/items/oldrod.png"],
 ["좋은 낚싯대","images/items/goodrod.png"],
 ["대단한 낚싯대","images/items/superrod.png"],
 ["진화의 돌 삽","images/items/dawnstoneshovel.png"],
 ["진화의 돌","images/items/firestone.png"],
 ["망치(해머)","images/items/ironhammer.png"],
 ["주입기","images/items/infuser.png"],
 ["요리 냄비","images/items/cooking_pot.png"],
 ["화석 클리너","images/items/fossilcleaner.png"],
 ["화석 복원기 뚜껑","images/items/fossilmachinetop.png"],
 ["화석 복원기 모니터","images/items/fossilmachinedisplay.png"],
 ["화석 복원기 탱크","images/items/fossilmachinetank.png"],
 ["화석 복원기 본체","images/items/fossilmachinebase.png"],
 ["화석 복원기","images/items/fossilmachine.png"],
 ["키우미집","images/items/ranchblock.png"],
 ["이동 발판","images/items/movement_plate.png"],
 ["녹색 탱크","images/items/clonergreen.png"],
 ["복제머신 연결기","images/items/clonercord.png"],
 ["주황색 탱크","images/items/clonerorange.png"],
 ["복제 장치","images/items/cloningmachine.png"],
 ["지가르데 조립 장치","images/items/reassembly_unit.png"],
 ["지가르데 큐브","images/items/zygarde_cube.png"],
 ["미스터리 박스","images/items/mystery_box.png"],
 ["천계의피리","images/items/azure_flute.png"],
 ["파랑조각","images/items/blue_shard.png"],
 ["빨강조각","images/items/red_shard.png"],
 ["크리스탈방울/해명의방울","images/items/clear_bell.png"],
 ["구슬","images/items/emptyorb.png"],
 ["포켓 가방","images/items/poke_bag_red.png"],
 ["특성캡슐","images/items/abilitycapsule.png"],
 ["특성패치","images/items/abilitypatch.png"],
 ["이상한사탕","images/items/rarecandy.png"],
 ["미라클사이다","images/items/rare_soda.png"],
 ["원더풀사이다","images/items/ultra_rare_soda.png"],
 ["경험사탕","images/items/xl_exp_candy.png"],
 ["카레","images/items/plain.png"],
 ["날개","images/items/health_wing.png"],
 ["영양제","images/items/protein.png"],
 ["쥬스","images/items/purple_juice.png"],
 ["기술 PP","images/items/pp_up.png"],
 ["은왕관/금왕관","images/items/golden_bottlecap.png"],
 ["다이맥스사탕","images/items/dynamax_candy.png"],
 ["학습장치/마스터 학습장치","images/items/expall.png"],
 ["민트","images/items/mint_green.png"],
 ["빨간실","images/items/destinyknot.png"],
 ["변함없는돌","images/items/everstone.png"],
 ["흉내허브","images/items/mirrorherb.png"],
 ["이시의 모래시계","images/items/gold.png"],
 ["골드 루어 케이스","images/items/lure_gold.png"],
 ["강한 루어","images/items/lure_gold.png"]
];
function manualItemImage(name=""){
 const raw=normalizeText(name);
 const first=raw.split("\n")[0].trim();
 for(const [key,path] of ITEM_LOCAL_IMAGES){
   if(first===key||first.startsWith(key)||raw.includes(key))return path;
 }
 return "";
}
function itemImageCandidates(name="",exactPath=""){
 const clean=normalizeText(name).split("\n")[0].replace(/\*.*$/,"").trim();
 const list=[exactPath,BALL_EXACT_PATHS[clean]||"",manualItemImage(name),...localItemCandidates(name)].filter(Boolean);
 const ballKey=Object.keys(BALL_SLUGS).find(k=>clean===k)||Object.keys(BALL_SLUGS).find(k=>clean.includes(k));
 if(ballKey){
   list.push(itemPokeUrl(BALL_SLUGS[ballKey]));
   if(BALL_WIKI[ballKey])list.push(wikiFile(BALL_WIKI[ballKey]));
   list.push(wikiFile(`Grid_${clean.replaceAll(" ","_")}.png`));
   return list;
 }
 for(const [k,slug] of ITEM_SLUG_PATTERNS)if(clean.includes(k)){list.push(itemPokeUrl(slug));break}
 for(const [k,file] of PIXELMON_ITEM_FILES)if(clean.includes(k)){list.unshift(wikiFile(file));break}
 if(clean.includes("진화의 돌"))list.push(itemPokeUrl("fire-stone"),itemPokeUrl("water-stone"),itemPokeUrl("thunder-stone"));
 return list.length?list:[wikiFile(`Grid_${clean.replace(/[()/*~]/g,"").trim().replace(/\s+/g,"_")}.png`)];
}

async function loadStaticData(config){
 const key=config.staticKey||config.renderer;
 const cacheKey=`static:${key}`;
 if(state.cache.has(cacheKey))return state.cache.get(cacheKey);
 await ensureSiteData();
 const source=window.GONGKETMON_STATIC_DATA;
 const payload=source?.[key];
 if(!payload)throw new Error(`내장 데이터 "${key}"를 찾을 수 없습니다.`);
 state.cache.set(cacheKey,payload);
 return payload;
}
function setSync(t,type=""){const e=$("#syncStatus");if(!e)return;e.textContent=t;e.className=`sync-status ${type}`.trim()}
function typeChips(t=""){return normalizeText(t).split("/").filter(Boolean).map(x=>`<span class="type-chip type-${esc(x)}">${esc(x)}</span>`).join("")}

// 포켓몬 6세대 이후(페어리 포함) 기본 타입 상성표.
// 약점 표시는 특성/도구/테라스탈 등 전투 중 추가 보정은 제외하고 방어 타입만 계산한다.
const TYPE_ORDER=["노말","불꽃","물","전기","풀","얼음","격투","독","땅","비행","에스퍼","벌레","바위","고스트","드래곤","악","강철","페어리"];
const TYPE_ATTACK_CHART={
 "노말":{"바위":.5,"고스트":0,"강철":.5},
 "불꽃":{"불꽃":.5,"물":.5,"풀":2,"얼음":2,"벌레":2,"바위":.5,"드래곤":.5,"강철":2},
 "물":{"불꽃":2,"물":.5,"풀":.5,"땅":2,"바위":2,"드래곤":.5},
 "전기":{"물":2,"전기":.5,"풀":.5,"땅":0,"비행":2,"드래곤":.5},
 "풀":{"불꽃":.5,"물":2,"풀":.5,"독":.5,"땅":2,"비행":.5,"벌레":.5,"바위":2,"드래곤":.5,"강철":.5},
 "얼음":{"불꽃":.5,"물":.5,"풀":2,"얼음":.5,"땅":2,"비행":2,"드래곤":2,"강철":.5},
 "격투":{"노말":2,"얼음":2,"독":.5,"비행":.5,"에스퍼":.5,"벌레":.5,"바위":2,"고스트":0,"악":2,"강철":2,"페어리":.5},
 "독":{"풀":2,"독":.5,"땅":.5,"바위":.5,"고스트":.5,"강철":0,"페어리":2},
 "땅":{"불꽃":2,"전기":2,"풀":.5,"독":2,"비행":0,"벌레":.5,"바위":2,"강철":2},
 "비행":{"전기":.5,"풀":2,"격투":2,"벌레":2,"바위":.5,"강철":.5},
 "에스퍼":{"격투":2,"독":2,"에스퍼":.5,"악":0,"강철":.5},
 "벌레":{"불꽃":.5,"풀":2,"격투":.5,"독":.5,"비행":.5,"에스퍼":2,"고스트":.5,"악":2,"강철":.5,"페어리":.5},
 "바위":{"불꽃":2,"얼음":2,"격투":.5,"땅":.5,"비행":2,"벌레":2,"강철":.5},
 "고스트":{"노말":0,"에스퍼":2,"고스트":2,"악":.5},
 "드래곤":{"드래곤":2,"강철":.5,"페어리":0},
 "악":{"격투":.5,"에스퍼":2,"고스트":2,"악":.5,"페어리":.5},
 "강철":{"불꽃":.5,"물":.5,"전기":.5,"얼음":2,"바위":2,"강철":.5,"페어리":2},
 "페어리":{"불꽃":.5,"격투":2,"독":.5,"드래곤":2,"악":2,"강철":.5}
};
function pokemonTypes(t=""){
 return normalizeText(t).replace(/\s+/g,"").split(/[\/,+·]/).map(x=>x.trim()).filter(x=>TYPE_ORDER.includes(x)).slice(0,2);
}
function typeEffectivenessData(t=""){
 const defs=pokemonTypes(t);if(!defs.length)return[];
 return TYPE_ORDER.map((attack,order)=>{
   let mult=1;for(const defend of defs)mult*=TYPE_ATTACK_CHART[attack]?.[defend]??1;
   return{type:attack,mult,order};
 });
}
function weaknessData(t=""){
 return typeEffectivenessData(t).filter(x=>x.mult>1).sort((a,b)=>b.mult-a.mult||a.order-b.order);
}
function multiplierText(mult){
 if(mult===0.25)return"0.25";
 if(mult===0.5)return"0.5";
 return String(mult);
}
function effectivenessChip(x){
 return `<span class="pkm-tm-chip pkm-tm-mult-${String(x.mult).replace(".","-")} type-${esc(x.type)}"><b>${esc(x.type)}</b><em>×${multiplierText(x.mult)}</em></span>`;
}
function weaknessHtml(t="",compact=false){
 const rows=weaknessData(t);
 if(!rows.length)return`<span class="pkm-tm-none">표시 가능한 약점 없음</span>`;
 return `<div class="pkm-tm-list ${compact?"compact":""}">${rows.map(effectivenessChip).join("")}</div>${compact?"":`<small class="pkm-tm-note">타입 상성 기준 · 특성/도구/테라스탈 효과 제외</small>`}`;
}
function typeMatchupHtml(t=""){
 const rows=typeEffectivenessData(t);
 if(!rows.length)return`<span class="pkm-tm-none">표시 가능한 타입 상성 없음</span>`;
 const groups=[
   {label:"약점",sub:"×4 / ×2",cls:"pkm-tm-weak",rows:rows.filter(x=>x.mult>1).sort((a,b)=>b.mult-a.mult||a.order-b.order)},
   {label:"보통",sub:"×1",cls:"pkm-tm-neutral",rows:rows.filter(x=>x.mult===1)},
   {label:"반감",sub:"×0.5 / ×0.25",cls:"pkm-tm-resist",rows:rows.filter(x=>x.mult>0&&x.mult<1).sort((a,b)=>a.mult-b.mult||a.order-b.order)},
   {label:"무효",sub:"×0",cls:"pkm-tm-immune",rows:rows.filter(x=>x.mult===0)}
 ];
 return `<div class="pkm-tm-groups">${groups.map(g=>`<section class="pkm-tm-group ${g.cls}"><div class="pkm-tm-heading"><strong>${g.label}</strong><span>${g.sub}</span><em>${g.rows.length}개 타입</em></div>${g.rows.length?`<div class="pkm-tm-list">${g.rows.map(effectivenessChip).join("")}</div>`:`<span class="pkm-tm-empty">해당 없음</span>`}</section>`).join("")}</div><small class="pkm-tm-note">공격받는 기준의 타입 상성 · 전체 18타입 표시 · 특성/도구/테라스탈 효과 제외</small>`;
}
function cardTypeMatchupDetails(t=""){
 return `<details class="pkm-tm-card-details"><summary>전체 상성 보기 <span>×1 포함</span></summary><div class="pkm-tm-card-body">${typeMatchupHtml(t)}</div></details>`;
}
function headHtml(c,count="",countId=""){return`<div class="section-head"><div><h2>${esc(c.title)}</h2></div>${count?`<div class="result-count"${countId?` id="${esc(countId)}"`:""}>${esc(count)}</div>`:""}</div>`}
function renderError(c,e){
 const msg=String(e?.message||"알 수 없는 오류");
 $("#view").innerHTML=`${headHtml(c)}<div class="error-box">
   <strong>내장 데이터를 불러오지 못했습니다.</strong>
   <div>${esc(msg)}</div>
   <div style="margin-top:10px">site-data.js와 현재 파일들이 모두 함께 업로드되어 있는지 확인해 주세요.</div>
 </div>`;
 setSync("데이터 오류","error");
}

function mapDexRows(rows){
 const base=[];let lastDexId=0;
 for(let rowIndex=0;rowIndex<rows.length;rowIndex++){
  const r=rows[rowIndex];
  const rawNo=rowValue(r,0),name=rowValue(r,2),n=dexNum(rawNo);
  if(n)lastDexId=n;
  if(!name)continue;
  const parsedSpawn=parseSpawnCondition(rowValue(r,7));
  base.push({
   no:rawNo,
   dexId:n||lastDexId,
   name,
   type:rowValue(r,3),
   stat:rowValue(r,4),
   biome:(window.GONGKETMON_STATIC_DATA?.naturalBiomeSummaryExact?.[rowIndex]??rowValue(r,5)),
   time:(window.GONGKETMON_STATIC_DATA?.naturalTimeSummaryExact?.[rowIndex]??rowValue(r,6)),
   condition:rowValue(r,7),
   naturalSpawn:(window.GONGKETMON_STATIC_DATA?.naturalSpawnExact?.[rowIndex]||parsedSpawn.natural),
   specialSpawn:parsedSpawn.special,
   specialSpawnHelp:parsedSpawn.help,
   other:rowValue(r,8),
   evo:rowValue(r,9),
   drop:(window.GONGKETMON_STATIC_DATA?.killDropsExact?.[rowIndex]||rowValue(r,10)||"없음"),
   held:(window.GONGKETMON_STATIC_DATA?.caughtHeldItemsExact?.[rowIndex]||rowValue(r,11)||"없음"),
   mount:rowValue(r,12),
   image:(window.GONGKETMON_STATIC_DATA?.dexImageExact?.[rowIndex]||""),
   highresImage:(window.GONGKETMON_STATIC_DATA?.dexHighresExact?.[rowIndex]||""),
   exactForm:(window.GONGKETMON_STATIC_DATA?.dexFormExact?.[rowIndex]||""),
   catchPercent:(window.GONGKETMON_STATIC_DATA?.catchPercentExact?.[rowIndex]??null),
   catchRateInternal:(window.GONGKETMON_STATIC_DATA?.catchRateInternalExact?.[rowIndex]??null)
  });
 }
 const nums=new Set(base.map(x=>x.dexId).filter(Boolean));
 for(const p of LATEST_940_SPECIES){
  const n=dexNum(p.no);
  if(!nums.has(n)){
   const parsedSpawn=parseSpawnCondition(p.condition||"");
   base.push({...p,dexId:n,drop:p.drop||"",held:p.held||"",mount:p.mount||"",naturalSpawn:parsedSpawn.natural,specialSpawn:parsedSpawn.special,specialSpawnHelp:parsedSpawn.help});
   nums.add(n)
  }
 }
 return base;
}
function dexSpeciesCount(rows){return new Set(rows.map(x=>x.dexId||dexNum(x.no)).filter(Boolean)).size}
function setHeroCounts(){
 const d=$("#heroCount"),m=$("#heroMegaCount"),g=$("#heroGmaxCount"),e=$("#heroEternamaxCount");
 if(d)d.textContent=Number(state.counts.dex||0).toLocaleString("ko-KR");
 if(m)m.textContent=Number(state.counts.mega||0).toLocaleString("ko-KR");
 if(g)g.textContent=Number(state.counts.gmax||0).toLocaleString("ko-KR");
 if(e)e.textContent=Number(state.counts.eternamax||0).toLocaleString("ko-KR");
}
async function updateHeroCounts(){
 const counts=window.GONGKETMON_STATIC_DATA?.counts||{};
 state.counts.dex=Number(counts.dexSpecies||1028);
 state.counts.mega=Number(counts.mega||ARCHIVE_FORM_COUNTS.mega);
 state.counts.gmax=Number(counts.gmax||ARCHIVE_FORM_COUNTS.gmax);
 state.counts.eternamax=Number(counts.eternamax||ARCHIVE_FORM_COUNTS.eternamax);
 setHeroCounts();
}
function renderDexFilters(){return`<div class="filters panel">
 <input id="q" class="input search-wide" autocomplete="off" placeholder="이름·영문명·바이옴·드랍 아이템 검색…">
 <select id="typeFilter" class="select"><option value="">모든 타입</option>${["노말","불꽃","물","전기","풀","얼음","격투","독","땅","비행","에스퍼","벌레","바위","고스트","드래곤","악","강철","페어리"].map(t=>`<option>${t}</option>`).join("")}</select>
 <input id="minStat" class="input" type="number" min="0" placeholder="최소 종족값">
 <select id="timeFilter" class="select"><option value="">모든 시간</option><option>낮</option><option>밤</option><option>아침</option><option>오후</option><option>일출</option><option>일몰</option><option>자정</option><option>언제든</option></select>
 <select id="mountFilter" class="select"><option value="">모든 탈것</option><option>지상</option><option>공중</option><option>수중</option></select></div>
 <div class="quick-filters"><button class="chip-btn active" data-quick="">전체</button><button class="chip-btn" data-quick="스타팅">스타팅</button><button class="chip-btn" data-quick="전설">전설</button><button class="chip-btn" data-quick="환상">환상</button><button class="chip-btn" data-quick="9.4.0 신규">🆕 9.4.0 신규</button></div>`}
function formatCatchPercent(v){const n=Number(v);return Number.isFinite(n)?`${n.toFixed(2)}%`:"—"}
function dexCard(p,index){const n=splitPokemonName(p.name);return`<article class="pokemon-card" data-index="${index}" tabindex="0"><div class="card-top"><span class="dex-no">#${esc(p.dexId||p.no||"—")}</span><span class="stat-pill">BST ${esc(p.stat||"—")}</span></div><div class="art-wrap">${imgTag(dexExactImageCandidates(p),n.ko,"pixel-img")}</div><div class="card-body"><h3>${esc(n.ko)}</h3><div class="en-name">${esc(n.en)}</div>${n.tags?`<div class="tagline">${esc(n.tags)}</div>`:""}<div class="type-row">${typeChips(p.type)}</div><div class="catch-pill" title="HP 100% · 상태이상 없음 · 몬스터볼 1× 기준">🎯 기본 포획률 <b>${formatCatchPercent(p.catchPercent)}</b></div></div></article>`}
function filterDex(){
 const q=normalizeText($("#q")?.value).toLowerCase(),type=rowValue([$("#typeFilter")?.value],0),min=Number($("#minStat")?.value||0),time=normalizeText($("#timeFilter")?.value),mount=normalizeText($("#mountFilter")?.value),quick=state.quick;
 const f=state.dexRows.filter(p=>{
  const hay=Object.values(p).join(" ").toLowerCase();
  const dexId=p.dexId||dexNum(p.no);
  const quickOk=!quick||(quick==="9.4.0 신규"?LATEST_940_DEX_NUMBERS.has(dexId):hay.includes(quick.toLowerCase()));
  return(!q||hay.includes(q))&&(!type||p.type.includes(type))&&(!min||Number(p.stat)>=min)&&(!time||p.time.includes(time))&&(!mount||p.mount.includes(mount))&&quickOk;
 });
 const rc=$("#resultCount");if(rc){const species=dexSpeciesCount(f);rc.textContent=`${species.toLocaleString("ko-KR")}마리 · 폼 포함 ${f.length.toLocaleString("ko-KR")}개 항목`}$("#dexGrid").innerHTML=f.length?f.map(p=>dexCard(p,state.dexRows.indexOf(p))).join(""):`<div class="empty" style="grid-column:1/-1">조건에 맞는 포켓몬이 없습니다.</div>`;bindDexCards()
}
function bindDexCards(){$$(".pokemon-card").forEach(c=>{const o=()=>openPokemonDetail(state.dexRows[+c.dataset.index]);c.addEventListener("click",o);c.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();o()}})})}

const NATURAL_SPAWN_TOKENS={
 "지상":"지상","잔디":"잔디","공중":"공중","지하":"지하","수중":"수중","해저":"해저","Tree Top":"나무 위","Indoors":"실내","Manmade":"인공 구조물 주변","Cave Rock":"동굴 암반","Underground Water":"지하 물속","Surface Water":"수면","Lava Floor":"용암 바닥","Underground Lava":"지하 용암","Surface Lava":"용암 표면","Liquid Floor":"액체 바닥"
};
const SPECIAL_SPAWN_TOKENS={
 "카레":{label:"🍛 카레 요리",helpKey:"curry"},"Curry":{label:"🍛 카레 요리",helpKey:"curry"},"Curry Sweet":{label:"🍛 카레 요리(달콤)",helpKey:"curry"},"Curry Bitter":{label:"🍛 카레 요리(쓴맛)",helpKey:"curry"},"Curry Dry":{label:"🍛 카레 요리(드라이)",helpKey:"curry"},"Curry Sour":{label:"🍛 카레 요리(신맛)",helpKey:"curry"},"Curry Spicy":{label:"🍛 카레 요리(매운맛)",helpKey:"curry"},
 "박치기":{label:"🌳 나무에 박치기",helpKey:"headbutt"},"Headbutt":{label:"🌳 나무에 박치기",helpKey:"headbutt"},"Sweet Scent":{label:"🌸 달콤한향기",helpKey:"sweetscent"},"Forage":{label:"🔍 탐색/채집",helpKey:"forage"},"Rock Smash":{label:"⛏ 바위깨기",helpKey:"rocksmash"},
 "Old Rod":{label:"🎣 낡은 낚싯대",helpKey:"oldrod"},"Good Rod":{label:"🎣 좋은 낚싯대",helpKey:"goodrod"},"Super Rod":{label:"🎣 대단한 낚싯대",helpKey:"superrod"},"Oas Rod":{label:"🎣 OA 낚싯대",helpKey:"oasrod"},"Old Rod Lava":{label:"🎣 용암 낚시(낡은 낚싯대)",helpKey:"lavafishing"},"Good Rod Lava":{label:"🎣 용암 낚시(좋은 낚싯대)",helpKey:"lavafishing"},"Super Rod Lava":{label:"🎣 용암 낚시(대단한 낚싯대)",helpKey:"lavafishing"}
};
const SPECIAL_SPAWN_HELP={
 curry:"🍛 카레 요리: 카레를 만들었을 때 냄새에 이끌려 나타나는 스폰입니다.",
 headbutt:"🌳 나무에 박치기: 박치기(Headbutt) 외부기술을 나무에 사용했을 때 출현합니다.",
 sweetscent:"🌸 달콤한향기: Sweet Scent 외부기술을 사용했을 때 출현합니다.",
 forage:"🔍 탐색/채집: 포켓몬의 탐색(Forage) 기능 사용 시 출현합니다.",
 rocksmash:"⛏ 바위깨기: Rock Smash 외부기술로 바위를 깼을 때 출현합니다.",
 oldrod:"🎣 낡은 낚싯대: Old Rod로 낚시할 때 출현합니다.",
 goodrod:"🎣 좋은 낚싯대: Good Rod로 낚시할 때 출현합니다.",
 superrod:"🎣 대단한 낚싯대: Super Rod로 낚시할 때 출현합니다.",
 oasrod:"🎣 OA 낚싯대: OA 전용 낚싯대로 낚시할 때 출현합니다.",
 lavafishing:"🔥 용암 낚시: 용암에서 전용 낚시 방식으로 출현합니다."
};
function classifySpawnToken(token=""){
 const t=normalizeText(token);
 if(SPECIAL_SPAWN_TOKENS[t])return{kind:"special",label:SPECIAL_SPAWN_TOKENS[t].label,helpKey:SPECIAL_SPAWN_TOKENS[t].helpKey};
 if(NATURAL_SPAWN_TOKENS[t])return{kind:"natural",label:NATURAL_SPAWN_TOKENS[t]};
 return{kind:"natural",label:t};
}
function formatSpawnLine(labels,rest=""){return`${labels.join(", ")}${rest?` · ${rest}`:""}`}
function parseSpawnCondition(raw=""){
 const natural=[],special=[];const helpKeys=[];
 normalizeText(raw).split("\n").map(x=>x.trim()).filter(Boolean).forEach(line=>{
  if(!line.startsWith("위치:")){natural.push(line);return;}
  const content=line.replace(/^위치:\s*/,"");
  const parts=content.split("·").map(x=>x.trim()).filter(Boolean);
  const tokenPart=parts.shift()||"";
  const rest=parts.join(" · ");
  const naturalTokens=[],specialTokens=[];
  tokenPart.split(",").map(x=>x.trim()).filter(Boolean).forEach(token=>{
   const info=classifySpawnToken(token);
   if(info.kind==="special"){
    specialTokens.push(info.label);
    if(info.helpKey&&!helpKeys.includes(info.helpKey))helpKeys.push(info.helpKey);
   }else naturalTokens.push(info.label);
  });
  if(naturalTokens.length)natural.push(formatSpawnLine(naturalTokens,rest));
  if(specialTokens.length)special.push(formatSpawnLine(specialTokens,rest));
 });
 return{natural:uniqTexts(natural).join("\n"),special:uniqTexts(special).join("\n"),help:helpKeys.map(k=>SPECIAL_SPAWN_HELP[k]).filter(Boolean).join("\n")};
}
function renderBiomeSummary(raw=""){
 const biomes=normalizeText(raw).split("·").map(x=>x.trim()).filter(Boolean);
 if(!biomes.length)return esc(raw||"-");
 return `<div class="biome-chip-list">${biomes.map(b=>`<span class="biome-chip">${esc(b)}</span>`).join("")}</div>`;
}
function naturalSpawnIcon(label=""){
 const k=label.trim();
 if(k.includes("시간"))return"🕒";
 if(k.includes("날씨"))return"☀️";
 if(k.includes("바이옴"))return"🌍";
 if(k.includes("구조물"))return"🏛️";
 if(k.includes("Y"))return"↕️";
 if(k.includes("빛"))return"💡";
 if(k.includes("블록"))return"🧱";
 if(k.includes("달"))return"🌙";
 if(k.includes("현실 시간"))return"🗓️";
 return"•";
}
function renderNaturalSpawn(raw=""){
 const lines=normalizeText(raw).split("\n").map(x=>x.trim()).filter(Boolean);
 if(!lines.length)return `<div class="spawn-empty">자연 스폰 정보 없음</div>`;
 if(lines.length===1&&lines[0].includes("스폰 없음"))return `<div class="spawn-empty">${esc(lines[0])}</div>`;
 const first=lines.shift()||"";
 const m=first.match(/^(.*?)(?:\s*·\s*레벨\s*(.+))?$/);
 const location=(m?.[1]||first).trim();
 const level=(m?.[2]||"").trim();
 const conds=lines.map(line=>line.replace(/^•\s*/,"")).filter(Boolean).map(line=>{
   const fields=[];
   const parts=line.split(" · ").map(x=>x.trim()).filter(Boolean);
   for(const part of parts){
     const pos=part.indexOf(":");
     if(pos>0)fields.push({label:part.slice(0,pos).trim(),value:part.slice(pos+1).trim()});
     else fields.push({label:"조건",value:part});
   }
   return fields;
 });
 return `<div class="natural-spawn-box">
   <div class="spawn-overview">
     <span class="spawn-location">📍 ${esc(location||"위치 정보 없음")}</span>
     ${level?`<span class="spawn-level">Lv. ${esc(level)}</span>`:""}
   </div>
   ${conds.length?`<div class="spawn-condition-list">${conds.map((fields,i)=>{
      const biomeField=fields.find(f=>f.label.includes("바이옴"));
      const otherFields=fields.filter(f=>f!==biomeField);
      return `<article class="spawn-condition-card">
        <div class="spawn-condition-head"><span>조건 ${i+1}</span></div>
        ${otherFields.length?`<div class="spawn-meta-list">${otherFields.map(f=>`<div class="spawn-meta-row"><span class="spawn-meta-label">${naturalSpawnIcon(f.label)} ${esc(f.label)}</span><b>${esc(f.value)}</b></div>`).join("")}</div>`:""}
        ${biomeField?`<div class="spawn-biome-block"><div class="spawn-meta-label">🌍 ${esc(biomeField.label)}</div><div class="spawn-biome-chips">${biomeField.value.split(",").map(x=>x.trim()).filter(Boolean).map(x=>`<span>${esc(x)}</span>`).join("")}</div></div>`:""}
      </article>`;
   }).join("")}</div>`:""}
 </div>`;
}
function renderDetailField(k,v){
 const wide=["타입 상성 (방어)","자연 스폰 바이옴","자연 스폰","특수 출현","특수 출현 설명","그 외 / 희귀도","진화 정보"].includes(k);
 let body=esc(v);
 if(k==="타입 상성 (방어)")body=typeMatchupHtml(v);
 if(k==="자연 스폰 바이옴")body=renderBiomeSummary(v);
 if(k==="자연 스폰")body=renderNaturalSpawn(v);
 return `<div class="detail-item ${wide?"wide":""} ${k==="자연 스폰"?"spawn-detail-item":""} ${k==="타입 상성 (방어)"?"pkm-tm-detail-item":""}"><strong>${esc(k)}</strong><div>${body}</div></div>`;
}
function openPokemonDetail(p){if(!p)return;const n=splitPokemonName(p.name);const fields=[["타입",p.type],["타입 상성 (방어)",p.type],["종족값",p.stat],["기본 포획률",formatCatchPercent(p.catchPercent)],["자연 스폰 바이옴",p.biome],["자연 스폰 시간",p.time],["자연 스폰",p.naturalSpawn||p.condition],["특수 출현",p.specialSpawn],["특수 출현 설명",p.specialSpawnHelp],["그 외 / 희귀도",p.other],["진화 정보",p.evo],["처치 시 드랍 아이템",p.drop],["포획 시 지닌 아이템",p.held],["탈것",p.mount]];
 $("#dialogBody").innerHTML=`<div class="detail-head"><div>${imgTag(dexExactImageCandidates(p),n.ko,"pixel-img")}</div><div><div class="number">NO. ${esc(p.dexId||p.no||"—")}</div><h2>${esc(n.ko)}</h2><div class="en-name">${esc(n.en)}</div>${n.tags?`<div class="tagline">${esc(n.tags)}</div>`:""}<div class="type-row">${typeChips(p.type)}</div><div class="catch-detail-badge">🎯 기본 포획률 <strong>${formatCatchPercent(p.catchPercent)}</strong></div></div></div><div class="detail-content"><div class="catch-basis-note">기준: HP 100% · 상태이상 없음 · 몬스터볼 1× · 크리티컬 포획 보정 없음</div><div class="detail-grid">${fields.filter(([,v])=>v).map(([k,v])=>renderDetailField(k,v)).join("")}</div></div>`;openPokemonDialog()}

function openPokemonDialog(){
 const dlg=$("#detailDialog"),back=$("#detailBackdrop");
 if(!dlg)return;
 if(!dlg.open)dlg.show();
 if(back)back.hidden=false;
 document.body.classList.add("detail-open");
}
function closePokemonDetail(){
 const dlg=$("#detailDialog"),back=$("#detailBackdrop");
 if(dlg?.open)dlg.close();
 if(back)back.hidden=true;
 document.body.classList.remove("detail-open");
}

function renderDex(c,p){state.dexRows=mapDexRows(p.rows);state.counts.dex=1028;setHeroCounts();$("#view").innerHTML=`${headHtml(c,state.counts.dex.toLocaleString("ko-KR")+"마리 · 폼 포함 "+state.dexRows.length.toLocaleString("ko-KR")+"개 항목","resultCount")}${renderDexFilters()}<div id="dexGrid" class="dex-grid"></div>`;
 ["q","typeFilter","minStat","timeFilter","mountFilter"].forEach(id=>{$("#"+id)?.addEventListener("input",filterDex);$("#"+id)?.addEventListener("change",filterDex)});$$(".chip-btn").forEach(b=>b.addEventListener("click",()=>{state.quick=b.dataset.quick;$$(".chip-btn").forEach(x=>x.classList.toggle("active",x===b));filterDex()}));applyPending("#q",filterDex);filterDex()}

function latestImageCandidates(x){
 const raw=`${x.ko}\n(${x.en})`;
 return [pokemonHomeByName(raw),pokemonOfficial(x.no),pokemonOfficialFallback(x.no),baseShowdownFromName(raw)].filter(Boolean);
}
function renderLatest(c){
 $("#view").innerHTML=`${headHtml(c,LATEST_940_FORMS.length+"개 포켓몬/폼")}
 <div class="latest-note panel"><strong>Pixelmon 9.4.0</strong><span>오거폰, 테라파고스, 조타구, 이야후, 기로치, 복숭악동, 차데스, 그우린차, 브리두라스와 지원 폼을 포함합니다.</span></div>
 <div class="filters panel" style="grid-template-columns:1fr"><input id="latestQ" class="input" placeholder="9.4.0 신규 포켓몬/폼 검색…"></div>
 <div id="latestGrid" class="simple-grid"></div>`;
 const draw=()=>{
   const q=normalizeText($("#latestQ").value).toLowerCase();
   const rows=LATEST_940_FORMS.filter(x=>!q||(x.ko+" "+x.en+" "+x.type).toLowerCase().includes(q));
   $("#latestGrid").innerHTML=rows.map(x=>`<article class="visual-card latest-card">
     <span class="mini-no">#${esc(x.no)}</span><span class="visual-badge">9.4.0 NEW</span>
     <div class="visual-art">${imgTag(latestImageCandidates(x),x.ko,"pixel-img")}</div>
     <h3>${esc(x.ko)}</h3><div class="en-name">${esc(x.en)}</div>
     <div class="type-row">${typeChips(x.type)}</div><div class="pkm-tm-card-weakness"><span>약점</span>${weaknessHtml(x.type,true)}</div>${cardTypeMatchupDetails(x.type)}<p><b style="color:var(--accent)">BST ${esc(x.stat)}</b></p>
   </article>`).join("")||`<div class="empty" style="grid-column:1/-1">검색 결과가 없습니다.</div>`;
 };
 $("#latestQ").addEventListener("input",draw);applyPending("#latestQ",draw);draw();
}

function renderForms(c,p){const rows=p.rows.filter(r=>rowValue(r,2));setHeroCounts();const unit=state.route==="mega"?"폼":"개 형태";const totalLabel=state.route==="mega"?`${ARCHIVE_FORM_COUNTS.mega}폼`:`${ARCHIVE_FORM_COUNTS.gmax} 거다이맥스 + ${ARCHIVE_FORM_COUNTS.eternamax} 무한다이맥스`;$("#view").innerHTML=`${headHtml(c,totalLabel,"resultCount")}<div class="filters panel" style="grid-template-columns:1fr"><input id="formQ" class="input" placeholder="포켓몬·타입·기술 검색…"></div><div id="formGrid" class="simple-grid"></div>`;
 const draw=()=>{const q=normalizeText($("#formQ").value).toLowerCase();let lastNo="";const a=rows.map(r=>{const no=rowValue(r,0)||lastNo;if(rowValue(r,0))lastNo=rowValue(r,0);return{no,name:rowValue(r,2),type:rowValue(r,3),stat:rowValue(r,4),extra:rowValue(r,5)}}).filter(x=>!q||Object.values(x).join(" ").toLowerCase().includes(q));
 const rc=$("#resultCount");if(rc)rc.textContent=state.route==="mega"?`${a.length.toLocaleString("ko-KR")}폼`:`${a.length.toLocaleString("ko-KR")}개 형태`;
 $("#formGrid").innerHTML=a.map(x=>{const n=splitPokemonName(x.name),special=state.route==="gmax"&&dexNum(x.no)===890;return`<article class="visual-card"><span class="mini-no">#${esc(x.no||"—")}</span>${x.stat?`<span class="visual-badge">BST ${esc(x.stat)}</span>`:""}<span class="form-kind-badge">${special?"무한다이맥스":state.route==="mega"?"MEGA":"G-MAX"}</span><div class="visual-art">${imgTag(formImageCandidates(x.name,x.no,state.route,x.type),n.ko,"pixel-form")}</div><h3>${esc(n.ko)}</h3><div class="en-name">${esc(n.en)}</div><div class="type-row">${typeChips(x.type)}</div><div class="pkm-tm-card-weakness"><span>약점</span>${weaknessHtml(x.type,true)}</div>${cardTypeMatchupDetails(x.type)}${x.extra?`<p>${esc(x.extra)}</p>`:""}</article>`}).join("")};
 $("#formQ").addEventListener("input",draw);applyPending("#formQ",draw);draw()}

function isBallName(n){const s=normalizeText(n);return !!Object.keys(BALL_SLUGS).find(k=>s===k)||["오리진볼","크리스마스볼"].includes(s)}
function extractBalls(rows){return rows.map(r=>({name:rowValue(r,0),base:rowValue(r,4),rate:rowValue(r,5)||rowValue(r,2),desc:rowValue(r,7)||rowValue(r,3)})).filter(x=>isBallName(x.name))}
function ballCard(x){const candidates=itemImageCandidates(x.name);return`<article class="visual-card ball-card"><span class="visual-badge">BALL</span><div class="visual-art">${imgTag(candidates,x.name,"pixel-item")}</div><h3>${esc(x.name)}</h3><div class="ball-meta">${x.base?`<span class="meta-pill">${esc(x.base)}</span>`:""}${x.rate?`<span class="meta-pill">${esc(x.rate)}</span>`:""}</div>${x.desc?`<p>${esc(x.desc)}</p>`:""}</article>`}
function removePlatinumTmi(rows){
 let skipping=false;
 return rows.filter(r=>{
  const text=r.map(v=>normalizeText(v)).filter(Boolean).join(" ");
  if(text.includes("백금 관련 TMI")){skipping=true;return false}
  if(skipping&&text.includes("포켓볼 조합법 및 설명")){skipping=false;return true}
  return !skipping;
 });
}
function miningSectionTitle(no,title,sub=""){return `<div class="guide-section-title mining-section-title"><span>${esc(no)}</span><div><strong>${esc(title)}</strong>${sub?`<small>${esc(sub)}</small>`:""}</div></div>`}
function miningCleanRows(rows){return removePlatinumTmi(rows.filter(r=>r.some(v=>normalizeText(v))))}
function miningFindRow(rows,text){return rows.findIndex(r=>r.some(v=>normalizeText(v).includes(text)))}
function miningSummary(rows){
 const row=rows.find(r=>normalizeText(rowValue(r,0)).startsWith("3줄 요약"));
 if(!row)return [];
 return normalizeText(rowValue(row,0)).split("\n").map(x=>x.trim()).filter(x=>x&&!x.includes("3줄 요약")).map(x=>x.replace(/^\d+\.\s*/,""));
}
function miningMinerals(rows){
 const titleIdx=miningFindRow(rows,"광물 좌표 및 팁");
 const recipeIdx=miningFindRow(rows,"포켓볼 조합법 및 설명");
 const craftIdx=miningFindRow(rows,"▼ 제작 가능한 포켓볼");
 const ballIdx=[recipeIdx,craftIdx].filter(i=>i>titleIdx).sort((a,b)=>a-b)[0]??rows.length;
 if(titleIdx<0)return [];
 let head=-1;
 for(let i=titleIdx+1;i<ballIdx;i++)if(normalizeText(rowValue(rows[i],0))==="광물"){head=i;break}
 if(head<0)return [];
 const out=[];
 for(let i=head+1;i<ballIdx;i++){
  const r=rows[i],name=normalizeText(rowValue(r,0));
  if(!name)continue;
  const range=normalizeText(rowValue(r,1)),recommended=normalizeText(rowValue(r,2));
  if(!range&&!recommended)continue;
  out.push({name,range,recommended,note:normalizeText(rowValue(r,3)),category:normalizeText(rowValue(r,4)),extra:normalizeText(rowValue(r,8))});
 }
 return out;
}
function miningRecipeInfo(rows){
 const start=miningFindRow(rows,"포켓볼 조합법 및 설명");
 const end=miningFindRow(rows,"▼ 제작 가능한 포켓볼");
 if(start<0)return {formula:"",tips:[]};
 let formula="";const tips=[];
 for(let i=start+1;i<(end>start?end:rows.length);i++){
  const a=normalizeText(rowValue(rows[i],0)),tip=normalizeText(rowValue(rows[i],8));
  if(!formula&&a.startsWith("볼 조합 방법"))formula=a;
  if(tip)tips.push(tip);
 }
 return {formula,tips:uniqTexts(tips)};
}
function miningBallRows(rows,startText,endText){
 const start=miningFindRow(rows,startText);
 const end=endText?miningFindRow(rows,endText):-1;
 if(start<0)return [];
 const out=[];
 for(let i=start+1;i<(end>start?end:rows.length);i++){
  const name=normalizeText(rowValue(rows[i],0));
  if(!isBallName(name))continue;
  out.push({name,recipe:normalizeText(rowValue(rows[i],1)),base:normalizeText(rowValue(rows[i],4)),rate:normalizeText(rowValue(rows[i],5)||rowValue(rows[i],2)),desc:normalizeText(rowValue(rows[i],7)||rowValue(rows[i],3))});
 }
 return out;
}
function miningMineralCard(x){return `<article class="mining-mineral-card"><div class="mining-mineral-head"><span class="mining-ore-dot"></span><h3>${esc(x.name)}</h3></div><div class="mining-mineral-stats"><div><strong>생성 가능한 높이 (Y)</strong><span>${esc(x.range||"-")}</span></div><div><strong>추천 채굴 높이 (Y)</strong><span>${esc(x.recommended||"-")}</span></div></div>${x.note?`<div class="mining-mineral-note"><strong>알아둘 점</strong><span>${esc(x.note)}</span></div>`:""}${x.extra?`<div class="mining-mineral-tip">${esc(x.extra)}</div>`:""}</article>`}
function miningBallCard(x,kind="craft"){const candidates=itemImageCandidates(x.name);return `<article class="mining-ball-card ${kind}"><div class="mining-ball-art">${imgTag(candidates,x.name,"pixel-item")}</div><div class="mining-ball-main"><div class="mining-ball-title"><h3>${esc(x.name)}</h3><span>${kind==="craft"?"제작 가능":"제작 불가"}</span></div><div class="mining-ball-meta">${x.base?`<div><strong>몬스터볼 대비</strong><span>${esc(x.base)}</span></div>`:""}${x.rate?`<div><strong>적용 조건</strong><span>${esc(x.rate)}</span></div>`:""}</div>${x.recipe?`<div class="mining-ball-recipe"><strong>제작법</strong><span>${esc(x.recipe)}</span></div>`:""}${x.desc?`<p>${esc(x.desc)}</p>`:""}</div></article>`}
function renderMining(c,p){
 const all=miningCleanRows(p.rows),summary=miningSummary(all),minerals=miningMinerals(all),craft=miningBallRows(all,"▼ 제작 가능한 포켓볼","▼ 제작 불가능한 볼"),unavailable=miningBallRows(all,"▼ 제작 불가능한 볼","");
 const totalBalls=craft.length+unavailable.length;
 $("#view").innerHTML=`${headHtml(c,totalBalls+"종 볼")}<div class="filters panel mining-search"><input id="miningQ" class="input" placeholder="광물·Y좌표·포켓볼 이름·포획 보정 검색…"></div><div id="miningContent" class="mining-modern"></div>`;
 const draw=()=>{
  const q=normalizeText($("#miningQ").value).toLowerCase();
  const match=x=>!q||Object.values(x).join(" ").toLowerCase().includes(q);
  const ms=minerals.filter(match),cb=craft.filter(match),ub=unavailable.filter(match);
  const vanilla=ms.filter(x=>x.category==="일반 광물"),pixelmonOres=ms.filter(x=>x.category!=="일반 광물");
  const beginnerSummary=[
   "광물은 카드의 ‘추천 채굴 높이(Y)’를 먼저 보면 됩니다. 그 높이에서 캐는 것이 가장 간단합니다. ‘생성 가능한 높이’는 해당 광물이 나올 수 있는 전체 범위입니다.",
   "현재 Y좌표는 마인크래프트에서 F3를 눌러 확인할 수 있습니다. XYZ 좌표 중 가운데 숫자가 Y(높이)입니다. 예: XYZ 120 / -24 / 350이면 Y는 -24입니다.",
   "포켓볼은 카드에 적힌 몬스터볼 대비 수치와 적용 조건만 보면 됩니다. 퀵볼·다크볼처럼 조건형 볼은 조건이 맞을 때만 높은 보정이 적용됩니다."
  ];
  const summaryHtml=!q?`<section class="guide-section mining-summary-section">${miningSectionTitle("00","핵심 요약","처음 보는 사람은 아래 3가지만 기억하면 됩니다")}<div class="mining-summary-grid">${beginnerSummary.map((t,i)=>`<div class="mining-summary-card"><span>${i+1}</span><p>${esc(t)}</p></div>`).join("")}</div></section>`:"";
  const vanillaHtml=vanilla.length?`<section class="guide-section">${miningSectionTitle("01","일반 광물 좌표","Minecraft 1.21.1 · 오버월드/네더 기본 광물")}<div class="mining-mineral-grid">${vanilla.map(miningMineralCard).join("")}</div></section>`:"";
  const pixelmonOreHtml=pixelmonOres.length?`<section class="guide-section">${miningSectionTitle("02","Pixelmon 전용 광물","Pixelmon 9.4.0 JAR worldgen 기준")}<div class="mining-mineral-grid">${pixelmonOres.map(miningMineralCard).join("")}</div></section>`:"";
  const craftHtml=cb.length?`<section class="guide-section">${miningSectionTitle("03","제작 가능한 포켓볼",cb.length+"종")}<div class="mining-ball-grid">${cb.map(x=>miningBallCard(x,"craft")).join("")}</div></section>`:"";
  const unavailableHtml=ub.length?`<section class="guide-section">${miningSectionTitle("04","제작 불가능한 포켓볼",ub.length+"종")}<div class="mining-ball-grid">${ub.map(x=>miningBallCard(x,"unavailable")).join("")}</div></section>`:"";
  $("#miningContent").innerHTML=summaryHtml+vanillaHtml+pixelmonOreHtml+craftHtml+unavailableHtml||`<div class="empty">검색 결과가 없습니다.</div>`;
 };
 $("#miningQ").addEventListener("input",draw);applyPending("#miningQ",draw);draw();
}

function recipeIngredientHtml(item){
 if(!item)return `<div class="recipe-slot empty" aria-hidden="true"></div>`;
 const choices=item.options?.length?item.options.join(", "):item.name;
 const badge=item.optionCount>1?`<span class="recipe-choice">+${item.optionCount-1}</span>`:"";
 const qty=(item.count||1)>1?`<b class="recipe-slot-count">×${item.count}</b>`:"";
 return `<div class="recipe-slot filled" title="${esc(choices)}">${item.icon?imgTag([item.icon],item.name,"pixel-item"):`<span class="recipe-question">?</span>`}<span class="recipe-slot-name">${esc(item.name)}</span>${qty}${badge}</div>`;
}
function recipeOutputHtml(output,layout){
 const dynamic=!output.id;
 return `<div class="recipe-result ${dynamic?"dynamic":""}">${output.icon?imgTag([output.icon],output.name,"pixel-item"):`<span class="recipe-question large">?</span>`}<div><strong>${esc(output.name)}</strong>${output.en&&output.en!==output.name?`<small>${esc(output.en)}</small>`:""}${output.count>1?`<b>×${output.count}</b>`:""}${dynamic?`<em>${layout==="smithing"?"적용한 방어구가 결과물입니다":"조건에 따라 결과가 달라집니다"}</em>`:""}</div></div>`;
}
function recipeBoardHtml(recipe){
 let source="";
 if(recipe.layout==="grid"){
  source=`<div class="recipe-grid">${recipe.slots.map(recipeIngredientHtml).join("")}</div>`;
 }else if(recipe.layout==="machine"||recipe.layout==="smithing"){
  source=`<div class="recipe-inputs ${recipe.layout}">${recipe.inputs.map((item,i)=>`${i?`<b class="recipe-plus">+</b>`:""}${recipeIngredientHtml(item)}`).join("")}</div>`;
 }else{
  source=`<div class="recipe-special-note"><span>✦</span><p>게임 내 조건에 따라 재료나 결과가 달라지는 특수 조합입니다.</p></div>`;
 }
 return `<div class="recipe-workbench">${source}<div class="recipe-arrow">→</div>${recipeOutputHtml(recipe.output,recipe.layout)}</div>`;
}
function recipeMaterialRows(recipe){
 const source=[...recipe.slots,...recipe.inputs].filter(Boolean),grouped=[];
 source.forEach(item=>{const key=item.tag||item.id;const qty=item.count||1;const found=grouped.find(x=>x.key===key);if(found)found.count+=qty;else grouped.push({key,item,count:qty})});
 return grouped.map(({item,count})=>`<div class="recipe-material-row">${item.icon?imgTag([item.icon],item.name,"pixel-item"):`<span class="recipe-question">?</span>`}<div><strong>${esc(item.name)}${count>1?` ×${count}`:""}</strong>${item.optionCount>1?`<small>${esc(item.options.join(" · "))} 중 하나</small>`:item.en&&item.en!==item.name?`<small>${esc(item.en)}</small>`:""}</div></div>`).join("");
}
function recipeDetailHtml(recipe){
 if(!recipe)return `<div class="recipe-detail-empty">왼쪽 목록에서 조합법을 선택하세요.</div>`;
 const origin=recipe.source==="minecraft"?"MINECRAFT":recipe.namespace==="tcg"?"PIXELMON TCG":"PIXELMON";
 const time=recipe.time?`${Math.round(recipe.time/20*10)/10}초`:"";
 const meta=[recipe.group,recipe.method,time,recipe.experience?`경험치 ${recipe.experience}`:""].filter(Boolean);
 return `<div class="recipe-detail-head"><div><span class="recipe-origin ${recipe.source}">${origin}</span><span class="recipe-group">${esc(recipe.group)}</span>${recipe.variantTotal>1?`<span class="recipe-variant">조합 ${recipe.variantNo}/${recipe.variantTotal}</span>`:""}</div><h3>${esc(recipe.output.name)}</h3>${recipe.output.en&&recipe.output.en!==recipe.output.name?`<p>${esc(recipe.output.en)}</p>`:""}</div>${recipeBoardHtml(recipe)}<div class="recipe-detail-lower"><section><h4>필요한 재료</h4><div class="recipe-material-list">${recipeMaterialRows(recipe)||`<div class="recipe-special-copy">게임에서 조건에 따라 재료가 정해지는 특수 조합입니다.</div>`}</div></section><section><h4>조합 정보</h4><div class="recipe-info-chips">${meta.map(x=>`<span>${esc(x)}</span>`).join("")}</div><code>${esc(recipe.id)}</code></section></div>`;
}
function renderRecipes(c){
 const data=window.GONGKETMON_RECIPES||{recipes:[],count:0,counts:{minecraft:0,pixelmon:0}};
 const all=data.recipes||[];
 const duplicateTotals=new Map(),duplicateSeen=new Map();
 all.forEach(x=>{const key=x.output.id||x.output.name;duplicateTotals.set(key,(duplicateTotals.get(key)||0)+1)});
 all.forEach((x,index)=>{const key=x.output.id||x.output.name,n=(duplicateSeen.get(key)||0)+1;duplicateSeen.set(key,n);x.variantNo=n;x.variantTotal=duplicateTotals.get(key);x.recipeIndex=index});
 const methods=[...new Set(all.map(x=>x.method))].sort((a,b)=>a.localeCompare(b,"ko"));
 const groups=[...new Set(all.map(x=>x.group))].sort((a,b)=>a.localeCompare(b,"ko"));
 const optionHtml=list=>list.map(x=>`<option value="${esc(x)}">${esc(x)}</option>`).join("");
 $("#view").innerHTML=`${headHtml(c,data.count.toLocaleString()+"개")}<div class="recipe-summary"><div><strong>${(data.count||0).toLocaleString()}</strong><span>전체 조합법</span></div><div><strong>${(data.counts?.minecraft||0).toLocaleString()}</strong><span>마인크래프트</span></div><div><strong>${(data.counts?.pixelmon||0).toLocaleString()}</strong><span>픽셀몬</span></div></div><div class="recipe-app"><aside class="recipe-sidebar"><div class="recipe-source-tabs"><button class="active" data-source="">전체</button><button data-source="minecraft">마인크래프트</button><button data-source="pixelmon">픽셀몬</button></div><input id="recipeQ" class="input" autocomplete="off" placeholder="아이템·재료 검색"><div class="recipe-side-filters"><select id="recipeMethod" class="select"><option value="">모든 제작 방식</option>${optionHtml(methods)}</select><select id="recipeGroup" class="select"><option value="">모든 분류</option>${optionHtml(groups)}</select></div><div id="recipeResultCount" class="recipe-side-count"></div><div id="recipeList" class="recipe-select-list"></div><button id="recipeMore" class="recipe-more" hidden>다음 조합법 보기</button></aside><section id="recipeDetail" class="recipe-detail-panel"></section></div>`;
 let shown=80,filtered=[],source="",selected=null;
 const selectRecipe=recipe=>{selected=recipe;$("#recipeDetail").innerHTML=recipeDetailHtml(recipe);$$('.recipe-select').forEach(x=>x.classList.toggle('active',+x.dataset.index===recipe?.recipeIndex));if(innerWidth<820)$("#recipeDetail").scrollIntoView({behavior:"smooth",block:"start"})};
 const drawList=()=>{
  const visible=filtered.slice(0,shown);
  $("#recipeResultCount").textContent=`${filtered.length.toLocaleString()}개 조합법`;
  $("#recipeList").innerHTML=visible.map(x=>`<button class="recipe-select ${selected?.recipeIndex===x.recipeIndex?"active":""}" data-index="${x.recipeIndex}">${x.output.icon?imgTag([x.output.icon],x.output.name,"pixel-item"):`<span class="recipe-question">?</span>`}<span><strong>${esc(x.output.name)}${x.variantNo>1?` <em>·${x.variantNo}</em>`:""}</strong><small>${esc(x.method)} · ${esc(x.group)}</small></span><b>${x.output.count>1?`×${x.output.count}`:"›"}</b></button>`).join("")||`<div class="recipe-list-empty">검색 결과가 없습니다.</div>`;
  $$(".recipe-select").forEach(button=>button.addEventListener("click",()=>selectRecipe(all[+button.dataset.index])));
  const more=$("#recipeMore");more.hidden=shown>=filtered.length;more.textContent=`다음 ${Math.min(80,filtered.length-shown)}개 보기`;
 };
 const filter=()=>{
  const q=normalizeText($("#recipeQ").value).toLowerCase();
  const method=$("#recipeMethod").value,group=$("#recipeGroup").value;
  filtered=all.filter(x=>(!source||x.source===source)&&(!method||x.method===method)&&(!group||x.group===group)&&(!q||x.search.includes(q)));
  shown=80;if(!selected||!filtered.includes(selected))selected=filtered[0]||null;drawList();$("#recipeDetail").innerHTML=recipeDetailHtml(selected);
 };
 ["recipeQ","recipeMethod","recipeGroup"].forEach(id=>{$("#"+id).addEventListener("input",filter);$("#"+id).addEventListener("change",filter)});
 $$(".recipe-source-tabs button").forEach(button=>button.addEventListener("click",()=>{source=button.dataset.source;$$('.recipe-source-tabs button').forEach(x=>x.classList.toggle('active',x===button));filter()}));
 $("#recipeMore").addEventListener("click",()=>{shown+=80;drawList()});
 applyPending("#recipeQ",filter);filter();
}

function renderItems(c,p){const imageMap=window.GONGKETMON_ITEM_IMAGE_MAP||[];const rows=p.rows.map((r,sourceIndex)=>({r,sourceIndex})).filter(x=>x.r.some(Boolean));$("#view").innerHTML=`${headHtml(c,rows.length.toLocaleString("ko-KR")+"개 아이템")}<div class="filters panel" style="grid-template-columns:1fr"><input id="itemQ" class="input" placeholder="아이템 이름·재료·설명 검색…"></div><div id="itemList" class="info-list"></div>`;
 const draw=()=>{const q=normalizeText($("#itemQ").value).toLowerCase();const a=rows.map(({r,sourceIndex})=>({sourceIndex,name:rowValue(r,0),recipe:[1,2,3,4,5,6].map(i=>rowValue(r,i)).filter(Boolean).join("\n"),desc:rowValue(r,7),image:imageMap[sourceIndex]?.path||""})).filter(x=>x.name&&(!q||Object.values(x).join(" ").toLowerCase().includes(q)));$("#itemList").innerHTML=a.map(x=>`<article class="info-row"><div class="item-art">${imgTag(itemImageCandidates(x.name,x.image),x.name,"pixel-item")}</div><h3>${esc(x.name)}</h3><div class="info-values">${x.recipe?`<div class="info-cell"><strong>제작 / 획득</strong><span>${esc(x.recipe)}</span></div>`:""}${x.desc?`<div class="info-cell"><strong>설명</strong><span>${esc(x.desc)}</span></div>`:""}</div></article>`).join("")||`<div class="empty">검색 결과가 없습니다.</div>`};
 $("#itemQ").addEventListener("input",draw);applyPending("#itemQ",draw);draw()}

function docRows(rows){
 const filtered=rows.map(r=>r.filter(v=>normalizeText(v))).filter(cells=>cells.length);
 if(!filtered.length)return `<div class="empty">검색 결과가 없습니다.</div>`;
 const isSection=cells=>cells.length===1&&normalizeText(cells[0]).length<80;
 const isHeader=cells=>cells.length>1&&cells.length<=6&&cells.every(v=>normalizeText(v).length<=22)&&cells.join(" ").length<=110;
 const colCount=cells=>{
   const len=cells.length;
   if(len<=1)return 1;
   if(len>=10)return 5;
   if(len>=6)return 4;
   return len;
 };
 return filtered.map(cells=>{
   const section=isSection(cells);
   const header=!section&&isHeader(cells);
   const cols=section?1:colCount(cells);
   const rowClass=["doc-row",`cols-${cols}`];
   if(section)rowClass.push("section");
   if(header)rowClass.push("header");
   if(cells.length>=8)rowClass.push("dense");
   if(cells.length===1&&normalizeText(cells[0]).length>=140)rowClass.push("fulltext");
   return `<div class="${rowClass.join(" ")}" style="--cols:${cols}">${cells.map(v=>{
     const text=normalizeText(v);
     const lines=text.split("\n").filter(Boolean).length;
     const cellClass=["doc-cell"];
     if(!header&&text.length<=32&&lines<=4)cellClass.push("label");
     if(text.length>=140||lines>=8)cellClass.push("long");
     return `<div class="${cellClass.join(" ")}">${esc(v)}</div>`;
   }).join("")}</div>`;
 }).join("");
}
function renderDocument(c,p){const rows=p.rows.filter(r=>r.some(v=>normalizeText(v)));$("#view").innerHTML=`${headHtml(c)}<div class="filters panel" style="grid-template-columns:1fr"><input id="docQ" class="input" placeholder="이 페이지에서 검색…"></div><div id="docGrid" class="doc-grid"></div>`;const draw=()=>{const q=normalizeText($("#docQ").value).toLowerCase();$("#docGrid").innerHTML=docRows(rows.filter(r=>!q||r.join(" ").toLowerCase().includes(q)))};$("#docQ").addEventListener("input",draw);applyPending("#docQ",draw);draw()}

function guideText(v){return normalizeText(v)}
function guideRowTexts(row){return row.map(guideText)}
function guideNonEmpty(row){return row.map((v,i)=>({text:guideText(v),index:i})).filter(x=>x.text)}
function guideFirst(row){return guideNonEmpty(row)[0]?.text||""}
function uniqTexts(list){const seen=new Set();return list.filter(t=>t&&!seen.has(t)&&(seen.add(t),true))}
function collectGuideBlockText(rows,startRow,endRow,startCol,endCol){
 const out=[];
 for(let r=startRow;r<endRow;r++){
  const text=rows[r].slice(startCol,endCol).map(guideText).filter(Boolean).join("\\n");
  if(text)out.push(text);
 }
 return out.join("\\n\\n");
}
function renderGuide(c,p){
 let rows=p.rows.filter(r=>r.some(v=>guideText(v)));
 const cut=rows.findIndex(r=>r.some(v=>guideText(v).includes("조건 필터링 사용 방법")));
 if(cut>=0)rows=rows.slice(0,cut);
 const biomeIdx=rows.findIndex(r=>r.some(v=>guideText(v).includes("바이옴 카테고리")));
 const top=biomeIdx>=0?rows.slice(0,biomeIdx):rows;
 const biome=biomeIdx>=0?rows.slice(biomeIdx):[];
 
 const hero=guideFirst(top[0]||[]);
 const infoHeadIdx=top.findIndex(r=>r.some(v=>guideText(v).includes("스폰 시간에 대한 정보"))&&r.some(v=>guideText(v).includes("확률에 대한 설명")));
 const timeTitleIdx=top.findIndex(r=>r.some(v=>guideText(v).includes("미니맵 시간"))||r.some(v=>guideText(v).includes("인게임 시간")));
 const tableHeadIdx=top.findIndex((r,i)=>i>timeTitleIdx&&guideRowTexts(r).filter(t=>t==="시간대").length>=2&&guideRowTexts(r).filter(t=>t==="시간").length>=2);
 
 const infoCards=[];
 if(infoHeadIdx>=0&&timeTitleIdx>infoHeadIdx){
  const heads=guideNonEmpty(top[infoHeadIdx]);
  heads.forEach((h,i)=>{
   const end=i<heads.length-1?heads[i+1].index:13;
   const body=collectGuideBlockText(top,infoHeadIdx+1,timeTitleIdx,h.index,end);
   infoCards.push({title:h.text,body});
  });
 }
 
 let timeTables=[]; let timeNotes=[];
 if(timeTitleIdx>=0&&tableHeadIdx>timeTitleIdx){
  const headCells=guideNonEmpty(top[tableHeadIdx]).filter(x=>x.text==="시간대"||x.text==="시간");
  const pairs=[];
  for(let i=0;i+1<headCells.length;i+=2){pairs.push({label:headCells[i].index,time:headCells[i+1].index});}
  const titleCells=guideNonEmpty(top[timeTitleIdx]);
  timeTables=pairs.map((pair,i)=>{
   const nextStart=i<pairs.length-1?pairs[i+1].label:13;
   const title=top[timeTitleIdx].slice(pair.label,nextStart).map(guideText).filter(Boolean).join(" ")||titleCells[i]?.text||`시간표 ${i+1}`;
   return {title,rows:[]};
  });
  const noteBag=[];
  for(let r=tableHeadIdx;r<top.length;r++){
   const row=top[r];
   pairs.forEach((pair,i)=>{
    const label=guideText(row[pair.label]);
    const time=guideText(row[pair.time]);
    if(r===tableHeadIdx) return;
    if(label||time)timeTables[i].rows.push([label,time]);
   });
   row.forEach((v,ci)=>{
    const text=guideText(v);
    if(!text||r===tableHeadIdx) return;
    const inTable=pairs.some(pair=>ci===pair.label||ci===pair.time);
    const inTitle=r===timeTitleIdx;
    if(!inTable&&!inTitle) noteBag.push(text);
   });
  }
  timeNotes=uniqTexts(noteBag);
 }
 
 let biomeTitle="", biomeNotes=[], biomeCards=[];
 if(biome.length){
  biomeTitle=guideFirst(biome[0]||[]);
  const biomeHeadRel=biome.findIndex((r,i)=>i>0&&guideRowTexts(r).filter(t=>t.includes("지형")).length>=6);
  if(biomeHeadRel>=0){
   for(let i=1;i<biomeHeadRel;i++){
    const t=guideRowTexts(biome[i]).filter(Boolean).join("\\n");
    if(t)biomeNotes.push(t);
   }
   const headers=guideRowTexts(biome[biomeHeadRel]);
   biomeCards=headers.map((title,i)=>({title,items:[]}));
   for(let r=biomeHeadRel+1;r<biome.length;r++){
    for(let i=0;i<headers.length;i++){
      const text=guideText(biome[r][i]);
      if(text&&biomeCards[i])biomeCards[i].items.push(text);
    }
   }
   biomeCards=biomeCards.map(card=>({...card,items:uniqTexts(card.items)})).filter(card=>card.title);
  }
 }
 const palette=["#8fb06f","#73a867","#6fa06d","#4e8ee0","#8ab46b","#bbb07a","#6e9440","#99792c","#d7b56d","#c58c47","#d7e1f1","#4b9b49","#d99448","#d38da6"];
 const beginnerSpawnCards=[
  {title:"① 언제 나오나요?",body:"도감의 ‘시간’은 그 포켓몬이 자연 스폰될 수 있는 시간대입니다.\n\n예) ‘밤’ → 밤에만 등장 가능\n‘시간 제한 없음’ → 하루 종일 등장 가능\n\n정확한 시간 범위는 바로 아래 시간표에서 확인하면 됩니다."},
  {title:"② 희귀도 숫자는 뭔가요?",body:"희귀도는 포획 확률(%)이 아닙니다. 같은 장소·시간·조건에서 스폰 후보가 여러 마리일 때 어떤 포켓몬이 선택될지 계산하는 ‘가중치’입니다.\n\n보통 숫자가 클수록 상대적으로 더 자주 선택되지만, 주변의 다른 스폰 후보와 조건에 따라 실제 체감 확률은 달라집니다."},
  {title:"③ 스폰 조건은 어떻게 보나요?",body:"포켓몬은 ‘바이옴 + 위치 + 시간 + 추가 조건’이 맞아야 나옵니다. 위치에는 지상·공중·물·낚시·박치기 등이 있고, 일부 포켓몬은 날씨·구조물·레벨 조건도 있습니다.\n\n예) ‘지상 · 밤 · 비’라면 해당 바이옴의 땅 위에서, 밤이고 비가 오는 조건을 맞춰야 합니다."}
 ];
 const infoHtml=`<section class="guide-section"><div class="guide-section-title"><span>01</span><div><strong>스폰 기본 정보</strong><small>도감에서 아래 3가지만 순서대로 확인하세요</small></div></div><div class="guide-card-grid">${beginnerSpawnCards.map(card=>`<article class="guide-info-card"><h3>${esc(card.title)}</h3><div class="guide-info-body">${esc(card.body)}</div></article>`).join("")}</div></section>`;
 const timeHtml=timeTables.length?`<section class="guide-section"><div class="guide-section-title"><span>02</span><div><strong>시간표</strong><small>미니맵 시간과 인게임 시간을 한눈에 비교</small></div></div><div class="guide-time-layout">${timeTables.map(table=>`<article class="guide-time-card"><div class="guide-time-title">${esc(table.title)}</div><div class="guide-time-table"><div class="guide-time-head">시간대</div><div class="guide-time-head">시간</div>${table.rows.map(([a,b])=>`<div class="guide-time-label">${esc(a||"-")}</div><div class="guide-time-value">${esc(b||"-")}</div>`).join("")}</div></article>`).join("")}</div>${timeNotes.length?`<div class="guide-note-grid">${timeNotes.map(t=>`<div class="guide-note-card">${esc(t)}</div>`).join("")}</div>`:""}</section>`:"";
 const biomeHtml=biomeCards.length?`<section class="guide-section"><div class="guide-section-title"><span>03</span><div><strong>바이옴 카테고리</strong><small>카테고리별 포함 바이옴 정리</small></div></div><div class="guide-band">바이옴 목록</div>${biomeNotes.length?`<div class="guide-band-note">${biomeNotes.map(t=>esc(t)).join("<br><br>")}</div>`:""}<div class="guide-biome-grid">${biomeCards.map((card,i)=>`<article class="guide-biome-card"><div class="guide-biome-head" style="--tone:${palette[i%palette.length]}">${esc(card.title)}</div><div class="guide-biome-list">${card.items.map(item=>`<div class="guide-biome-item">${esc(item)}</div>`).join("")||`<div class="guide-biome-item empty">-</div>`}</div></article>`).join("")}</div></section>`:"";
 const beginnerHero="포켓몬을 찾을 때는 도감에서 ① 스폰 바이옴 → ② 시간 → ③ 스폰 조건 순서로 확인하면 됩니다. 세 조건을 맞춘 뒤 해당 장소에서 기다리면 자연 스폰을 노릴 수 있습니다.";
 $("#view").innerHTML=`${headHtml(c)}<div class="guide-modern"><section class="guide-section"><div class="guide-hero-box">${esc(beginnerHero)}<span class="guide-hero-source">기준 데이터: Pixelmon 9.4.0 게임 파일</span></div></section>${infoHtml}${timeHtml}${biomeHtml}</div>`;
}


function applyPending(selector,draw){if(!state.pendingQuery)return;const e=$(selector);if(e){e.value=state.pendingQuery;state.pendingQuery="";setTimeout(draw,0)}}

async function renderRoute(route){
 const c=ROUTES[route]||ROUTES.dex;state.route=route in ROUTES?route:"dex";state.quick="";
 $$("#mainNav a").forEach(a=>a.classList.toggle("active",a.dataset.route===state.route));
 $("#view").innerHTML=`${headHtml(c)}<div class="loading">필요한 데이터만 불러오는 중입니다.</div>`;setSync("최적화 로딩…");
 try{
  if(c.renderer==="latest"){await ensureAssets("pokemon");setSync("Pixelmon 9.4.0 데이터","ok");renderLatest(c);return}
  if(c.renderer==="recipes"){await Promise.all([ensureRecipeData(),ensureAssets("recipes")]);const total=window.GONGKETMON_RECIPES?.count||0;setSync(`${total.toLocaleString()}개 조합 데이터`,"ok");renderRecipes(c);return}
  if(c.renderer==="dex")await ensureAssets("pokemon");
  else if(c.renderer==="forms")await ensureAssets("forms");
  else if(c.renderer==="mining")await ensureAssets("items");
  else if(c.renderer==="items")await Promise.all([ensureAssets("items"),ensureItemMap()]);
  const p=await loadStaticData(c);setSync("내장 데이터","ok");
  if(c.renderer==="dex")renderDex(c,p);else if(c.renderer==="forms")renderForms(c,p);else if(c.renderer==="mining")renderMining(c,p);else if(c.renderer==="items")renderItems(c,p);else if(c.renderer==="guide")renderGuide(c,p);else renderDocument(c,p)
 }catch(e){console.error(e);renderError(c,e)}
}
const getRoute=()=>location.hash.replace(/^#/,"")||"dex";

function routeLabel(r){return({latest:"9.4.0 신규",dex:"도감",mega:"메가진화",gmax:"거다이맥스",mining:"포켓볼·광질",items:"아이템",recipes:"조합법",guide:"도감 안내"})[r]||r}
async function buildGlobalIndex(){
 if(state.globalIndex||state.globalBuilding)return state.globalIndex||[];state.globalBuilding=true;
 const entries=[];
 try{
  await Promise.all([ensureSiteData(),ensureRecipeData(),ensureItemMap(),ensureAssets("pokemon","forms","items","recipes")]);
  LATEST_940_FORMS.forEach(x=>entries.push({route:"latest",title:x.ko,sub:[x.en,x.type,"Pixelmon 9.4.0 신규"].join(" · "),query:x.ko.split(" · ")[0],img:latestImageCandidates(x),text:x.ko+" "+x.en+" "+x.type+" 9.4.0"}));
  for(const [route,c] of Object.entries(ROUTES)){
   if(["latest","changes","guide"].includes(route))continue;
   if(route==="recipes"){
    (window.GONGKETMON_RECIPES?.recipes||[]).forEach(x=>entries.push({route,title:x.output.name,sub:[x.method,x.group,x.source==="minecraft"?"마인크래프트":"픽셀몬"].join(" · "),query:x.output.name,img:x.output.icon?[x.output.icon]:[],text:x.search}));
    continue;
   }
   const p=await loadStaticData(c);
   if(route==="dex")mapDexRows(p.rows).forEach(x=>{const n=splitPokemonName(x.name);entries.push({route,title:n.ko,sub:[n.en,x.type,x.biome,x.drop].filter(Boolean).join(" · "),query:n.ko,img:dexExactImageCandidates(x),text:Object.values(x).join(" ")})});
   else if(["mega","gmax"].includes(route)){let no="";p.rows.filter(r=>rowValue(r,2)).forEach(r=>{if(rowValue(r,0))no=rowValue(r,0);const name=rowValue(r,2),n=splitPokemonName(name);entries.push({route,title:n.ko,sub:[n.en,rowValue(r,3),rowValue(r,5)].filter(Boolean).join(" · "),query:n.ko,img:formImageCandidates(name,no,route,rowValue(r,3)),text:r.join(" ")})})}
   else if(route==="mining"){extractBalls(p.rows).forEach(x=>entries.push({route,title:x.name,sub:[x.rate,x.desc].filter(Boolean).join(" · "),query:x.name,img:itemImageCandidates(x.name),text:Object.values(x).join(" ")}))}
   else if(route==="items"){const imageMap=window.GONGKETMON_ITEM_IMAGE_MAP||[];p.rows.map((r,sourceIndex)=>({r,sourceIndex})).filter(x=>rowValue(x.r,0)).forEach(({r,sourceIndex})=>{const name=rowValue(r,0);const exactPath=imageMap[sourceIndex]?.path||"";entries.push({route,title:name.split("\n")[0],sub:[rowValue(r,4),rowValue(r,7)].filter(Boolean).join(" · "),query:name.split("\n")[0],img:itemImageCandidates(name,exactPath),text:r.join(" ")})})}
  }
  state.globalIndex=entries;return entries
 }finally{state.globalBuilding=false}
}
let globalTimer;
async function runGlobalSearch(){
 const input=$("#globalSearchInput"),box=$("#globalSearchResults"),q=normalizeText(input.value).toLowerCase();
 if(!q){box.hidden=true;box.innerHTML="";return}
 box.hidden=false;box.innerHTML=`<div class="loading" style="padding:22px">전체 데이터 검색 중…</div>`;
 const idx=await buildGlobalIndex();const scored=idx.filter(x=>(x.title+" "+x.sub+" "+x.text).toLowerCase().includes(q)).slice(0,28);
 box.innerHTML=scored.length?scored.map((x,i)=>`<div class="global-result" data-i="${i}">${imgTag(x.img,x.title,"pixel-item")}<div><strong>${esc(x.title)}</strong><small>${esc(x.sub||"")}</small></div><span class="route-tag">${esc(routeLabel(x.route))}</span></div>`).join(""):`<div class="global-empty">검색 결과가 없습니다.</div>`;
 $$(".global-result",box).forEach((e,i)=>e.addEventListener("click",()=>{const x=scored[i];state.pendingQuery=x.query;box.hidden=true;input.value="";if(getRoute()===x.route)renderRoute(x.route);else location.hash="#"+x.route}))
}
function setupGlobalSearch(){const input=$("#globalSearchInput"),box=$("#globalSearchResults");input.addEventListener("input",()=>{clearTimeout(globalTimer);globalTimer=setTimeout(runGlobalSearch,180)});document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();input.focus();input.select()}if(e.key==="Escape"){box.hidden=true;if(document.activeElement===input)input.blur()}});document.addEventListener("click",e=>{if(!e.target.closest(".global-search"))box.hidden=true})}

window.addEventListener("hashchange",()=>{closePokemonDetail();renderRoute(getRoute())});
window.addEventListener("DOMContentLoaded",()=>{
 setupGlobalSearch();
 setHeroCounts();
 updateHeroCounts();
 $("#mainNav")?.addEventListener("click",e=>{if(e.target.closest("a"))closePokemonDetail()});
 $(".brand")?.addEventListener("click",()=>closePokemonDetail());
 $("#detailBackdrop")?.addEventListener("click",()=>closePokemonDetail());
 renderRoute(getRoute());
});
$("#detailDialog")?.addEventListener("close",()=>{const b=$("#detailBackdrop");if(b)b.hidden=true;document.body.classList.remove("detail-open")});
