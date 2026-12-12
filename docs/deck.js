const entries=[
 ['outdoor-gaussian','户外三维重建',1],
 ['sdf-drive','驾驶场景重建',1],
 ['gs-scaffold-sdf','高斯表示与 SDF',1],
 ['fast-livo2-lvba-fisheye','鱼眼视觉与定位',2],
 ['Handheld','手持设备',2],
 ['test','测试与实验',3]
];
const $=s=>document.querySelector(s), grid=$('#grid'), popup=$('#detail'), announcer=$('#live'), media=matchMedia('(prefers-reduced-motion: reduce)');
const base='https://github.com/Silver-Wolf-999/', filters=[...document.querySelectorAll('.filters button')];
const num=n=>String(n).padStart(2,'0');
let index=0,visible=[],focusOrigin=null,enabled=!media.matches;
function toggle(on){
 enabled=on;
 document.documentElement.classList.toggle('still',!on);
 $('#motion').setAttribute('aria-pressed',on);
 $('#motion').textContent=on?'动效开启':'动效关闭';
}
toggle(enabled);
media.addEventListener('change',e=>toggle(!e.matches));
$('#motion').onclick=()=>toggle(!enabled);
const cards=entries.map(([name,label,cat],i)=>{
 const el=document.createElement('button');
 el.className='card';el.dataset.category=cat; el.setAttribute('aria-haspopup','dialog');
 el.innerHTML='<span class="slot">SLOT '+num(i+1)+'</span><strong>'+label+'</strong><span class="name">'+name+'</span><img src="art/'+num(i+1)+'.webp" alt=""><span class="go" aria-hidden="true">›</span>';
 el.onclick=()=>{focusOrigin=el;show(i);popup.showModal()};
 el.addEventListener('pointermove',e=>{
   if(!enabled || e.pointerType==='touch')return;
   const rect=el.getBoundingClientRect(),x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height;
   el.style.setProperty('--x',100*x+'%');el.style.setProperty('--y',100*y+'%');
   el.style.setProperty('--rx',(0.5-y)*6+'deg');el.style.setProperty('--ry',(x-0.5)*6+'deg');
 });
 el.addEventListener('pointerleave',()=>{for(const k of ['--x','--y','--rx','--ry'])el.style.removeProperty(k)});
 el.onkeydown=e=>{
   if(!['ArrowRight','ArrowLeft','ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
   e.preventDefault();
   const cols=getComputedStyle(grid).gridTemplateColumns.split(' ').length;
   let k=visible.indexOf(i),n=visible.length;
   const step={ArrowRight:1,ArrowLeft:-1,ArrowDown:cols,ArrowUp:-cols};
   k=e.key==='Home'?0:e.key==='End'?n-1:(k+step[e.key]+n*4)%n;
   cards[visible[k]].focus();
 };
 grid.append(el);return el;
});
function filter(cat){
 visible=[];
 filters.forEach((button,i)=>button.setAttribute('aria-pressed',cat===i));
 cards.forEach((el,i)=>{
   el.hidden=!!cat && entries[i][2]!==cat;
   if(el.hidden)return;
   visible.push(i);
   if(enabled)el.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:280,delay:35*visible.length,fill:'backwards'});
 });
 $('#count').textContent=num(visible.length);
 announcer.textContent=filters[cat].textContent+'，共 '+visible.length+' 个项目';
}
filters.forEach((el,i)=>el.onclick=()=>filter(i));filter(0);
function show(i){
 index=i;
 const [name,label]=entries[i];
 $('#which').textContent=name;$('#kind').textContent=label;
 $('#stage').textContent='SLOT '+num(i+1)+'   /   PRIVATE';
 $('#item').src='art/'+num(i+1)+'.webp';
 $('#project').href=base+'Silver-Wolf-Workspace/tree/main/'+name;
 $('#source').href=base+name;
 $('#prev').disabled=$('#next').disabled=visible.length===1;
 if(enabled)$('#slide').animate([{opacity:.2,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:200});
}
function move(step){if(visible.length>1)show(visible[(visible.indexOf(index)+step+visible.length)%visible.length])}
$('#prev').onclick=()=>move(-1);$('#next').onclick=()=>move(1);
$('#close').onclick=()=>popup.close();
popup.addEventListener('click',e=>{if(e.target===popup)popup.close()});
popup.onclose=()=>{(cards[index]||focusOrigin).focus()};
popup.addEventListener('keydown',e=>{if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault(); move(e.key==='ArrowRight'?1:-1)}});
$('#which').setAttribute('aria-live','polite');
const direct = Number(new URLSearchParams(location.search).get('slot'));
if(Number.isInteger(direct) && direct>0 && direct<=cards.length)cards[direct-1].click();
