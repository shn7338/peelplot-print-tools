// Product labels for internal SKU codes. All dimensions are millimetres.
// This file runs unchanged in the browser and in the offline Node utility.
(function (root) {
  'use strict';
  const stock = Object.freeze({
    a4:     {w:210,h:297,cols:3,rows:7, width:63.5,height:38.1,dx:66.04,dy:38.1},
    letter: {w:215.9,h:279.4,cols:3,rows:10,width:2.625*25.4,height:25.4,dx:2.75*25.4,dy:25.4},
    narrow: {w:215.9,h:279.4,cols:3,rows:10,width:2.5935*25.4,height:25.4,dx:2.7335*25.4,dy:25.4},
    cut:    {w:210,h:297,cols:3,rows:8,width:60,height:32,dx:64,dy:36}
  });
  for (const page of Object.values(stock)) Object.freeze(page);

  // Code 128 widths, in alternating bar/space modules, from value 0 through stop.
  const widths = (
    '212222 222122 222221 121223 121322 131222 122213 122312 132212 221213 221312 231212 '+
    '112232 122132 122231 113222 123122 123221 223211 221132 221231 213212 223112 312131 '+
    '311222 321122 321221 312212 322112 322211 212123 212321 232121 111323 131123 131321 '+
    '112313 132113 132311 211313 231113 231311 112133 112331 132131 113123 113321 133121 '+
    '313121 211331 231131 213113 213311 213131 311123 311321 331121 312113 312311 332111 '+
    '314111 221411 431111 111224 111422 121124 121421 141122 141221 112214 112412 122114 '+
    '122411 142112 142211 241211 221114 413111 241112 134111 111242 121142 121241 114212 '+
    '124112 124211 411212 421112 421211 212141 214121 412121 111143 111341 131141 114113 '+
    '114311 411113 411311 113141 114131 311141 411131 211412 211214 211232 2331112'
  ).split(' ');

  function code128(sku) {
    if (typeof sku!=='string'||!/^[\x20-\x7e]{1,30}$/.test(sku)||sku!==sku.trim())
      throw Error('Use 1–30 printable ASCII characters for the SKU. Remove spaces at the ends.');
    // For numeric strings encode pairs in C, including leading zeros. For odd
    // lengths the first character uses B. Mixed SKUs use B throughout.
    let words;
    if (/^\d{4,}$/.test(sku)) {
      const odd=sku.length%2;
      words=odd?[104,sku.charCodeAt(0)-32,99]:[105];
      for(let i=odd;i<sku.length;i+=2)words.push(Number(sku.slice(i,i+2)));
    } else words=[104,...Array.from(sku,c=>c.charCodeAt(0)-32)];
    const check=words.reduce((sum,v,i)=>sum+(i||1)*v,0)%103;
    words.push(check,106);
    let n=0;
    const bars=[];
    for(const v of words) {
      let dark=true;
      for(const c of widths[v]){
        if(dark)bars.push([n,Number(c)]);
        n+=Number(c);dark=!dark;
      }
    }
    return {words,bars,modules:n};
  }

  function cells(line,sep) {
    const out=[];
    let field='',quoted=false,after=false;
    for(let i=0;i<line.length;i++){
      const c=line[i];
      if(quoted){
        if(c!=='"')field+=c;
        else if(line[i+1]==='"'){field+='"';i++}
        else{quoted=false;after=true}
      } else if(c===sep){
        out.push(field);field='';after=false;
      } else if(after){
        if(c!==' ')throw Error('Unexpected character after a quoted field.');
      } else if(c==='"'){
        if(field)throw Error('Use double quotes around the entire field.');
        quoted=true;
      } else field+=c;
    }
    if(quoted)throw Error('Check the closing quote. Keep each item on one line.');
    out.push(field);return out;
  }

  function read(text) {
    if(typeof text!=='string'||text.length>98304)throw Error('Use a UTF-8 list up to 96 KiB.');
    const lines=text.replace(/^\uFEFF/,'').split(/\r\n|\r|\n/);
    let sep=null,columns=null;
    const items=[];
    for(let i=0;i<lines.length;i++){
      const raw=lines[i];
      if(!raw.trim())continue;
      try {
        if(!sep)sep=raw.includes('\t')?'\t':',';
        const fields=cells(raw,sep);
        if(!columns){
          const keys=fields.map(s=>s.trim().toLowerCase().replace(/^quantity$/,'qty'));
          if(keys.includes('sku')&&keys.includes('qty')){
            if(keys.length!==new Set(keys).size||keys.some(k=>!['sku','qty','name'].includes(k)))
              throw Error('Use only SKU, Qty and optional Name as headings.');
            columns=keys;continue;
          }
          columns=['sku','qty','name'];
        }
        if(fields.length!==columns.length&&!(fields.length===2&&columns[2]==='name'))
          throw Error('Use SKU, Qty and optional Name. Quote names with commas.');
        const sku=fields[columns.indexOf('sku')];
        const qty=(fields[columns.indexOf('qty')]||'').trim();
        const name=(fields[columns.indexOf('name')]||'').trim();
        if(!/^\d{1,4}$/.test(qty)||+qty<1||+qty>1000)
          throw Error('Quantity must be a whole number from 1 to 1,000.');
        if(Array.from(name).length>32||/[\0-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069\ufffd]/u.test(name))
          throw Error('Use up to 32 characters for the name, on one line.');
        const symbol=code128(sku);
        items.push({sku,qty:+qty,name,symbol,line:i+1});
        if(items.length>200)throw Error('Split the list into batches of up to 200 rows.');
      }catch(e){throw Error('Row '+(i+1)+' — '+e.message)}
    }
    if(!items.length)throw Error('Enter a SKU and quantity, or load the sample list.');
    return items;
  }

  function plan(text,opts={}) {
    const key=opts.stock??'a4';
    if(!Object.hasOwn(stock,key))throw Error('Choose a sheet size.');
    const s=stock[key],slots=s.cols*s.rows;
    const first=opts.first??1,x=opts.x??0,y=opts.y??0;
    if(!Number.isInteger(first)||first<1||first>slots)throw Error('Start position must be from 1 to '+slots+'.');
    if([x,y].some(n=>!Number.isFinite(n)||Math.abs(n)>3))
      throw Error('Enter a shift from −3 to +3 mm on each axis.');
    const left=(s.w-s.width-(s.cols-1)*s.dx)/2+x;
    const top=(s.h-s.height-(s.rows-1)*s.dy)/2+y;
    const items=read(text);
    const count=items.reduce((n,it)=>n+it.qty,0);
    if(count>1000)throw Error('Split this run into batches of up to 1,000 labels.');
    for(const it of items){
      // Reserve at least ten clear modules on both ends. Snap the X dimension
      // to whole dots at 300 dpi, reserving extra room around the die cut.
      const dots=Math.min(6,Math.floor((s.width-5)*300/25.4/(it.symbol.modules+20)));
      if(dots<3)throw Error('Row '+it.line+' — SKU too wide for this sheet. Use a shorter internal code. No digits have been removed.');
      it.step=dots*25.4/300;
      it.bw=it.step*it.symbol.modules;
      it.barH=Math.min(15,s.height-11);
    }
    const placed=Array(first-1).fill(null);
    for(let k=0;k<items.length;k++)for(let n=0;n<items[k].qty;n++)placed.push(k);
    const pages=[];
    for(let i=0;i<placed.length;i+=slots){
      pages.push(Array.from({length:slots},(_,j)=>({
        x:left+(j%s.cols)*s.dx,y:top+Math.floor(j/s.cols)*s.dy,item:placed[i+j]??null
      })));
    }
    return {key,s,slots,first,left,top,items,count,pages,unused:pages.length*slots-count,
      cut:opts.cut??(key==='cut')};
  }

  root.BatchLabels=Object.freeze({stock,code128,read,plan});
})(globalThis);
