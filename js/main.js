// Nahrávky: assets/audio/<název bez diakritiky>.mp3, např. tesim-se.mp3
// Texty písní: do LYRICS, mezi zpětné apostrofy
const LYRICS={'Těším se':``};
const ALBUMS=[
 {name:'Předposlední večeře',cover:'predposledni-vecere.png',note:'…ta večeře, kdy ještě všechno bylo v pořádku',
  songs:['Předposlední večeře','A ty ještě nespíš','Těším se','Pod Venušiným znamením']},
 {name:'Hormonie',cover:'akvarel.png',note:'2022',
  songs:['Hormony','Člověčesvůj','Kacířská katarze','Minuta před spaním','Božstva a kulty','Uspokojení','Hou, hou, mami, tati','Už ne nikdy zpět','Tisíc lidí','Černá loď']}];
// FOTKY: nahraj soubor do assets/images/ a přidej řádek ['soubor.jpg','Název','materiál'],
const CRAFTS={
 'Dřevo a totemy':[
  ['drevo-1.png','Název díla','dřevo'],
  ['drevo-2.png','Název díla','dřevo'],
  ['drevo-3.png','Název díla','dřevo'],
  ['drevo-4.jpg','Název díla','materiál']],
 'Dýmky':[
  ['dymka-1.jpg','Název díla','materiál'],
  ['dymka-2.jpg','Název díla','materiál'],
  ['dymka-3.jpg','Název díla','materiál'],
  ['dymka-4.jpg','Název díla','materiál']],
 'Šperky a kov':[
  ['sperk-cut.png','Název díla','materiál'],
  ['sperk-2.jpg','Název díla','materiál'],
  ['sperk-3.jpg','Název díla','materiál'],
  ['sperk-4.jpg','Název díla','materiál']],
 'Keramika a kresba':[
  ['keramika-1.jpg','Název díla','materiál'],
  ['keramika-2.jpg','Název díla','materiál'],
  ['keramika-3.jpg','Název díla','materiál'],
  ['keramika-4.jpg','Název díla','materiál']]};

const $=id=>document.getElementById(id);
const slug=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
function tabs(box,names,show){
 names.forEach((n,i)=>{
  const b=document.createElement('button');b.className='pill';b.textContent=n;
  b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));show(i)};
  box.append(b);
 });
 box.firstChild.click();
}
ALBUMS.forEach(al=>{
 $('releases').insertAdjacentHTML('beforeend',`<div class="release"><img src="assets/images/${al.cover}" alt="Obal alba ${al.name}">
  <div><h3>${al.name}</h3><p>${al.note}</p><ol>${al.songs.map(t=>`<li><button>${t}</button></li>`).join('')}</ol></div></div>`);
});
const audio=$('audio'),songButtons=[...document.querySelectorAll('#releases button')];
audio.onerror=()=>{audio.hidden=true;$('missing').hidden=false};
songButtons.forEach(b=>b.onclick=()=>{
 const t=b.textContent;
 songButtons.forEach(x=>x.setAttribute('aria-current',x===b));
 b.closest('.release>div').append($('player'));$('now').textContent=t;audio.hidden=false;$('missing').hidden=true;
 audio.src=`assets/audio/${slug(t)}.mp3`;
 $('yt').href='https://www.youtube.com/@radek1cihak/search?query='+encodeURIComponent(t);
 $('lyrics').textContent=LYRICS[t]||'Text brzy doplním.';
});
songButtons[0].click();
tabs($('crafts'),Object.keys(CRAFTS),i=>{
 $('shelf').innerHTML=Object.values(CRAFTS)[i].map(([f,n,m])=>`<figure><div class="pic"><img src="assets/images/${f}" alt="${n}"></div><figcaption><b>${n}</b>${m}</figcaption></figure>`).join('');
 $('shelf').querySelectorAll('img').forEach(img=>img.onerror=()=>img.replaceWith('Fotka brzy přibude'));
});
const btn=$('copy');btn.className='pill';
btn.onclick=()=>navigator.clipboard.writeText('rad.cihak@gmail.com').then(()=>btn.textContent='Zkopírováno',()=>btn.textContent='Nepovedlo se');
