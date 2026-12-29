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
run("diamonds stack visit noburn turns=2");
assert.deepEqual(visits,["-20,0","4,0"]);assert.equal(count,2);
assert(files[file].includes("other drop"));
run("diamonds stats");assert.equal(calls,0);assert(messages.some(m=>m.includes("6.00 per turn")));
dual=false;variant="pair";run("diamonds stack visit noburn turns=1");
variant="normal";ownHand=false;
run("diamonds visit noburn");assert.deepEqual(visits,["-20,0","4,0","2,0"]);
assert.throws(()=>run('targetpoi="A Giant Vein of Gems" visit'),/Unknown argument/);
ownHand=true;dual=true;
const command="diamonds stack visit noburn";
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
assert(messages.some(m=>m.includes("Unavailable: 10") && m.includes("Remaining (untried): 5")));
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
run("diamonds visit noburn turns=1");
assert.deepEqual(visits,["-20,0"]);
inv[base]=1;
variant="triple";
const sample=files[file].split("\n")[1];
files[file]+= (sample+"\n").repeat(28);
run("diamonds stack visit noburn turns=1");assert.deepEqual(visits,["-20,0"]);
assert(messages.some(m=>m.includes("Veins mined: 1") && m.includes("Remaining (untried): 2")));
assert(messages.some(m=>m.includes("Hell diamonds gained: 6. Turns spent: 1.")));
assert(!messages.some(m=>/demon/i.test(m)));
assert.throws(()=>run("diamonds demonbuy=true"),/Unknown argument/);
console.log("Vein checks passed");

const requirements={};
for (const [x,element,level] of [[2,2,3],[4,2,3],[5,3,5],[6,2,9],[7,2,4],[30,2,10]]) {
  const name=element===2?"Pile of Hot Gems":"Pile of Cold Gems";
  rooms.push([id(x),element,0,7,name,0,""]);
  requirements[x+",0 "+name]=level;
}
files["crimbo26_resistance.json"]=JSON.stringify(requirements);
mafia.numericModifier=()=>5;
variant="normal";
const originalVisit=mafia.visitUrl;
mafia.visitUrl=u=>{
  const page=originalVisit(u);
  if(u.endsWith("pos=7,0")) {choice=false;return "";}
  return page;
};
mafia.runChoice=n=>{
  assert.equal(n,1);
  const cold=visits.at(-1)==="5,0";
  const gem=cold?"Hell sapphire":"Hell ruby";
  inv[gem]=(inv[gem]||0)+(cold?11:7);
  count++;choice=false;return "result";
};
run("visit noburn turns=2");
assert.deepEqual(visits,["5,0","7,0","7,0","4,0"]);
assert(messages.some(m=>m.includes("Piles collected: 2 | Unreachable: 1 | Unavailable or unconfirmed: 1 | Remaining (untried): 1")));
for(const line of ["Hell ruby: 7","Hell sapphire: 11","Total gems: 18. Turns spent: 2."]) assert(messages.includes(line));
run("visit noburn turns=0 element=hot minres=4");
assert.deepEqual(visits,[]);
assert(messages.some(m=>m.includes("Remaining (untried): 2")));
run("scan element=cold");
assert(messages.some(m=>m.includes("1 cached")));
assert.deepEqual(visits,[]);
run("list element=hot minres=3 turns=1");
assert.deepEqual(visits,[]);
assert(messages.some(m=>m.includes("Planned #1 (6,0)")));
console.log("Pile checks passed");
