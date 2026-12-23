// Run with node test/veins.cjs [path to a built crimbohell.js].
const vm = require("node:vm");
const fs = require("node:fs");
const assert = require("node:assert/strict");
const script = new vm.Script(fs.readFileSync(process.argv[2] || "built/scripts/crimbohell.js", "utf8"));
const base = "7-Foot Dwarven mattock", war = "dwarvish war mattock";
const hand = "Disembodied Hand", file = "crimbo26_vein_results.tsv";
const id = x => 666 * 1333 + 666 + x;
const vein = (x, element = 1) => [id(x), element, 0, 3, "A Gem Vein", 0, ""];
const rooms = [vein(-20), vein(4), vein(2), vein(30), ...[2,3,4,5,6].map(e => vein(e+50,e)),
  [id(70),1,0,13,"A Giant Vein of Gems",0,""],[id(71),1,0,5,"A Sober Demon",0,""],
  [id(72),2,0,5,"A Sober Demon",0,""], [id(73),1,0,3,"A Gem Vein",9,""]];
let count = 0, visits = [], messages = [], choice = false, fam = "Mosquito", variant = "normal";
let dual = true, ownHand = true, calls = 0, files = {};
const inv = {[base]:1, [war]:3}, initial = {weapon:"sword", "off-hand":"shield", hat:"hat", pants:"pants"};
const slots = {...initial}, held = {Mosquito:"collar", [hand]:"dagger"};
const get = k => k;
const mafia = {
  Item: {get}, Slot: {get}, Skill: {get}, Familiar: {get},
  haveSkill:()=>dual, haveFamiliar:()=>ownHand, canEquip:()=>true,
  weaponHands:i=>i===war?1:2, myFamiliar:()=>fam, familiarEquippedEquipment:f=>held[f],
  useFamiliar:f=>{fam=f;return true;},
  equippedItem:s=>s==="familiar"?held[fam]:slots[s],
  equip:(s,i)=>{
    const bag=s==="familiar"?held:slots, k=s==="familiar"?fam:s, old=bag[k];
    if(i!=="none"){assert(inv[i]>0, "Unavailable item "+i);inv[i]--;}
    if(old!=="none")inv[old]=(inv[old]||0)+1;
    bag[k]=i;
    return true;
  },
  itemAmount:i=>inv[i]||0, getProperty:()=>"", myTurncount:()=>count, myAdventures:()=>500-count,
  fileToBuffer:f=>files[f]||"", bufferToFile:()=>true,
  appendBufferToFile:(s,f)=>{if(f===file)files[f]=(files[f]||"")+s;return true;},
  extractItems:()=>({"other drop":1}), print:s=>messages.push(s), printHtml:s=>messages.push(s),
  abort:s=>{throw Error(s);}, handlingChoice:()=>choice,currentRound:()=>0,
  availableChoiceOptions:()=>variant==="emptyOptions" && visits.length<=2 ? {} : ({1:"Leave",2:variant==="pickaxe"?"Use a pickaxe":"Mine the Vein (1 Adventure)"}),
  visitUrl:u=>{
    calls++;
    if(u.includes("action=updates")) {
      assert(u.includes("&mine=1"));
      if(variant==="paged" && u.endsWith("since=1&mine=1")) return JSON.stringify({rooms:[],seq:2,towersused:[],more:false});
      return JSON.stringify({rooms,spent:variant==="paged" ? [id(30),id(-20)] : [id(30)],towersused:[],towers:{9:[0,0]},seq:1,protos:{},more:variant==="paged"});
    }
    if(u.includes("action=leave")){choice=false;return "";}
    assert(u.includes("action=poi"));
    visits.push(u.split("pos=")[1]);
    if (variant==="spentOnOpen") { count++; return ""; }
    if (variant==="missing" || (variant==="transient" && visits.length===1)) return "";
    choice=true;
    return variant==="wrongPage"?"Hell ruby":"A Gem Vein";
  },
  runChoice:n=>{
    assert.equal(n,2);
    if(variant==="fallback") assert.equal(slots.weapon,war);
    if(variant==="throw")throw Error("simulated failure");
    if(variant==="triple"){assert.equal(fam,hand);assert.deepEqual([slots.weapon,slots["off-hand"],held[hand]],[war,war,war]);}
    if(variant==="pair"){assert.equal(slots.weapon,base);assert.equal(held[hand],war);}
    const drop=variant==="wrongDrop"?"Hell ruby":"Hell diamond";
    inv[drop]=(inv[drop]||0)+6;
    count++; choice=false;return "result";
  },
};
function run(command){
  visits=[];messages=[];calls=0;
  const exports={},ctx={exports,module:{exports},require:()=>new Proxy(mafia,{get:(o,k)=>o[k]??new Proxy(function(){return "";},{get:()=>()=>({})})})};
  script.runInNewContext(ctx);
  try {ctx.module.exports.main(command);}
  finally {
    assert.deepEqual(slots,initial);
    assert.equal(fam,"Mosquito");
    assert.deepEqual(held,{Mosquito:"collar",[hand]:"dagger"});
  }
}
run("diamonds stack list turns=1");
assert.equal(count,0);assert.deepEqual(visits,[]);assert(!files[file]);
variant="triple";
run("diamonds stack visit noburn demonprice=0 turns=2");
assert.deepEqual(visits,["-20,0","4,0"]);assert.equal(count,2);
assert(files[file].includes("other drop"));
run("diamonds stats");assert.equal(calls,0);assert(messages.some(m=>m.includes("6.00 per turn")));
dual=false;variant="pair";run("diamonds stack visit noburn demonprice=0 turns=1");
variant="normal";ownHand=false;
run("diamonds visit noburn demonprice=0");assert.deepEqual(visits,["-20,0","4,0","2,0"]);
assert.throws(()=>run('targetpoi="A Giant Vein of Gems" visit'),/Unknown argument/);
ownHand=true;dual=true;
const command="diamonds stack visit noburn demonprice=0";
let before=count;
variant="paged";
run(command+" turns=1");
assert.deepEqual(visits,["4,0"]);
before=count;
variant="transient";
run(command+" turns=1");
assert.deepEqual(visits,["-20,0","-20,0"]);
assert.equal(count,before+1);
variant="emptyOptions";
run(command+" turns=1");
assert.deepEqual(visits,["-20,0","-20,0","4,0"]);
assert.equal(count,before+2);
assert(messages.some(m=>m.includes("Skipping") && m.includes("-20,0")));
variant="missing";
const extra=Array.from({length:12},(_,i)=>vein(-100-i));
rooms.push(...extra);
run(command);
rooms.splice(-extra.length);
assert.equal(visits.length,20);
assert.equal(count,before+2);
variant="spentOnOpen";
assert.throws(()=>run(command),/Unexpected.*cost/);
assert.equal(visits.length,1);
const prior=count;
for(variant of ["pickaxe","wrongPage"]){run(command);assert.equal(count,prior);assert.equal(visits.length,1);}
variant="throw";assert.throws(()=>run(command),/simulated failure/);
variant="wrongDrop";assert.throws(()=>run(command),/elemental/);assert.equal(visits.length,1);
assert(files[file].includes("elemental"));
// Default fallback should never require stacking or a familiar switch.
inv[base]=0;
variant="fallback";
run("diamonds visit demonprice=0 noburn turns=1");
assert.deepEqual(visits,["-20,0"]);
inv[base]=1;
variant="triple";
const sample=files[file].split("\n")[1];
files[file]+= (sample+"\n").repeat(28);
run("diamonds stack visit noburn turns=1");assert.deepEqual(visits,["-20,0"]);
assert(messages.some(m=>m.includes("Skipping Sober Demons")));
console.log("Vein checks passed");

const requests="crimbo26_demon_drinks.json";
const prices={101:60,102:20,103:300};
const alcohol=Object.fromEntries(Object.keys(prices).map(id=>[id,{inebriety:1,toString:()=>id}]));
let purchases=[], downloads=0, live="102", at="";
const originalVisit=mafia.visitUrl, originalRun=mafia.runChoice;
rooms.push(...[81,82,83].map(x=>[id(x),1,0,5,"A Sober Demon",0,""]));
mafia.descToItem=id=>alcohol[id];
mafia.mallPrice=item=>prices[item];
mafia.bufferToFile=(s,p)=>{files[p]=s;return true;};
mafia.buy=(item,n,cap)=>{
  assert.equal(choice,true);
  assert.equal(n,1);
  assert(prices[item]<=cap);
  purchases.push(String(item));
  inv[item]=(inv[item]||0)+1;
  return 1;
};
mafia.availableChoiceOptions=()=>({1:"Give a drink"});
mafia.visitUrl=u=>{
  if(u.startsWith("https://")){
    assert.equal(u,"https://crimbo26.lib.co.nz/sober.json");
    downloads++;
    return JSON.stringify({demons:[71,81,82,83,72].map((x,i)=>({x,y:0,descid:[101,102,103,102,102][i]}))});
  }
  if(!u.includes("action=poi"))return originalVisit(u);
  at=u.split("pos=")[1];visits.push(at);
  choice=true;
  return "descitem("+live+")";
};
mafia.runChoice=n=>{
  assert.equal(n,1);
  assert(inv[live]>0);
  inv[live]--;count++;choice=false;return "5 diamonds";
};
const route="diamonds noburn fetch turns=2";
run(route+" nofetch");
assert.equal(downloads,0);
inv[102]=1;
run(route+" list");
assert(messages.some(m=>m.includes("Known trades within budget: 1")));
assert.deepEqual(visits,[]);
run(route+" list demonbuy=true");
assert(messages.some(m=>m.includes("~40 Meat of booze, ~20 Meat to buy")));
assert.deepEqual(purchases,[]);
assert(!files[requests]);
run(route+" visit demonbuy=true");
assert.deepEqual(visits,["83,0","81,0"]);
assert.deepEqual(purchases,["102"]);
assert.deepEqual(JSON.parse(files[requests]),{"83,0":"102","81,0":"102"});
const previousDownloads=downloads;
run("diamonds list turns=1 demonbuy=true");
assert.equal(downloads,previousDownloads);
assert(messages.some(m=>m.includes("~20 Meat to buy")));
rooms.splice(0,4);
live="103";
run("diamonds visit fetch noburn turns=1 demonbuy=true");
assert.equal(JSON.parse(files[requests])["83,0"],"103");
assert.deepEqual(purchases,["102"]);
console.log("Drink checks passed");
