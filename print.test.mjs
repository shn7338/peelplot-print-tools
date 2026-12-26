import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {run} from './print.mjs';
const catalog=JSON.parse(fs.readFileSync(new URL('./tools.json',import.meta.url),'utf8'));
const example='layout --paper a4 --shape circle --width 50 --gap 2 --margin 6'.split(' ');
test('each documented preset and URL is reproducible from flags',()=>{
  for(const e of catalog.examples){
    const args=Object.entries(e.input).flatMap(([k,v])=>['--'+k,String(v)]);
    const got=run(['layout',...args]);
    assert.equal(got.url,e.url);
    assert.equal(got.perSheet,e.best);
    assert.equal(got.grid,e.grid);
    assert.deepEqual(run(['example',e.id]),got);
    assert.deepEqual(globalThis.PeelSheetLink.read(new URL(got.url).hash),got);
  }
});
test('quantities stay out of links and partial sheets round up',()=>{
  const best=run([...example,'--qty','101']),grid=run([...example,'--qty','101','--layout','grid']);
  assert.deepEqual(best.order,{quantity:101,sheets:6,spares:19});
  assert.deepEqual(grid.order,{quantity:101,sheets:7,spares:4});
  assert.equal(best.url,run(example).url);
  assert.equal(new URL(best.url).search,'');
});
test('the human and machine directories link to the same free tools',()=>{
  const listing=run(['list']);
  const text=fs.readFileSync(new URL('./llms.txt',import.meta.url),'utf8');
  assert.equal(listing.length,10);
  for(const x of listing){
    const details=run(['show',x.id]);
    assert.equal(details.priceUSD,0);
    assert.equal(new URL(x.url).origin,'https://peelplot.pages.dev');
    assert(text.includes(x.url));
  }
  assert.equal(run(['show','night']).downloads.length,2);
});
test('the sample matches both published PDFs and keeps leading zeroes',async()=>{
  await import('./lib/batch.js');
  await import('./lib/batch-pdf.js');
  const source=name=>fs.readFileSync(new URL('./examples/'+name,import.meta.url));
  const job=BatchLabels.plan(source('inventory.csv').toString('utf8'));
  assert.equal(job.count,21);
  assert.equal(job.items[2].sku,'000032');
  assert.deepEqual(Buffer.from(batchPDF(job)),source('inventory.pdf'));
  assert.deepEqual(Buffer.from(batchPDF(job,true)),source('alignment.pdf'));
  assert.equal(run(['show','labels']).url,'https://peelplot.pages.dev/barcode-label-maker');
});
test('the CLI refuses overwrites, unexpected files and unknown options',async()=>{
  const {make}=await import('./batch.mjs');
  const input=fileURLToPath(new URL('./examples/inventory.csv',import.meta.url));
  const output=fileURLToPath(new URL('./examples/inventory.pdf',import.meta.url));
  assert.throws(()=>make(['a4',input,output]),{code:'EEXIST'});
  assert.throws(()=>make(['a4',input,input]));
  assert.throws(()=>make(['a4',input,output,'--first','1','--first','2']),/batch.mjs/);
  assert.throws(()=>make(['a4',input,output,'--first','26']),/position/);
});

test('unsupported inputs and duplicates are rejected',()=>{
  for(const extra of ['--qty 0','--qty 1000001','--qty 4.5','--qty -5','--width 15','--unit cm','--art local.jpg','--layout auto','--lines true','--height 10','--paper','--__proto__ z']){
    assert.throws(()=>run([...example,...extra.split(' ')]));
  }
  assert.throws(()=>run(['show','unknown']));
  assert.throws(()=>run(['layout','--paper','letter']));
});
test('command line prints parseable JSON with meaningful exit statuses',()=>{
  const call=args=>spawnSync(process.execPath,[fileURLToPath(new URL('./print.mjs',import.meta.url)),...args],{encoding:'utf8'});
  const yes=call(example),no=call(['layout']);
  assert.equal(yes.status,0);
  assert.equal(JSON.parse(yes.stdout).perSheet,20);
  assert.equal(no.status,1);
  assert(JSON.parse(no.stderr).error);
});
