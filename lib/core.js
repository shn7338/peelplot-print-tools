// All distances in millimetres. An epsilon only resolves floating point noise.
(() => {
  const paper = {letter:[215.9,279.4], a4:[210,297], a5:[148,210], legal:[215.9,355.6]};
  const fit = (span, size, gap) => Math.max(0,Math.floor((span + gap + 1e-8)/(size + gap)));
  const valid = x => Number.isFinite(x) && x > 0;
  function pack({page='letter',width,height,margin,gap,shape='circle'}) {
    if(!Object.hasOwn(paper,page) || ![width,height].every(valid) ||
      ![gap,margin].every(x=> Number.isFinite(x) && x>=0) ||
      Math.min(width,height)<5 || Math.max(width,height)>500 ||
      !['circle','rect'].includes(shape)) throw Error('Use sizes from 5 to 500 mm and non-negative spacing.');
    const [W,H] = paper[page], X=W-2*margin, Y=H-2*margin;
    if(shape==='circle') height=width;
    function block(x,y,areaW,areaH,w,h,turn=false) {
      let nx=fit(areaW,w,gap), ny=fit(areaH,h,gap), points=[];
      let dx=(areaW-nx*(w+gap)+gap)/2, dy=(areaH-ny*(h+gap)+gap)/2;
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)
        points.push({x:x+dx+i*(w+gap),y:y+dy+j*(h+gap),w,h,turn});
      return points;
    }
    const grid=block(0,0,X,Y,width,height);
    let best=grid;
    function keep(pts,flip) {
      if(pts.length>best.length)best=flip?pts.map(p=>({x:p.y,y:p.x,w:p.h,h:p.w,turn:shape==='rect' && !p.turn})):pts;
    }
    // Try both directions. Hold a full edge gap even on staggered rows.
    for(const flip of [false,true]){
      const [A,B]=flip?[Y,X]:[X,Y];
      if(shape==='circle'){
        const pitch=width+gap, rise=pitch*Math.sqrt(3)/2;
        const rows=1+Math.floor((B-width+1e-8)/rise);
        const cols=fit(A,width,gap);
        if(cols<1||rows<2)continue;
        const shifted=fit(A-pitch/2,width,gap);
        if(shifted<1) continue;
        const ox=(A-(cols-1)*pitch-width-(shifted===cols?pitch/2:0))/2;
        const oy=(B-(rows-1)*rise-width)/2;
        let pts=[];
        for(let j=0;j<rows;j++)
          for(let i=0;i<(j%2?shifted:cols);i++)
            pts.push({x:ox+(i+(j%2)*.5)*pitch,y:oy+j*rise,w:width,h:width,turn:false});
        keep(pts,flip);
      }else{
        // Split the page into two bands. Rotate the artwork with its box.
        for(let n=0;n<=fit(B,height,gap);n++){
          const rows=fit(B-n*(height+gap),width,gap);
          const top=n*(height+gap), dy=(B-top-rows*(width+gap)+gap)/2;
          keep([...block(0,dy,A,top-gap,width,height),
                ...block(0,dy+top,A,rows*(width+gap)-gap,height,width,true)],flip);
        }
      }
    }
    const move=ps=>ps.map(p=>({...p,x:p.x+margin,y:p.y+margin})).sort((a,b)=>a.y-b.y||a.x-b.x);
    return {W,H,grid:move(grid),best:move(best)};
  }
  function costs({count,qty,sheet,ink,extras,labor}) {
    if(![count,qty].every(n=>Number.isInteger(n)&&n>=1&&n<=1e6) ||
      ![sheet,ink,extras,labor].every(v=>Number.isFinite(v)&&v>=0&&v<=1e6))
      throw Error('Use positive whole counts and non-negative costs up to 1,000,000.');
    const sheets=Math.ceil(qty/count), total=sheets*(sheet+ink)+qty*extras+labor;
    return {sheets,total,each:total/qty,spare:sheets*count-qty};
  }
  function resolution(px,py,width,height){
    if(![px,py,width,height].every(valid)||![px,py].every(Number.isInteger))
      throw Error('Enter positive pixel counts and print dimensions.');
    const ppi=Math.max(px*25.4/width,py*25.4/height);
    return {ppi,w:px*25.4/ppi,h:py*25.4/ppi};
  }
  globalThis.Peel={paper,pack,costs,resolution};
})();
