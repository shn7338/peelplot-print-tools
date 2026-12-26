// Shared by the site and the optional offline link builder. Only physical settings belong here.
(() => {
  'use strict';
  const fields=['sheet','paper','shape','unit','width','height','gap','margin','layout','lines'];
  const root='https://peelplot.pages.dev/';
  function fail(message='Check the sheet link. Its settings could not be read.'){
    throw new Error(message);
  }
  function read(fragment) {
    if(typeof fragment!=='string'||fragment.length>320||!fragment.startsWith('#sheet='))fail();
    const params=new URLSearchParams(fragment.slice(1));
    for(const name of params.keys()){
      if(!fields.includes(name)||params.getAll(name).length!==1)fail();
    }
    const pick=(name,allowed,fallback)=>{
      const val=params.get(name)??fallback;
      if(!allowed.includes(val))fail('Choose a supported '+name+' in this sheet link.');
      return val;
    };
    pick('sheet',['1']);
    const unit=pick('unit',['in','mm'],'mm'),factor=unit==='in'?25.4:1;
    const shape=pick('shape',['circle','rect']);
    if(shape==='circle'&&params.has('height'))fail('A circle only needs a diameter. Remove height.');
    const distance=(key,min)=>{
      const val=params.get(key);
      if(!/^(?:0|[1-9][0-9]{0,2})(?:\.[0-9]{1,9})?$/.test(val))fail('Check the '+key+' in this sheet link.');
      const mm=Number(val)*factor;
      if(!Number.isFinite(mm)||mm<min||mm>500)fail('The '+key+' must be between '+min+' and 500 mm.');
      return Number(val);
    };
    const settings={
      paper:pick('paper',['letter','legal','a4','a5']),shape,unit,
      width:distance('width',5),...(shape==='rect'?{height:distance('height',5)}:{}),
      gap:distance('gap',0),margin:distance('margin',0),
      layout:pick('layout',['grid','best'],'best'),lines:pick('lines',['1','0'],'1')
    };
    const packed=globalThis.Peel.pack({page:settings.paper,shape,
      width:settings.width*factor,height:(settings.height??settings.width)*factor,
      gap:settings.gap*factor,margin:settings.margin*factor});
    const perSheet=packed[settings.layout].length;
    if(!perSheet)fail('Nothing fits these settings. Change the size, margin or layout.');
    const url=root+'#'+new URLSearchParams({sheet:'1',...settings});
    return {settings,url,perSheet,grid:packed.grid.length,best:packed.best.length};
  }
  function build(input){
    if(!input||typeof input!=='object'||Array.isArray(input)||Object.hasOwn(input,'sheet'))fail();
    const params=new URLSearchParams({sheet:'1'});
    for(const [key,value] of Object.entries(input)){
      if(!fields.includes(key)||!['number','string'].includes(typeof value))fail();
      params.set(key,String(value));
    }
    return read('#'+params);
  }
  globalThis.PeelSheetLink=Object.freeze({read,build});
})();
