const vm=require('node:vm'),fs=require('fs'),assert=require('node:assert/strict');
let files={},logs=[],visits=[],taken=[],choice=false,pos,turns=0,charge=false;
const names=['Hot','Cold','Stench','Sleaze','Spooky','Cold','Hot'];
const rooms=names.map((n,i)=>[666*1333+666+i,[2,3,4,6,5,3,2][i],0,7,'Pile of '+n+' Gems',i===6?1:0,'']);
const output=[];
const palette={Hot:"red",Cold:"blue",Stench:"green",Sleaze:"purple",Spooky:"gray"};
function checkPileColors(prefix) {
  for (const [name,color] of Object.entries(palette)) {
    assert(output.some(([line,c])=>line.startsWith(prefix) && line.includes("Pile of "+name+" Gems") && c===color),prefix+name);
  }
}
const obj={fileToBuffer:p=>files[p]||'',bufferToFile:(s,p)=>{files[p]=s;return true},appendBufferToFile:()=>true,handlingChoice:()=>choice,currentRound:()=>0,myTurncount:()=>turns,myAdventures:()=>100-turns,print:(s,c)=>{logs.push(s);output.push([s,c]);},printHtml:s=>logs.push(s),getProperty:()=>'',abort:s=>{throw Error(s)},visitUrl:u=>{
if(u.includes('action=updates'))return JSON.stringify({rooms,spent:[rooms[5][0]],towersused:[],towers:{1:[0,0]},seq:1,protos:{},more:false});
if(u.includes('action=leave')){choice=false;return ''}
if(!u.includes('action=poi'))throw Error(u);
pos=Number(u.split('pos=')[1].split(',')[0]);visits.push(pos);choice=true;if(charge)turns++;
return pos===3?'Already passed':'(requires <b>'+[5,20,12,0,12][pos]+'</b>&nbsp;'+names[pos]+' resistance)';
},runChoice:n=>{assert.equal(n,1);taken.push(pos);turns++}};
function run(s){output.length=0;visits=[];taken=[];const exports={};let ctx={module:{exports},exports,require:()=>new Proxy(obj,{get:(o,k)=>o[k]??new Proxy(function(){return ''},{get:()=>()=>({})})})};vm.runInNewContext(fs.readFileSync('built/scripts/crimbohell.js','utf8'),ctx);ctx.module.exports.main(s)}
function preview(s,g,t){
 logs=[]; const before=turns;run(s);assert.equal(turns,before);assert.deepEqual(visits,[]);assert.deepEqual(taken,[]);
 assert(logs.includes('Estimated total: '+g+' gems, '+t+(t===1?' turn':' turns')+'. No turns spent.'),logs.join('\n'))
}
obj.numericModifier=()=>30;
let downloads = 0;
const visit = obj.visitUrl;
obj.visitUrl = url => {
  if (!url.startsWith("https://")) return visit(url);
  downloads++;
  return JSON.stringify({ piles: [{ x: 1, y: 0, resist: 10 }] });
};
preview('',0,0);
preview('fetch nofetch',0,0);
assert.equal(downloads, 0);
preview('fetch',20,1);
assert.equal(downloads, 1);
preview('',0,0);
assert.throws(()=>run('autores'), /only with visit/);
run('scan');assert.deepEqual(visits,[4,3,2,1,0]);assert.deepEqual(taken,[]);assert.equal(turns,0);
checkPileColors("");
run('scan');assert.deepEqual(visits,[3]);
run('visit');
checkPileColors("Visiting");
assert.equal(output.filter(([line])=>line.startsWith("Visiting")).length,5);
assert.deepEqual(visits,[1,4,2,0,3]);
turns=0;
preview('',98,4);preview('element=cold',40,1);
preview('turns=2',64,2);preview('turns=-99',40,1);preview('turns=0',0,0);preview('minres=12',88,3);preview('element=Hot',10,1);
preview('element=CoLd,hOt',50,2);
run('scan element=hot,cold');assert.deepEqual(visits,[]);
obj.numericModifier=n=>n==='Cold Resistance'?19:12;
preview('',58,3);preview('turns=1',24,1);
preview('list',98,4);
checkPileColors("");
for (const [name,color] of Object.entries(palette)) {
  assert(output.some(([line,c])=>line.startsWith(name+" (res ") && c===color));
}
assert(logs.some(m=>m.includes("requires 20")));
preview('list maxres',98,4);
preview('list currentres',58,3);
assert(!logs.some(m=>m.includes("requires 20") || m.includes("Unestimated")));
preview('list turns=1',40,1);
assert(logs.some(m=>m.includes("Beyond budget")));
for (const arg of ['farm=abc','zone=abc','targetpoi="Hot Gems"','element=cold,wrong','element=cold,','element=physical','maxres','list currentres']) {
  assert.throws(()=>run('visit '+arg));
  assert.deepEqual(visits,[]);
}
run('visit list');
assert.equal(output.filter(([line])=>line.startsWith("Visiting")).length,4);
assert(output.some(([line,c])=>line.startsWith("Skipping") && c==="blue"));
assert.deepEqual(visits,[4,2,0,3]);assert.deepEqual(taken,visits);
assert(logs.some(m=>m.includes("Unreachable: 1 |")));
run('visit minres=12');assert.deepEqual(taken,[4,2]);
run('visit turns=2');assert.deepEqual(taken,[4,2]);
run('visit element=hot minres=10');assert.deepEqual(visits,[]);
run('visit element=hot,Sleaze');assert.deepEqual(visits,[0,3]);
obj.numericModifier=()=>taken.length ? 5 : 20;
run('visit minres=0');assert.deepEqual(visits,[1,0]);
obj.numericModifier=()=>0;
run('visit minres=0');assert.deepEqual(visits,[]);
run('visit');assert.deepEqual(visits,[3]);
const commands = [];
// Libram uses KoLmafia's array overload for plural template tags.
obj.Slot = class Slot { static get(value) { return value; } };
obj.Effect = class Effect {
  static get(value) { return Array.isArray(value) ? value.map(() => new this()) : new this(); }
};
obj.haveEffect = () => 0;
obj.maximize = () => { throw new Error("maximizer interrupted"); };
obj.cliExecute = cmd => { commands.push(cmd); return true; };
obj.numericModifier = () => 30;
run("visit autores minres=12 turns=1 noburn");
assert.deepEqual(taken, [1]);
assert.deepEqual(commands, ["checkpoint", "outfit checkpoint"]);
commands.length = 0;
obj.numericModifier = () => 0;
assert.throws(() => run("visit autores minres=12 turns=1 noburn"), /maximizer interrupted/);
assert.deepEqual(taken, []);
assert.deepEqual(commands, ["checkpoint", "outfit checkpoint"]);
// Exercise the actual maximizer expressions for all five elements.
const pairs = {
  hot: ["Bile-Drowned Soul", "Lard-Bound Soul"],
  cold: ["Flame-Broiled Soul", "Oblivion-Haunted Soul"],
  spooky: ["Bile-Drowned Soul", "Flame-Broiled Soul"],
  stench: ["Flash-Frozen Soul", "Lard-Bound Soul"],
  sleaze: ["Flash-Frozen Soul", "Oblivion-Haunted Soul"],
};
const owned = new Set(Object.values(pairs).flat());
obj.Stat = obj.Item = obj.Familiar = class {
  static get(value) { return value; }
  static all() { return []; }
};
obj.haveEffect = () => 1;
obj.haveFamiliar = fam => owned.has(fam);
const priorCache = files["crimbo26_resistance.json"];
files["crimbo26_resistance.json"] = JSON.stringify({
  ...JSON.parse(files["crimbo26_resistance.json"]), "3,0 Pile of Sleaze Gems": 8,
});
function checkSwitches(element) {
  const expressions = [];
  obj.numericModifier = () => expressions.length >= 2 ? 30 : 0;
  obj.maximize = expr => { expressions.push(expr); return true; };
  run("visit autores noburn turns=1 element=" + element);
  assert.equal(taken.length, 1);
  assert.equal(expressions.length, 2);
  for (const [index, objective] of ["all res", element + " Resistance"].entries()) {
    const souls = index ? pairs[element].filter(name => owned.has(name)) : [...owned];
    const parts = expressions[index].split(", ");
    assert.deepEqual([...parts.slice(0, 6), ...parts.slice(6, -1).sort(), parts.at(-1)], [
      objective, "+switch left-hand man", "+switch Exotic Parrot", "+switch Cooler Yeti",
      "+switch Mu", "+switch Gross Prophet", ...souls.sort().map(name => "+switch " + name), "-tie",
    ]);
  }
}
for (const element of Object.keys(pairs)) checkSwitches(element);
owned.delete("Bile-Drowned Soul");
checkSwitches("hot");
owned.clear();
checkSwitches("cold");
files["crimbo26_resistance.json"] = priorCache;
charge=true;assert.throws(()=>run('scan'),/count changed/);
