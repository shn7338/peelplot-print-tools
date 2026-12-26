import fs from 'node:fs';
import {extname} from 'node:path';
import {pathToFileURL} from 'node:url';
import './lib/batch.js';
import './lib/batch-pdf.js';

const usage=[
  'node batch.mjs [a4|letter|narrow|cut] INPUT.csv OUTPUT.pdf [--proof] [--first 1] [--x 0] [--y 0]',
  'CSV or TSV with headings SKU,Qty,Name. Use only ASCII captions here or use the web editor.',
  'A4 21-up, US Letter 30-up (2.625 or 2.5935 in), or uncut A4 24-up. Shifts in mm.',
  'Existing files are never replaced. No product data is transmitted.'
].join('\n');
export function make(args){
  if(!args.length||args.length===1&&args[0]==='--help')return usage;
  const [stock,source,output,...rest]=args;
  if(!Object.hasOwn(BatchLabels.stock,stock)||!source||!output)throw Error(usage);
  if(!['.csv','.tsv','.txt'].includes(extname(source).toLowerCase())||extname(output).toLowerCase()!=='.pdf')
    throw Error('Use a UTF-8 .csv, .tsv or .txt input and a new .pdf output path.');
  const opts={stock};
  let proof=false;
  for(let i=0;i<rest.length;i++){
    if(rest[i]==='--proof'&&!proof){proof=true;continue}
    if(!['--x','--y','--first'].includes(rest[i]))throw Error(usage);
    const name=rest[i].slice(2),raw=rest[++i];
    if(Object.hasOwn(opts,name)||!raw||!/^-?(?:\d+|\d*\.\d+)$/.test(raw))throw Error(usage);
    opts[name]=Number(raw);
  }
  const stats=fs.statSync(source);
  if(!stats.isFile()||stats.size>98304)throw Error('Use a regular file up to 96 KiB.');
  const input=new TextDecoder('utf-8',{fatal:true}).decode(fs.readFileSync(source));
  const plan=BatchLabels.plan(input,opts);
  const bytes=batchPDF(plan,proof);
  fs.writeFileSync(output,bytes,{flag:'wx',mode:0o600});
  return {stock,proof,sheets:proof?1:plan.pages.length,labels:proof?0:plan.count,
    slotsPerSheet:plan.slots,unused:proof?null:plan.unused};
}

if(process.argv[1]&&pathToFileURL(process.argv[1]).href===import.meta.url){
  try{
    const value=make(process.argv.slice(2));
    console.log(typeof value==='string'?value:JSON.stringify(value));
  } catch(e){
    const error=e.code==='EEXIST'?'The output exists. Choose a new PDF path.':
      e.code?'Check file access and UTF-8 encoding.':e.message;
    console.error(JSON.stringify({error}));process.exitCode=1;
  }
}
