// Jacket data, pricing and SVG renderer (shared by the studio, hero, products and order summary).
export const BRAND = 'ATELIER 7';
export let reduce = false;
export function initReduce() { reduce = matchMedia('(prefers-reduced-motion:reduce)').matches; }
let tok = 0;
export const STY={biker:{n:'Classic Biker',p:289,len:430,cat:'Biker'},racer:{n:'Racer',p:269,len:440,cat:'Racer'},bomber:{n:'Bomber',p:249,len:400,rib:1,cat:'Bomber'},trucker:{n:'Trucker',p:259,len:420,cat:'Trucker'},varsity:{n:'Varsity',p:279,len:410,rib:1,cat:'Varsity'},cafe:{n:'Café Racer Long',p:329,len:520,cat:'Shearling(long)'}};
export const LEA={cow:['Cowhide',0,'Durable, rugged','#4a3626'],lamb:['Lambskin',80,'Butter-soft','#5a4636'],goat:['Goatskin',50,'Light, pebbled','#5d4a3a'],buff:['Buffalo',60,'Thick, character','#3f3026'],suede:['Suede',45,'Velvet finish','#7a5e45'],pu:['Vegan PU',-60,'Animal-free','#3a3a3d']};
export const COL={Black:'#14110f','Dark Brown':'#3b2a20',Tan:'#a0693a',Cognac:'#8a4b26',Burgundy:'#5a1a24',Navy:'#1b2740',Olive:'#4a4f33',Grey:'#6b6b70',Cream:'#d9c9a8',Red:'#9b1c1f'};
export const LIN={'Black satin':'#1a1a1c','Red satin':'#a01822','Blue quilted':'#2a4a7a',Grey:'#8a8a8e',Cream:'#e8dcc0',Tartan:'#7a2a2a'};
export const HW={Silver:'#cfd2d6',Gold:'#d4a73c',Gunmetal:'#4a4d52',Black:'#0e0e0e'};
export const STI=['Matching','Contrast white','Contrast gold','Red'],STC={'Contrast white':'#f2f2f2','Contrast gold':'#d4a73c',Red:'#d02a2a'};
export const OPT={collar:['Notch','Mandarin','Shearling','Stand'],zipper:['YKK Silver','YKK Gold','Matte Black','Asymmetric'],pockets:['Standard','Zip pockets','Flap'],cuffs:['Zip','Ribbed','Snap']};
export const ADD={Shearling:40,'YKK Gold':12,Asymmetric:18,'Zip pockets':15,Flap:10};
export const PAT={Skull:'☠',Wings:'✈',Flag:'⚑',Star:'★'},THREAD=['#f2f2f2','#d4a73c','#d02a2a','#14110f'];
export const SIZES=['XS','S','M','L','XL','XXL','3XL'],GUIDE=[[34,28,24],[36,30,25],[38,32,26],[40,34,27],[44,38,28],[48,42,29],[52,46,30]];
export const DEF={style:'biker',gender:'Unisex',leatherType:'cow',finish:'Matte',thick:1.1,colorName:'Black',color:'#14110f',custom:0,lining:'Black satin',stitch:'Matching',hardware:'Silver',collar:'Notch',zipper:'YKK Silver',pockets:'Standard',cuffs:'Zip',monogram:'',mpos:'Left chest',mfont:'Script',mcol:'#f2f2f2',patches:[],size:'M',fit:'Regular',measure:0,mm:{chest:40,waist:34,shoulder:18,sleeve:25,length:27},lighting:''};
export const price=s=>{const b=STY[s.style].p,l=LEA[s.leatherType][1],x=(s.finish=='Distressed'?20:0)+(ADD[s.collar]||0)+(ADD[s.zipper]||0)+(ADD[s.pockets]||0)+(s.custom?15:0)+(s.monogram?25:0)+s.patches.length*10+(s.measure?35:0);return{b,l,x,t:b+l+x}};
export const shade=(h,a)=>{const n=parseInt(h.slice(1),16);return'#'+[16,8,0].map(k=>Math.max(0,Math.min(255,((n>>k)&255)+a)).toString(16).padStart(2,'0')).join('')};
export function jsvg(s,o={}){const st=STY[s.style],L=st.len,back=o.back,flt=s.finish=='Distressed'?'dist':(s.leatherType=='suede'||s.leatherType=='pu')?'soft':'grain',stc=s.stitch=='Matching'?shade(s.color,45):STC[s.stitch],hw=HW[s.hardware],lin=LIN[s.lining];
const MIR='<g transform="translate(460 0) scale(-1 1)">',slL=`<path d="M130 90L62 140 30 ${L+10} 86 ${L+22} 118 210Z" fill="var(--leather)"/>`;
const sl=`${st.rib?`<path d="M30 ${L+10}L86 ${L+22} 82 ${L+46} 26 ${L+34}Z" fill="var(--rib)"/>`:`<path d="M30 ${L+10}L86 ${L+22} 84 ${L+30} 28 ${L+18}Z" fill="${lin}"/>`}<path d="M124 100L68 146 40 ${L}" fill="none" stroke="${stc}" stroke-dasharray="3 2"/><path d="M62 140L130 90 118 210 62 140Z" fill="url(#hl)"/><path d="M130 90L62 140 30 ${L+10} 86 ${L+22} 118 210Z" fill="url(#edge)"/><path d="M52 ${L-130}q20 8 44 0M48 ${L-100}q22 9 48 0M52 ${L-70}q18 6 38 0" stroke="rgba(0,0,0,.4)" fill="none"/><path d="M54 ${L-126}q20 8 44 0" stroke="rgba(255,255,255,.14)" fill="none"/>`;
let h=`<svg viewBox="0 0 460 600" style="--leather:${s.color};--rib:${shade(s.color,-25)}"><g><g filter="url(#${flt})">${slL}${MIR}${slL}</g></g>${sl}${MIR}${sl}</g>`;
h+=`<path d="M130 84Q230 62 330 84L346 ${L}Q230 ${L+14} 114 ${L}Z" fill="var(--leather)" filter="url(#${flt})"/>`;
if(st.rib)h+=`<path d="M114 ${L}Q230 ${L+14} 346 ${L}L344 ${L+26}Q230 ${L+40} 116 ${L+26}Z" fill="var(--rib)"/>`;
h+=`<path d="M130 84Q230 62 330 84L346 ${L}Q230 ${L+14} 114 ${L}Z" fill="url(#hl)"/><path d="M130 84Q230 62 330 84L346 ${L}Q230 ${L+14} 114 ${L}Z" fill="url(#edge)"/><ellipse cx="230" cy="94" rx="44" ry="9" fill="#000" opacity=".3"/><path d="M140 ${L-50}q22-12 46 0M274 ${L-50}q22-12 46 0M150 ${L-90}q14-8 30 0M280 ${L-90}q14-8 30 0" stroke="rgba(0,0,0,.35)" fill="none"/><path d="M142 ${L-47}q22-12 46 0" stroke="rgba(255,255,255,.12)" fill="none"/><path d="M138 150Q230 172 322 150" stroke="${stc}" stroke-dasharray="3 2" fill="none"/>`;
if(s.finish=='Glossy')h+=`<path d="M130 84Q230 62 330 84L346 ${L}Q230 ${L+14} 114 ${L}Z" fill="url(#gloss)" opacity=".45"/>`;
if(s.finish=='Vintage')h+=`<rect x="30" y="60" width="400" height="${L}" fill="#7a4a1c" opacity=".25" style="mix-blend-mode:multiply"/>`;
if(back){h+=`<path d="M130 120Q230 150 330 120" fill="none" stroke="${stc}" stroke-dasharray="3 2"/><path d="M230 70V${L}" stroke="${stc}" stroke-dasharray="3 2" fill="none"/><path d="M190 76Q230 92 270 76L260 70Q230 60 200 70Z" fill="var(--leather)"/>`}
else{const co=s.collar,cf=co=='Shearling'?'#e8dcc4':'var(--leather)';
h+=`<path d="M190 76L230 150 270 76Q230 58 190 76Z" fill="${lin}"/>`+(co=='Mandarin'||co=='Stand'?`<path d="M192 78Q230 92 268 78L266 ${co=='Stand'?60:48}Q230 ${co=='Stand'?72:60} 194 ${co=='Stand'?60:48}Z" fill="${cf}" filter="url(#${flt})"/>`:`<path d="M186 74L222 132 190 150 150 96ZM274 74L238 132 270 150 310 96Z" fill="${cf}" stroke="${stc}" stroke-dasharray="3 2"/>`);
const zx=s.zipper=='Asymmetric'?[250,200]:[230,230],zc=s.zipper=='Matte Black'?'#111':hw;
h+=`<path d="M${zx[0]} 130L${zx[1]} ${L+8}" stroke="${zc}" stroke-width="5" stroke-dasharray="2 2"/><rect x="${zx[0]-5}" y="124" width="10" height="16" rx="3" fill="${zc}"/><rect x="${zx[0]-5}" y="124" width="10" height="16" rx="3" fill="url(#metal)"/>`;
const py=L-110;[[150,py],[270,py]].forEach(([x,y])=>{h+=s.pockets=='Flap'?`<path d="M${x} ${y}h50v22l-25 8-25-8z" fill="var(--leather)" stroke="${stc}" stroke-dasharray="3 2"/><circle cx="${x+25}" cy="${y+22}" r="3" fill="${hw}"/>`:`<path d="M${x} ${y}h50v70h-50z" fill="none" stroke="${stc}" stroke-dasharray="3 2"/>`+(s.pockets=='Zip pockets'?`<path d="M${x} ${y}h50" stroke="${hw}" stroke-width="3" stroke-dasharray="2 2"/>`:'')});
h+=`<path d="M214 150L212 ${L}M246 150L248 ${L}" stroke="${stc}" stroke-dasharray="3 2" fill="none" opacity="0"/>`;
if(s.cuffs=='Snap')h+=`<circle cx="52" cy="${L-14}" r="4" fill="${hw}"/><circle cx="408" cy="${L-14}" r="4" fill="${hw}"/>`;if(s.cuffs=='Zip')h+=`<path d="M40 ${L-10}l8 24M420 ${L-10}l-8 24" stroke="${hw}" stroke-width="3" stroke-dasharray="2 2"/>`;if(s.cuffs=='Ribbed'&&!st.rib)h+=`<path d="M30 ${L+10}L86 ${L+22} 82 ${L+40} 26 ${L+28}Z" fill="var(--rib)"/>`}
if(s.monogram){const pos={'Left chest':[290,190],Back:[230,190],Sleeve:[56,230]}[s.mpos];if(!back&&s.mpos=='Back'||back&&s.mpos!='Back'){}else h+=`<text x="${pos[0]}" y="${pos[1]}" text-anchor="middle" fill="${s.mcol}" font-size="22" font-family="${{Script:'cursive',Block:'Syne,sans-serif',Serif:'Georgia,serif'}[s.mfont]}" ${s.mpos=='Sleeve'?'transform="rotate(-8 56 230)"':''}>${s.monogram.replace(/[<&]/g,'')}</text>`}
s.patches.forEach((p,i)=>{h+=`<text x="${back?150+i*50:70+(i%2)*(i>1?0:0)}" y="${back?260:(i<2?200+i*40:300)}" font-size="26" fill="#e8d9b0">${PAT[p]}</text>`});
return h+`</g></svg>`}
export function swap(el,html){
  ++tok;
  // Never stack layers — rapid style/colour changes were leaving ghost jackets.
  el.querySelectorAll('.ly, .scan').forEach((o)=>o.remove());
  const n=document.createElement('div');
  n.className='ly';
  n.innerHTML=html;
  el.appendChild(n);
  if(reduce)return;
  const sc=document.createElement('div');
  sc.className='scan';
  el.appendChild(sc);
  sc.animate([{top:'0%'},{top:'100%'}],{duration:700,easing:'cubic-bezier(.7,0,.25,1)'}).onfinish=()=>sc.remove();
  n.animate([{opacity:0.4},{opacity:1}],{duration:280,easing:'ease-out'});
}
export function rescan(el){if(reduce)return;const sc=document.createElement('div');sc.className='scan';el.appendChild(sc);sc.animate([{top:'0%'},{top:'100%'}],{duration:800,easing:'ease-in-out'}).onfinish=()=>sc.remove()}
export const spec=s=>{const p=price(s);return`${STY[s.style].n} · ${LEA[s.leatherType][0]} · ${s.finish} · ${s.thick||1.1}mm · ${s.colorName} · lining ${s.lining} · stitch ${s.stitch} · ${s.hardware} hardware · collar ${s.collar}, zipper ${s.zipper}, pockets ${s.pockets}, cuffs ${s.cuffs}${s.monogram?` · monogram "${s.monogram}" (${s.mpos}, ${s.mfont})`:''}${s.patches.length?' · patches '+s.patches.join('/'):''} · ${s.gender||'Unisex'} · size ${s.size}${s.measure?' (made to measure '+Object.entries(s.mm).map(([k,v])=>k+' '+v).join(', ')+')':''} · ${s.fit} fit · $${p.t}`};
