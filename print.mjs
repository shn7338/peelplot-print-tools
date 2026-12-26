#!/usr/bin/env node
// Read-only and offline. No network calls, uploads, downloads or purchases.
import fs from 'node:fs';
import {pathToFileURL} from 'node:url';
import './lib/core.js';
import './lib/sheet-link.js';

const catalog=JSON.parse(fs.readFileSync(new URL('./tools.json',import.meta.url),'utf8'));
const guide=[
  'node print.mjs list',
  'node print.mjs show tokens',
  'node print.mjs example a4-round',
  'node print.mjs layout --paper a4 --shape circle --width 50 --gap 2 --margin 6 --qty 100',
  'node print.mjs layout --paper letter --shape rect --unit in --width 2 --height 1 --gap 0.125 --margin 0.25',
  'One unit applies to all dimensions. Default unit mm, layout best, lines 1.',
  'Paper choices are a4, a5, letter, legal. Use grid or best. Set lines to 0 or 1.',
  'Optional qty counts copies in the local result only. Nothing opens unless you follow the link.'
].join('\n');

function flags(values){
  const allow=['paper','shape','width','height','gap','margin','unit','lines','layout','qty'];
  const settings=Object.create(null);
  for(let i=0;i<values.length;i+=2){
    const k=values[i].slice(2),v=values[i+1];
    if(!values[i].startsWith('--')||!allow.includes(k)||v===undefined||!v||v.startsWith('--'))throw Error('Use --option value pairs from --help.');
    if(Object.hasOwn(settings,k))throw Error('Each option can appear only once.');
    settings[k]=v;
  }
  return settings;
}
export function run(args){
  const [action,...values]=args;
  if(!action||action==='--help'||action==='help')return guide;
  if(action==='list'&&values.length===0)return catalog.tools.map(({id,name,url,task})=>({id,name,url,task}));
  if(action==='show'&&values.length===1){
    const tool=catalog.tools.find(t=>t.id===values[0]);
    if(!tool)throw Error('Unknown tool. See node print.mjs list.');
    return {...tool,downloads:catalog.downloads.filter(x=>x.parent===tool.id)};
  }
  if(action==='example'&&values.length===1){
    const sample=catalog.examples.find(x=>x.id===values[0]);
    if(!sample)throw Error('Choose a4-round, a5-round or letter-labels.');
    return globalThis.PeelSheetLink.build(sample.input);
  }
  if(action!=='layout')throw Error('Unknown command or extra argument. See --help.');
  const {qty,...settings}=flags(values);
  const result=globalThis.PeelSheetLink.build(settings);
  if(qty!==undefined){
    if(!/^(?:[1-9][0-9]{0,5}|1000000)$/.test(qty))throw Error('Use a whole quantity between 1 and 1000000.');
    const sheets=Math.ceil(Number(qty)/result.perSheet);
    result.order={quantity:Number(qty),sheets,spares:sheets*result.perSheet-Number(qty)};
  }
  return result;
}
if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{
    const value=run(process.argv.slice(2));
    console.log(typeof value==='string'?value:JSON.stringify(value,null,2));
  }catch(err){
    console.error(JSON.stringify({error:err.message}));
    process.exitCode=1;
  }
}
