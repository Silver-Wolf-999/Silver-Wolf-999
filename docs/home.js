'use strict';
(()=>{
 const find=sel=>document.querySelector(sel);
 const all=sel=>[...document.querySelectorAll(sel)];
 const rows=all('#repos tr');
 const buttons=all('.filters button');
 const q=find('#query'),toc=find('#toc'),box=find('#lightbox');
 const labels=all('[data-en]').map(el=>({el,zh:el.textContent,en:el.dataset.en}));
 const terms=rows.map(row=>[row.querySelector('a').textContent,row.cells[1].textContent,row.cells[1].dataset.en].join(' ').toLowerCase());
 let en=false,category='all',toastTimer;
 function filter(){
  const value=q.value.trim().toLowerCase();
  let n=0;
  rows.forEach((row,i)=>{
   row.hidden=(category!=='all' && row.dataset.kind!==category) || !terms[i].includes(value);
   if(!row.hidden)n++;
  });
  find('.empty').hidden=n!==0;
  find('#total').textContent=en?n+' of '+rows.length+' repositories':'显示 '+n+' / '+rows.length+' 个仓库';
 }
 function setLanguage(value){
  en=value;
  document.documentElement.lang=en?'en':'zh-CN';
  document.title='Silver-Wolf-999 · '+(en?'Computer Vision & 3D Reconstruction':'计算机视觉与三维重建');
  labels.forEach(({el,zh,en:english})=>{el.textContent=en?english:zh});
  find('#lang').textContent=en?'中文':'EN';
  find('#lang').lang=en?'zh-CN':'en';
  q.placeholder=en?'Search repositories':'搜索名称或方向';
  q.setAttribute('aria-label',q.placeholder);
  const attr=[['#minus','缩小','Zoom out'],['#reset','复位视角','Reset view'],['#plus','放大','Zoom in'],['#scene','拖动或使用方向键旋转三维街景','Drag or use arrow keys to rotate the 3D street'],['.modes','三维表示','3D representation'],['.filters','筛选仓库','Filter repositories'],['#close','关闭','Close']];
  for(const [selector,zh,eng] of attr)find(selector).setAttribute('aria-label',en?eng:zh);
  all('#lightbox img,.cover img').forEach(img=>img.alt=en?'Ryo Yamada with her bass and a street dissolving into a point cloud':'山田凉与逐渐化为点云的街景');
  rows.forEach(row=>{
   const name=row.querySelector('a').textContent;
   const hint=en?'Copy link to '+name:'复制 '+name+' 的链接';
   row.querySelector('.copy').setAttribute('aria-label',hint);row.querySelector('.copy').title=hint;
  });
  filter();
 }
 find('#lang').onclick=()=>{setLanguage(!en);try{localStorage.setItem('sw.language',en?'en':'zh')}catch{}};
 let previous=false;
 try{previous=localStorage.getItem('sw.language')==='en'}catch{}
 setLanguage(previous);
 buttons.forEach(button=>button.onclick=()=>{
   category=button.dataset.type;
   buttons.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
   filter();
 });
 q.oninput=filter;
 find('#clear').onclick=()=>{q.value='';buttons[0].click();q.focus()};
 function toast(message){
  clearTimeout(toastTimer);const target=find('#toast');target.textContent=message;target.hidden=false;
  toastTimer=setTimeout(()=>target.hidden=true,2100);
 }
 rows.forEach(row=>{
  const target=row.querySelector('a'),button=row.querySelector('.copy');
  button.onclick=async()=>{
   try{
    await navigator.clipboard.writeText(target.href);
    button.classList.add('done');button.querySelector('use').setAttribute('href','#ok');
    toast(en?'Repository URL copied':'已复制仓库链接');
    setTimeout(()=>{button.classList.remove('done');button.querySelector('use').setAttribute('href','#copy')},1700);
   }catch{window.prompt(en?'Copy repository link':'复制仓库链接',target.href)}
  };
 });
 find('#enlarge').onclick=()=>{box.showModal()};
 find('#close').onclick=()=>box.close();
 box.addEventListener('click',e=>{if(e.target===box)box.close()});
 document.addEventListener('click',e=>{if(!toc.contains(e.target)||e.target.closest('nav a'))toc.open=false});
 document.addEventListener('keydown',e=>{
   if(e.key==='Escape'&&toc.open){toc.open=false;toc.querySelector('summary').focus()}
   if(e.key==='/' && !e.altKey&&!e.ctrlKey&&!e.metaKey&&e.target!==q&&!box.open){
    e.preventDefault();q.focus();q.select();
   }
 });
 const old=new URLSearchParams(location.search).get('slot');
 if(old&&/^(0?[1-6])$/.test(old)){
  const row=rows[Number(old)-1];row.classList.add('selected');
  requestAnimationFrame(()=>row.scrollIntoView({block:'center'}));
 }
})();
