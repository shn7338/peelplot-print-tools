// Reusable PDF form objects keep repeated Code 128 bars vector-sharp.
// Internal geometry is in mm, the final drawing transform uses PDF points.
(function(root){
  'use strict';
  const f=n=>String(Number(n.toFixed(5)));
  const pt=n=>f(n*72/25.4);
  const widthTable=[
    278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,
    556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,
    611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,
    667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,
    278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584
  ]; // Helvetica-Bold advances for printable ASCII, in thousandths of an em.
  const stream=(dict,data)=>'<< '+dict+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream';
  function textLine(str,font,size,x,y,room) {
    const advance=font==='S'?str.length*0.6:Array.from(str).reduce((n,c)=>n+widthTable[c.charCodeAt(0)-32],0)/1000;
    const em=Math.min(size,room/advance);
    const quoted=str.replace(/[()\\]/g,c=>'\\'+c);
    return 'BT /'+font+' '+pt(em)+' Tf '+pt(x-em*advance/2)+' '+pt(y)+' Td ('+quoted+') Tj ET\n';
  }

  function render(job,proof=false) {
    const {s,items}=job;
    const objects=[null,null,null];
    function add(body){return objects.push(body)-1}
    const normal=add('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');
    const mono=add('<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>');
    const fonts='/Font << /H '+normal+' 0 R /S '+mono+' 0 R >>';
    function nameImage(str) {
      if(typeof document==='undefined')throw Error('Use the web editor for non-ASCII product names, or omit the optional Name column.');
      const c=document.createElement('canvas');
      c.width=900;c.height=84;
      const ctx=c.getContext('2d');
      ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle='#000';
      ctx.font='bold 52px Arial, sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillText(str,450,42,892);
      const url=c.toDataURL('image/jpeg',0.99);
      if(!url.startsWith('data:image/jpeg;base64,'))throw Error('Cannot render this name locally.');
      const hex=Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0).toString(16).padStart(2,'0')).join('')+'>';
      return add(stream('/Type /XObject /Subtype /Image /Width 900 /Height 84 /BitsPerComponent 8 /ColorSpace /DeviceRGB /Filter [/ASCIIHexDecode /DCTDecode]',hex));
    }
    const forms=proof?[]:items.map(it=>{
      let commands='0 g\n',resources=fonts;
      const x0=(s.width-it.bw)/2,y0=(s.height-it.barH)/2;
      for(const [at,n] of it.symbol.bars){
        commands+=pt(x0+it.step*at)+' '+pt(y0)+' '+pt(n*it.step)+' '+pt(it.barH)+' re\n';
      }
      commands+='f\n';
      commands+=textLine(it.sku,'S',3.12,s.width/2,y0-3.35,s.width-6);
      if(it.name){
        if(/^[\x20-\x7e]+$/.test(it.name))commands+=textLine(it.name,'H',3.3,s.width/2,y0+it.barH+1.15,s.width-7);
        else{
          resources+=' /XObject << /Title '+nameImage(it.name)+' 0 R >>';
          commands+='q '+pt(53)+' 0 0 '+pt(4.94)+' '+pt((s.width-53)/2)+' '+pt(y0+it.barH+0.04)+' cm /Title Do Q\n';
        }
      }
      return add(stream('/Type /XObject /Subtype /Form /BBox [0 0 '+pt(s.width)+' '+pt(s.height)+'] /Resources << '+resources+' >>',commands));
    });
    const ids=(proof?job.pages.slice(0,1):job.pages).map(page=>{
      let ops='0.65 G 0.28 w\n';
      const used=new Set();
      for(const [i,cell] of page.entries()){
        const x=cell.x,y=s.h-cell.y-s.height;
        if(proof||(job.cut&&cell.item!==null)){
          ops+=pt(x)+' '+pt(y)+' '+pt(s.width)+' '+pt(s.height)+' re S\n';
        }
        if(proof){
          ops+='0.32 g '+textLine(String(i+1),'S',3.4,x+s.width/2,y+s.height/2-1,s.width-6);
        }else if(cell.item!==null){
          used.add(cell.item);
          ops+='q 1 0 0 1 '+pt(x)+' '+pt(y)+' cm /L'+cell.item+' Do Q\n';
        }
      }
      const content=add(stream('',ops));
      const resources=proof?fonts:'/XObject << '+Array.from(used,i=>'/L'+i+' '+forms[i]+' 0 R').join(' ')+' >>';
      return add('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 '+pt(s.w)+' '+pt(s.h)+'] /Resources << '+resources+' >> /Contents '+content+' 0 R >>');
    });
    objects[1]='<< /Type /Catalog /Pages 2 0 R /ViewerPreferences << /PrintScaling /None >> >>';
    objects[2]='<< /Type /Pages /Kids ['+ids.map(i=>i+' 0 R').join(' ')+'] /Count '+ids.length+' >>';
    let buf='%PDF-1.4\n% Peelplot\n',xref='xref\n0 '+objects.length+'\n0000000000 65535 f \n';
    for(let i=1;i<objects.length;i++){
      xref+=String(buf.length).padStart(10,'0')+' 00000 n \n';
      buf+=i+' 0 obj\n'+objects[i]+'\nendobj\n';
    }
    buf+=xref+'trailer\n<< /Size '+objects.length+' /Root 1 0 R >>\nstartxref\n'+buf.length+'\n%%EOF\n';
    return new TextEncoder().encode(buf);
  }
  root.batchPDF=render;
})(globalThis);
