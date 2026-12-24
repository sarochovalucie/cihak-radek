// Nahrávky: assets/audio/<název bez diakritiky>.mp3, např. tesim-se.mp3
// Texty písní: do LYRICS, mezi zpětné apostrofy
const LYRICS={'Těším se':``};
const ALBUMS=[
 {name:'Předposlední večeře',cover:'predposledni-vecere.png',playlistId:'OLAK5uy_kMPVLLmMniEY-r4QRlfEKsz_IyBQ4axQ4',url:'https://youtube.com/playlist?list=OLAK5uy_kMPVLLmMniEY-r4QRlfEKsz_IyBQ4axQ4&si=tborG8BJ15Av6mRO',note:'…ta večeře, kdy ještě všechno bylo v pořádku',
  songs:['Jsem','Bože, uhlídej nás před vrahy','Viva la Mort','Život','A ty ještě nespíš','Slavnost prapaměti','Marnosti','Post Ex','Zapomeneš','Zazděná','Město Paní','Maličké samičky','Matka noc','Předposlední večeře','Nesvatá trojice']},
 {name:'Hormonie',cover:'akvarel.png',playlistId:'OLAK5uy_klMD26xOdI5ampM3HNV7M-gLWhKfMZZPE',url:'https://youtube.com/playlist?list=OLAK5uy_klMD26xOdI5ampM3HNV7M-gLWhKfMZZPE&si=v_ElreB8noxCmSbA',note:'2022',
  songs:['Hormony','Člověčesvůj','Kacířská katarze','Minuta před spaním','Božstva a kulty','Uspokojení','Hou, hou, mami, tati','Už ne nikdy zpět','Tisíc lidí','Černá loď']}];
// Samostatné písně mimo alba, například: ['Název písně','Další písně']
const STANDALONE_SONGS=[
];
// FOTKY: nahraj soubor do assets/images/ a přidej řádek ['soubor.jpg','Název','materiál'],
const CRAFTS={
 'Dřevo':[
  ['drevo-1.png','Název díla','dřevo'],
  ['drevo-2.png','Název díla','dřevo'],
  ['drevo-3.png','Název díla','dřevo'],
  ['drevo-4.jpg','Název díla','materiál']],
 'Kov':[
  ['dymka-1.jpg','Název díla','materiál'],
  ['dymka-2.jpg','Název díla','materiál'],
  ['dymka-3.jpg','Název díla','materiál'],
  ['dymka-4.jpg','Název díla','materiál']],
 'Šperky':[
  ['sperk-cut.png','Název díla','materiál'],
  ['sperk-2.jpg','Název díla','materiál'],
  ['sperk-3.jpg','Název díla','materiál'],
  ['sperk-4.jpg','Název díla','materiál']],
 'Kámen':[
  ['keramika-1.jpg','Název díla','materiál'],
  ['keramika-2.jpg','Název díla','materiál'],
  ['keramika-3.jpg','Název díla','materiál'],
  ['keramika-4.jpg','Název díla','materiál']],
 'Další':[
  ['dalsi-1.jpg','Název díla','materiál'],
  ['dalsi-2.jpg','Název díla','materiál'],
  ['dalsi-3.jpg','Název díla','materiál'],
  ['dalsi-4.jpg','Název díla','materiál']]};

const $=id=>document.getElementById(id);
function tabs(box,names,show){
 names.forEach((n,i)=>{
  const b=document.createElement('button');b.className='pill';b.textContent=n;
  b.onclick=()=>{[...box.children].forEach(x=>x.setAttribute('aria-pressed',x===b));show(i)};
  box.append(b);
 });
 box.firstChild.click();
}
ALBUMS.forEach(al=>{
 $('releases').insertAdjacentHTML('beforeend',`<div class="release"><a class="album-cover" href="${al.url}" target="_blank" rel="noopener noreferrer"><img src="assets/images/${al.cover}" alt="Obal alba ${al.name} – otevřít album na YouTube"></a>
  <div><h3><a class="album-title" href="${al.url}" target="_blank" rel="noopener noreferrer">${al.name}</a></h3><p>${al.note}</p><ol>${al.songs.map(t=>`<li><button>${t}</button></li>`).join('')}</ol></div></div>`);
});
if(STANDALONE_SONGS.length){
 $('standalone-songs').innerHTML=`<h3>Samostatné písně</h3><ul class="standalone-list">${STANDALONE_SONGS.map(t=>`<li><button>${t}</button></li>`).join('')}</ul>`;
}else{
 $('standalone-songs').innerHTML='<h3>Samostatné písně</h3><p>Seznam brzy doplním.</p>';
}
const songButtons=[...document.querySelectorAll('#releases button')];
const standaloneButtons=[...document.querySelectorAll('#standalone-songs button')];
const allSongButtons=[...songButtons,...standaloneButtons];
let youtubePlayer,youtubeReady=false,pendingPlaylist,pendingPlay=false;
window.onYouTubeIframeAPIReady=()=>{
 youtubePlayer=new YT.Player('youtube-player',{
  width:240,height:240,
  playerVars:{playsinline:1,rel:0},
  events:{
   onReady:()=>{
    youtubeReady=true;
    if(pendingPlaylist){
     if(pendingPlay)youtubePlayer.loadPlaylist(pendingPlaylist);
     else youtubePlayer.cuePlaylist(pendingPlaylist);
    }
   },
   onError:()=>{$('youtube-error').hidden=false}
  }
 });
};
const youtubeApi=document.createElement('script');
youtubeApi.src='https://www.youtube.com/iframe_api';
youtubeApi.onerror=()=>{$('youtube-error').hidden=false};
document.head.append(youtubeApi);
function selectSong(b,play=true){
 const t=b.textContent;
 allSongButtons.forEach(x=>x.setAttribute('aria-current',x===b));
 $('player').hidden=false;
 if(b.closest('.release')){
  b.closest('.release').append($('player'));
 }else{
  $('standalone-songs').append($('player'));
 }
 $('now').textContent=t;
 const album=ALBUMS.find(al=>al.songs.includes(t));
 $('yt').href=album?album.url:'https://www.youtube.com/results?search_query='+encodeURIComponent(t);
 $('yt').textContent=album?'Otevřít album na YouTube':'Najít na YouTube';
 $('youtube-error').hidden=true;
 if(album){
  pendingPlaylist={listType:'playlist',list:album.playlistId,index:album.songs.indexOf(t)};
  pendingPlay=play;
  if(youtubeReady){
   if(play)youtubePlayer.loadPlaylist(pendingPlaylist);
   else youtubePlayer.cuePlaylist(pendingPlaylist);
  }
 }else{
  pendingPlaylist=undefined;
  pendingPlay=false;
  if(youtubeReady)youtubePlayer.stopVideo();
 }
 $('lyrics').textContent=LYRICS[t]||'Text brzy doplním.';
}
allSongButtons.forEach(b=>b.onclick=()=>selectSong(b));
tabs($('crafts'),Object.keys(CRAFTS),i=>{
 $('shelf').innerHTML=Object.values(CRAFTS)[i].map(([f,n,m])=>`<figure><div class="pic"><img src="assets/images/${f}" alt="${n}"></div><figcaption><b>${n}</b>${m}</figcaption></figure>`).join('');
 $('shelf').querySelectorAll('img').forEach(img=>img.onerror=()=>img.replaceWith('Fotka brzy přibude'));
});
const btn=$('copy');btn.className='pill';
btn.onclick=()=>navigator.clipboard.writeText('rad.cihak@gmail.com').then(()=>btn.textContent='Zkopírováno',()=>btn.textContent='Nepovedlo se');
