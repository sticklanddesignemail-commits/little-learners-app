(function(){
var COLORS=['#FFE600','#EE1160','#00AEEF','#8B2A8F','#F26B21','#7CC242','#0057A8','#E8202A','#00A651'];
var K='fill="none" stroke="#000" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"';
function head(fill,extra){return '<circle cx="50" cy="42" r="21" fill="'+fill+'" stroke="#000" stroke-width="5"/>'+(extra||'');}
function stickFace(){return '<circle cx="42" cy="36" r="3" fill="#000"/><circle cx="58" cy="36" r="3" fill="#000"/><circle cx="50" cy="46" r="6" fill="#FFE600" stroke="#000" stroke-width="4"/><path d="M38 54 Q50 62 62 54" '+K+'/>';}
function body(x1,x2){return '<path d="M50 63 L50 90 M'+x1+' 76 L'+x2+' 76 M50 90 L38 113 M50 90 L64 113" '+K+'/>';}
var APPNAME='The Land of Stick';
try{if(/^https?:/.test(location.protocol))throw 0;var mfo={name:APPNAME,short_name:'Land of Stick',display:'standalone',orientation:'any',background_color:'#0057A8',theme_color:'#0057A8',start_url:'.',icons:[]};
var lk=document.getElementById('mf');if(lk){lk.href='data:application/manifest+json;charset=utf-8,'+encodeURIComponent(JSON.stringify(mfo));}}catch(e){}
var IMG={"wagsgame": "assets/wagsgame.png", "stick": "assets/stick.png", "twig": "assets/twig.png", "big": "assets/big.png", "stretch": "assets/stretch.png", "wags": "assets/wags.png", "group": "assets/group.png", "tree": "assets/tree.png", "monster": "assets/monster.png", "jump": "assets/jump.png", "mosaic": "assets/mosaic.jpg", "mon1": "assets/mon1.png", "mon0": "assets/mon0.png", "cluster": "assets/cluster.png"};
/* warm the picture cache so cards never show up empty */
try{Object.keys(IMG).forEach(function(k){var im=new Image();im.src=IMG[k];});}catch(e){}
try{if(/^https?:/.test(location.protocol))throw 0;var ic=document.querySelectorAll('link[rel="apple-touch-icon"],link[rel="icon"]');
for(var _i=0;_i<ic.length;_i++){ic[_i].href=IMG.stick;}
var _l=document.getElementById('mf');if(_l){var _o=JSON.parse(decodeURIComponent(_l.href.split(',')[1]));_o.icons=[{src:'icons/icon-512.png',sizes:'512x512',type:'image/png',purpose:'any'}];_l.href='data:application/manifest+json;charset=utf-8,'+encodeURIComponent(JSON.stringify(_o));}
}catch(e){}
var TO=[0,202],TB=[421,566];
function IM(k){return '<img src="'+IMG[k]+'" alt="">';}
var ART={
stick:function(){return IM('stick');},
big:function(){return IM('big');},
stretch:function(){return IM('stretch');},
twig:function(){return IM('twig');},
wags:function(n){return '<img src="'+IMG.wags+'" alt="" style="filter:hue-rotate('+(n*47)+'deg)">';},
tree:function(){return '<svg viewBox="0 0 200 170" aria-hidden="true"><path d="M20 60 L70 52 L50 20 L96 40 L110 6 L130 42 L176 22 L160 62 L192 80 L150 96 L176 124 L120 112 L100 140 L84 112 L40 128 L56 96 L8 90Z" fill="#0057A8" stroke="#000" stroke-width="5" stroke-linejoin="round"/><ellipse cx="78" cy="70" rx="10" ry="18" fill="#FFE600" stroke="#000" stroke-width="5"/><ellipse cx="122" cy="70" rx="10" ry="18" fill="#FFE600" stroke="#000" stroke-width="5"/><path d="M70 104 Q100 118 130 100 Q100 112 70 104Z" fill="#EE1160" stroke="#000" stroke-width="4"/><path d="M86 130 L84 166 L116 166 L112 130Z" fill="#999" stroke="#000" stroke-width="5"/></svg>';}
};
var FRIENDS=[
{id:'stick',name:'Stick',line:'I have a yellow face! It glows so bright, it can light up a whole valley.'},
{id:'big',name:'Big Feet',line:'I have really big feet! They are great for hopping from cloud to cloud.'},
{id:'stretch',name:'Stretch',line:'My arms and legs stretch really far! I can pop bubbles all over the sky.'},
{id:'twig',name:'Twiggles',line:'I’m called “a brain” because I’m really smart. I love solving puzzles!'},
{id:'wags',name:'Wags',line:'Ruff! Ruff! I love to hop high in the sky. Tap me again!'}];
var SCENES=[
{title:'The Waterfall',text:'A gigantic waterfall is in the way. Who can float everyone safely down to the lake?',ans:'big',win:'Big Feet floated everyone down and they splashed safely into the lake!',
 art:'<rect width="400" height="200" fill="#0057A8"/><circle cx="330" cy="40" r="22" fill="#FFE600" stroke="#000" stroke-width="5"/><rect x="90" y="60" width="220" height="140" fill="#00AEEF"/><path d="M130 70v110M180 80v100M230 70v110M270 80v100" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M0 60h100v140H0zM300 60h100v140H300z" fill="#666" stroke="#000" stroke-width="6"/>'},
{title:'The Forest Dogs',text:'Snarling Forest Dogs are chasing the friends! Who can swing them up high, out of reach?',ans:'stretch',win:'Stretch swung everyone from tree to tree, high above the dogs!',
 art:'<rect width="400" height="200" fill="#fff"/><rect width="400" height="60" fill="#0057A8"/><path d="M60 0v150M340 0v150" stroke="#8B5A2B" stroke-width="22"/><path d="M20 70l40-60 40 60zM300 70l40-60 40 60z" fill="#006B3F" stroke="#000" stroke-width="5"/><g stroke="#000" stroke-width="5"><path d="M130 150l30-30 50 10 20 30-20 20h-60z" fill="#EE1160"/><path d="M250 160l30-26 40 6 14 24-14 14h-50z" fill="#00AEEF"/></g><path d="M130 150l8-4 6 8 8-8 6 8" stroke="#fff" stroke-width="3" fill="none"/>'},
{title:'The Dark Valley',text:'The sun has set and it is getting very dark. Who can light up the whole valley?',ans:'stick',win:'Stick’s bright yellow face lit up the entire valley. Everybody cheered!',
 art:'<rect width="400" height="200" fill="#10204a"/><circle cx="200" cy="170" r="120" fill="#FFE600" opacity=".35"/><path d="M0 170Q200 120 400 170V200H0Z" fill="#000"/><circle cx="200" cy="150" r="26" fill="#FFE600" stroke="#000" stroke-width="6"/>'},
{title:'Which Way Home?',text:'The friends need to find the way home to The Land of Stick. Who can figure it out?',ans:'twig',win:'Twiggles knew the sun sets in the West, so they headed for the setting sun!',
 art:'<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F26B21"/><stop offset="1" stop-color="#FFE600"/></linearGradient></defs><rect width="400" height="200" fill="url(#g)"/><circle cx="320" cy="130" r="34" fill="#FFE600" stroke="#000" stroke-width="6"/><path d="M0 150Q200 120 400 160V200H0Z" fill="#000"/>'}
];
var WRONG={stick:'Nice try! Stick shines bright, but is that what we need here?',big:'Big Feet is awesome, but try another friend!',stretch:'Stretch is super stretchy, but is that what we need?',twig:'Twiggles is smart, but this one needs a different skill!',wags:'Ruff! Wags is a great friend, but try someone else.'};
var DAY=function(){var d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
function ld(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function st_(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
var GIDS=['stretch','twig','wags','monster'];
var S={screen:'home',bhm:'pick',bci:'bp',bl:1,bcur:0,bres:null,gm:'pick',ci:'stretch',lv:1,step:0,done:false,wag:0,msg:'',pick:null,said:{},open:-1,hue:0,prog:{},kind:[],wishes:[],wmsg:'',music:true,sfx:true,voice:true,mv:.5,sv:.6,limit:0,bed:false,bs:1200,be:420,age:'3-5',playSec:0,gate:null,gateOk:false,pfrom:null,card:{deck:[],i:0,shown:false,np:0,pl:0,hands:[],end:false,again:false},conf:false,bedOk:'',byeWhy:'limit'};
(function(){var a=ld('stickSet',{});['music','sfx','bed','voice'].forEach(function(k){if(typeof a[k]==='boolean')S[k]=a[k];});['mv','sv'].forEach(function(k){if(typeof a[k]==='number')S[k]=Math.max(0,Math.min(1,a[k]));});['limit','bs','be'].forEach(function(k){if(typeof a[k]==='number')S[k]=a[k];});if(a.age==='3-5'||a.age==='5-7')S.age=a.age;
var s=ld('stickState',null);if(s&&typeof s==='object'){if(s.screen==='mosaic')s.screen='bh';if(['home','meet','bh','go','tree','talk','cards','game','wish'].indexOf(s.screen)>=0)S.screen=s.screen;if(['pick','lv','play','win'].indexOf(s.gm)>=0)S.gm=s.gm==='win'?'lv':s.gm;if(GIDS.indexOf(s.ci)>=0)S.ci=s.ci;if(s.lv>=1&&s.lv<=5)S.lv=s.lv|0;if(s.step>=0&&s.step<4)S.step=s.step|0;S.done=!!s.done;window.CS0=s.card;}
var p=ld('stickPlay',{});if(p.d===DAY()&&typeof p.s==='number')S.playSec=p.s;})();
function saveS(){st_('stickSet',{music:S.music,sfx:S.sfx,voice:S.voice,mv:S.mv,sv:S.sv,limit:S.limit,bed:S.bed,bs:S.bs,be:S.be,age:S.age});}
function saveState(){st_('stickState',{screen:S.screen==='parent'||S.screen==='bye'?'home':S.screen,gm:S.gm,ci:S.ci,lv:S.lv,step:S.step,done:S.done,card:S.card});}
function savePlay(){st_('stickPlay',{d:DAY(),s:S.playSec});}
var app=document.getElementById('app'),bk=document.getElementById('bk'),rt=document.getElementById('rt'),nx=document.getElementById('nx'),par=document.getElementById('par'),gt=document.getElementById('gt'),cd=document.getElementById('cd');
var bgm=document.getElementById('bgm'),dip=window.__bip||null,HOST=window;try{if(parent!==window&&parent.location.origin===location.origin){HOST=parent;dip=dip||parent.__bip||null;}}catch(e){HOST=window;}
/* ---- PWA install: one flow shared by the home card, the For grown-ups button and the help dialog ---- */
var IKD='stickInstDismiss',IKI='stickInstalled',INSTALLED=false,JUST=false;
try{INSTALLED=localStorage.getItem(IKI)==='1';}catch(e){}
function isIOS(){return /iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);}
function isIOSSafari(){var u=navigator.userAgent;return isIOS()&&/Safari/.test(u)&&!/CriOS|FxiOS|EdgiOS|OPiOS|GSA|FBAN|FBAV|Instagram|Line\//.test(u);}
function instDismissed(){try{var t=+localStorage.getItem(IKD);return !!t&&Date.now()-t<14*864e5;}catch(e){return false;}}
function instRefresh(closeHelp){if(closeHelp&&S.gate&&S.gate.help)closeGate();if(S.screen==='home'&&!S.gate)render(true);}
function instDone(){INSTALLED=true;JUST=true;dip=null;try{localStorage.setItem(IKI,'1');}catch(e){}instRefresh(true);}
function doInstall(){if(dip){var pr=dip;dip=null;try{pr.prompt();if(pr.userChoice&&pr.userChoice.then)pr.userChoice.then(function(c){if(c&&c.outcome==='accepted')instDone();else instRefresh();});}catch(x){instRefresh();}return;}S.gate={help:1};drawGate();updCtl();}
HOST.addEventListener('beforeinstallprompt',function(e){e.preventDefault();dip=e;if(INSTALLED){INSTALLED=false;JUST=false;try{localStorage.removeItem(IKI);}catch(x){}}instRefresh();});
HOST.addEventListener('appinstalled',instDone);
var PHONE='<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3" fill="#fff"/><path d="M12 7v6M9 11l3 3 3-3M10 18.5h4"/></svg>';
function instCard(){if(isStd())return '';
if(INSTALLED)return JUST?'<div class="ins ok wide" role="status"><b>&#10003; APP INSTALLED</b><span>Find The Land of Stick on your home screen.</span></div>':'';
if(instDismissed())return '';
return '<div class="ins wide"><button class="ix" data-a="instx" aria-label="Hide this for now">&times;</button><p>Install our app for a better experience!</p><button class="pink" data-a="inst" aria-label="Install app">'+PHONE+'INSTALL APP</button></div>';}
function iosGuide(){var sv=function(b){return '<svg viewBox="0 0 44 44" aria-hidden="true">'+b+'</svg>';},
saf=sv('<circle cx="22" cy="22" r="17" fill="#fff" stroke="#000" stroke-width="3"/><path d="M29 15l-5 10-10 4 5-10z" fill="#EE1160" stroke="#000" stroke-width="2.5" stroke-linejoin="round"/>'),
shr=sv('<rect x="4" y="4" width="36" height="36" rx="9" fill="#fff" stroke="#000" stroke-width="3"/><path d="M16 20h-2.5v14h17V20H28M22 28V9M16 15l6-6 6 6" fill="none" stroke="#0057A8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>'),
add=sv('<rect x="4" y="4" width="36" height="36" rx="9" fill="#fff" stroke="#000" stroke-width="3"/><path d="M22 13v18M13 22h18" stroke="#000" stroke-width="4" stroke-linecap="round"/>'),
rows=[[saf,'Open this page in <b>Safari</b>.'],[shr,'Tap the <b>Share</b> button (bottom of the screen on iPhone, top on iPad).'],[add,'Scroll down and tap <b>Add to Home Screen</b>.'],['<span class="addp">Add</span>','Tap <b>Add</b> in the top corner.']];
return (isIOSSafari()?'':'<p class="warn">This is not Safari. Copy this page&#8217;s link and open it in Safari first.</p>')+'<ol class="gd">'+rows.map(function(r,i){return '<li><span class="gn">'+(i+1)+'</span><span class="gi">'+r[0]+'</span><span>'+r[1]+'</span></li>';}).join('')+'</ol>';}
function applyAudio(){bgm.volume=Math.min(1,S.mv*.8);if(S.music&&S.mv>0)startM();else bgm.pause();}
function startM(){if(S.music&&S.mv>0&&bgm.paused&&!document.hidden){var pr=bgm.play();if(pr&&pr.catch)pr.catch(function(){});}}
bgm.volume=Math.min(1,S.mv*.8);
/* orientation: lock on first gesture (manifest and CSS rotate prompt are the other two layers) */
function lockOri(){try{var o=screen.orientation;if(o&&o.lock){o.lock('landscape').catch(function(){var de=document.documentElement,rq=de.requestFullscreen||de.webkitRequestFullscreen;if(rq){try{var p=rq.call(de);if(p&&p.then)p.then(function(){return o.lock('landscape');}).catch(function(){});}catch(e){}}});}}catch(e){}}
/* orientation is no longer locked: the app works in portrait and landscape */
try{if(/^https?:/.test(location.protocol))throw 0;var mf={name:'The Land of Stick',short_name:'Land of Stick',display:'standalone',orientation:'any',background_color:'#0057A8',theme_color:'#0057A8',start_url:location.href.split('#')[0]};var ml=document.createElement('link');ml.rel='manifest';ml.href=URL.createObjectURL(new Blob([JSON.stringify(mf)],{type:'application/manifest+json'}));document.head.appendChild(ml);}catch(e){}
function fit(){document.documentElement.style.setProperty('--vh',(window.innerHeight*.01)+'px');}
window.addEventListener('resize',fit);window.addEventListener('orientationchange',function(){setTimeout(fit,200);});fit();
/* background / interruption */
document.addEventListener('visibilitychange',function(){if(document.hidden){if(S.screen==='bh'&&S.bhm==='play')BH.pause();else if(S.screen==='game'&&S.gm==='play'&&S.ci==='twig'){if(S.tqm==='quest')TQ.pause();else MM.pause();}else if(S.screen==='game'&&S.gm==='play'&&S.ci==='wags')SH.pause();else if(S.screen==='game'&&S.gm==='play'&&S.ci==='big')BF.pause();else if(S.screen==='sb'&&S.sbm==='play')SB.pause();else stopGame();saveState();savePlay();bgm.pause();}else{startM();if(S.screen==='game'&&S.gm==='play'&&S.ci!=='twig'&&S.ci!=='wags')render(true);else if(S.screen==='bh'&&S.bhm==='play')BH.resume();}});
window.addEventListener('pagehide',function(){saveState();savePlay();});
/* session limit, bedtime, countdown */
function inWin(m){return S.bs>S.be?(m>=S.bs||m<S.be):(m>=S.bs&&m<S.be);}
function showCd(rem){if(rem<=0){cd.hidden=true;return;}var f=Math.max(0,Math.min(1,rem/120)),mins=Math.ceil(rem/60),t=rem<=30?'Almost done!':mins+(mins===1?' more minute':' more minutes');cd.innerHTML='<svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="15" fill="#fff" stroke="#000" stroke-width="3"/><circle cx="17" cy="17" r="8" fill="none" stroke="#EE1160" stroke-width="16" stroke-dasharray="'+(f*50.27).toFixed(1)+' 50.27" transform="rotate(-90 17 17)"/><circle cx="17" cy="17" r="15" fill="none" stroke="#000" stroke-width="3"/></svg><span>'+t+'</span>';cd.hidden=false;}
setInterval(function(){if(document.hidden)return;var n=new Date(),m=n.getHours()*60+n.getMinutes(),act=S.screen!=='bye'&&S.screen!=='parent';
if(act){S.playSec++;if(S.playSec%10===0)savePlay();}
var lock=null;if(S.bed&&S.bedOk!==DAY()&&inWin(m))lock='bed';else if(S.limit>0&&S.playSec>=S.limit*60)lock='limit';
if(lock&&act){S.byeWhy=lock;S.gate=null;gt.hidden=true;S.screen='bye';render();return;}
showCd(S.limit>0&&act&&!S.gate?S.limit*60-S.playSec:0);},1000);
/* parent gate */
function mkQ(){}
function isStd(){try{return (window.matchMedia&&window.matchMedia('(display-mode: standalone)').matches)||navigator.standalone===true;}catch(e){return false;}}
function dlCopy(){var note=document.getElementById('gnote');function save(txt){try{var b=new Blob([txt],{type:'text/html'}),a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='The-Land-of-Stick.html';a.rel='noopener';document.body.appendChild(a);a.click();setTimeout(function(){try{URL.revokeObjectURL(a.href);a.remove();}catch(e){}},3000);if(note)note.textContent='Saving... look in your Downloads folder or the Files app, then tap the file to play.';}catch(e){if(note)note.textContent='Sorry, this browser would not save a copy. Try Add to Home Screen instead.';}}
function fb(){save('<!DOCTYPE html>\n'+document.documentElement.outerHTML);}
try{if(/^https?:/.test(location.protocol)){fetch(location.href.split('#')[0]).then(function(r){if(!r.ok)throw 0;return r.text();}).then(save).catch(fb);return;}}catch(e){}fb();}
function doShare(){var u=location.origin+'/',note=document.getElementById('gnote');try{if(navigator.share){navigator.share({title:'The Land of Stick',text:'Play The Land of Stick with me!',url:u}).catch(function(){});return;}}catch(e){}try{navigator.clipboard.writeText(u).then(function(){if(note)note.textContent='Link copied! Paste it into a message to your phone.';});}catch(e){if(note)note.textContent=u;}}
function helpHTML(){var ios=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1),an=/Android/i.test(navigator.userAgent),web=/^https?:/.test(location.protocol);
var steps=ios?iosGuide():an?'<ol><li>Open this page in <b>Chrome</b>.</li><li>Tap the <b>menu</b> (three dots).</li><li>Tap <b>Install app</b> or <b>Add to Home screen</b>.</li></ol>':'<ol><li><b>iPhone or iPad:</b> open in Safari, tap Share, then Add to Home Screen.</li><li><b>Android:</b> open in Chrome, tap the menu, then Install app.</li></ol>';
return '<div class="pn" role="dialog" aria-label="Get the app on your phone"><h2>Get the app on your phone</h2><p>Put The Land of Stick on your home screen so it opens like a real app.</p>'+(dip?'<div class="stack"><button class="pink" data-g="install">&#128242; Install now</button></div>':'')+steps+'<div class="stack">'+(web?'<button data-g="share">&#128279; '+(navigator.share?'Send the link to my phone':'Copy the link')+'</button>':'')+'</div><p class="note" id="gnote"></p><button class="pink" data-g="x" style="margin-top:6px">OK</button></div>';}
function drawGate(){if(S.gate.help){gt.innerHTML=helpHTML();gt.hidden=false;return;}
var a=6+Math.floor(Math.random()*5),b=6+Math.floor(Math.random()*4),ans=a*b,o=[ans],offs=[-12,-10,-8,-6,-4,-3,-2,2,3,4,6,8,10,12];while(o.length<4){var d=ans+offs[Math.floor(Math.random()*offs.length)];if(d>0&&o.indexOf(d)<0)o.push(d);}o.sort(function(){return Math.random()-.5;});S.gate.ans=ans;
var sun='<svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="9" fill="#FFE600" stroke="#000" stroke-width="3"/><path d="M22 4v6M22 34v6M4 22h6M34 22h6M9 9l4 4M31 31l4 4M35 9l-4 4M13 31l-4 4" stroke="#000" stroke-width="3" stroke-linecap="round"/></svg>';
gt.innerHTML='<div class="pn" role="dialog" aria-label="Grown-ups only"><h2>Grown-ups only</h2><p id="gh">Hold the sun for 1 second, then slide it all the way to the moon.</p><div class="trk" id="trk"><div class="kn" id="kn" role="slider" tabindex="0" aria-label="Hold, then slide to the moon">'+sun+'</div><div class="moonT"></div></div><p class="or">Or answer this: <b>'+a+' &times; '+b+' = ?</b></p><div class="go4">'+o.map(function(n){return '<button data-ans="'+n+'">'+n+'</button>';}).join('')+'</div><button data-g="x" style="margin-top:8px">Cancel</button></div>';gt.hidden=false;
var kn=document.getElementById('kn'),trk=document.getElementById('trk'),gh=document.getElementById('gh'),tm=0,ready=false,drag=false,done=false,pid=null;
function reset(){clearTimeout(tm);ready=false;drag=false;pid=null;kn.classList.remove('ready','fill');kn.style.left='0px';gh.textContent='Hold the sun for 1 second, then slide it all the way to the moon.';}
['contextmenu','selectstart','dragstart'].forEach(function(n){kn.addEventListener(n,function(e){e.preventDefault();});});
['touchstart','touchmove'].forEach(function(n){kn.addEventListener(n,function(e){e.preventDefault();},{passive:false});});
kn.addEventListener('pointerdown',function(e){if(done||drag)return;e.preventDefault();try{kn.setPointerCapture(e.pointerId);}catch(x){}pid=e.pointerId;drag=true;kn.classList.add('fill');tm=setTimeout(function(){ready=true;kn.classList.remove('fill');kn.classList.add('ready');gh.textContent='Now slide it to the moon!';beep(660,.08);try{if(navigator.vibrate)navigator.vibrate(30);}catch(x){}},1000);});
kn.addEventListener('pointermove',function(e){if(!drag||!ready||done||e.pointerId!==pid)return;var r=trk.getBoundingClientRect(),mx=r.width-kn.offsetWidth-10,x=Math.max(0,Math.min(mx,e.clientX-r.left-kn.offsetWidth/2));kn.style.left=x+'px';if(x>=mx-6){done=true;var cb=S.gate&&S.gate.cb;S.gateOk=true;closeGate();if(cb)cb();}});
['pointerup','pointercancel'].forEach(function(n){kn.addEventListener(n,function(e){if(!done&&e.pointerId===pid)reset();});});}
function openGate(cb){S.gate={cb:cb};drawGate();updCtl();}
function closeGate(){S.gate=null;gt.hidden=true;gt.innerHTML='';updCtl();}
gt.addEventListener('click',function(e){var b=e.target.closest('[data-g],[data-ans]');if(!b||!S.gate)return;var g=b.getAttribute('data-g');
if(g==='x'){closeGate();return;}
if(g==='install'){closeGate();doInstall();return;}
if(g==='dl'){dlCopy();return;}
if(g==='share'){doShare();return;}
var an=b.getAttribute('data-ans');if(an!==null&&!S.gate.help){if(+an===S.gate.ans){var cb=S.gate.cb;S.gateOk=true;closeGate();if(cb)cb();}else{beep(200,.2);var pn=gt.querySelector('.pn');if(pn)pn.classList.add('shake');setTimeout(function(){if(S.gate&&!S.gate.help)drawGate();},380);}}});

var app=document.getElementById('app');
try{S.wishes=JSON.parse(localStorage.getItem('stickWishes')||'[]').filter(function(w){return w&&typeof w.t==='string';}).slice(-12);}catch(e){}
function saveW(){try{localStorage.setItem('stickWishes',JSON.stringify(S.wishes));}catch(e){}}
function wl(){if(!S.wishes.length)return '';return '<div style="margin:8px 0">'+S.wishes.map(function(w,i){return '<div class="bubble" style="display:flex;align-items:center;gap:8px;justify-content:space-between;text-align:left;margin:6px auto"><span>'+esc(w.t)+'</span><button data-a="delwish" data-i="'+i+'" aria-label="Remove this wish" style="min-height:44px;margin:0;padding:2px 12px">&#10005;</button></div>';}).join('')+'</div>';}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
var TREEI={x:0};
var WIS=['You are lucky to be just who you are.','Being different is what makes you special.','Kind words are like sunshine. They make everyone glow.','Mistakes help us learn. Try again with a smile.','A good friend listens with their heart.','Be brave, and ask for help when you need it. Everyone does.','Share something today and watch two smiles grow.','Every friend has a special power. What is yours?','Take a deep breath. Slow and calm makes a strong heart.','When you help others, you help the whole forest.'];
var QS=['What is one thing you are really good at?','Stick, Big Feet, Stretch and Twiggles all wished to be like everyone else. Have you ever felt that way?','What makes you different from your friends? Why is that a good thing?','Which friend do you like best, and why?','How can you help a friend who feels left out?','What is one kind thing you can do for someone today?'];
var KIND=['Give someone a hug','Say thank you to someone','Share a toy or a snack','Tell a friend what you like about them','Help tidy up','Invite someone new to play'];
var POS=[[60,335],[110,255],[175,240],[255,240],[330,285],[375,350],[345,425],[95,395],[150,360],[310,365],[150,445],[310,450]];
var KPOS=[[110,300],[330,330],[230,290],[75,430],[290,400],[195,425],[140,410],[365,395]];
try{S.kind=JSON.parse(localStorage.getItem('stickKind')||'[]').filter(Number.isInteger);}catch(e){S.kind=[];}
function saveK(){try{localStorage.setItem('stickKind',JSON.stringify(S.kind));}catch(e){}}
function rnd(a){return a[Math.floor(Math.random()*a.length)];}
try{S.prog=JSON.parse(localStorage.getItem('stickProg')||'{}')||{};}catch(e){S.prog={};}
try{S.bprog=JSON.parse(localStorage.getItem('stickBProg')||'{}')||{};}catch(e){S.bprog={};}
function saveBP(){try{localStorage.setItem('stickBProg',JSON.stringify(S.bprog));}catch(e){}}
function saveP(){try{localStorage.setItem('stickProg',JSON.stringify(S.prog));}catch(e){}}
function stars(n){var s='';for(var i=0;i<3;i++)s+='<svg style="width:28px;height:28px;display:inline-block" width="28" height="28" viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<n?'#FFE600':'#ddd')+'" stroke="#000" stroke-width="2"/></svg>';return '<span role="img" aria-label="'+n+' of 3 stars">'+s+'</span>';}
var RESP=[
[/hurt myself|kill|\bdie\b|suicid|hate myself|abuse|hits me|touches me|disappear/i,['That sounds like a very heavy feeling, and I am glad you told me. Please tell a grown-up you trust right now, like a parent, a teacher or a counselor. They can help, and you deserve help.'],''],
[/different|like (everyone|others|them)|taller|bigger|smaller|shorter|skinny|fat\b|ugly|normal|fit in|weird|yellow|stronger|faster/i,['Stretch has stretchy arms, Big Feet has big feet, Twiggles is super smart and Stick has a glowing yellow face. They each wished to be like everyone else, and then learned that being different is what makes them special. So are you.','I was once unsure about my blue face too. Now I know I am lucky to be just who I am, and so are you.'],'Today, tell yourself one thing you like about being you.'],
[/friend|lonely|alone|play with|invite|bully|nobody|share/i,['A good friend listens with their heart, and you can be that friend. Every friend you have began as someone new.','Friends can be found in surprising places, like a stick person who found a giant in a forest.'],'Today, say hello to someone new or invite someone to play.'],
[/sad|scared|afraid|worried|nervous|angry|\bmad\b|nightmare|cry/i,['It is okay to have big feelings. Even brave friends feel scared sometimes, and feelings pass like clouds.','Thank you for telling me. Big feelings are easier when we share them.'],'Try three slow breaths, and tell a grown-up you trust how you feel.'],
[/feels? better|gets? better|better soon|everyone|world|peace|help|poor|homeless|sick|kind|love/i,['What a kind wish! A caring heart makes the whole forest glow.','Wishing good things for others is one of the wisest wishes of all.'],'Do one kind thing today, big or small, like making a card for someone who needs a smile.'],
[/mom|mum|mama|dad|papa|grandma|grandpa|brother|sister|baby|family|auntie|uncle/i,['Families are like roots: they help us stand tall, even when the wind blows.','The people who love us are the greatest treasure in the forest.'],'Give them a big hug and tell them one thing you love about them.'],
[/dog|puppy|cat|kitten|\bpet\b|bunny|fish|bird|horse|wags/i,['Animals make wonderful friends. Wags would say ruff ruff!','Pets teach us to be gentle, and to be happy with simple things like a walk in the sun.'],'Be gentle with animals today, and say hello kindly to any you meet.'],
[/school|learn|read|math|smart|test|teacher|write|draw|spell|homework|brain/i,['Twiggles is called a brain because she keeps learning, and she makes mistakes too. Every mistake teaches your brain something new.','Learning is like a map: every step shows you more of the forest.'],'Pick one small thing to practice for five minutes today.'],
[/\bwin\b|\bbest\b|first|champion|trophy|race|score/i,['Trying your best is the real winning, and cheering for others makes you a champion too.','Big Feet floats, Stretch swings, Stick glows: everyone wins in their own way.'],'Give a friend a high five and say well done.'],
[/fly|superpower|magic|dragon|dinosaur|unicorn|space|rocket|princess|superhero|monster|robot|castle|mermaid/i,['What a wonderful imagination! The Land of Stick grew from imagination just like that.','Stories begin with a wish like yours. Even a Monster from the North began as an idea.'],'Draw it or tell a story about it. You could even write your own stick book!'],
[/toy|game|candy|ice cream|pizza|cake|chocolate|bike|phone|tablet|money|present|gift|lego|doll|\bcar\b|ball/i,['Fun things can bring a smile. The best treasures grow bigger when we share them.','It is nice to wish for fun things. Waiting and helping others makes them feel even better.'],'Share something with someone today, or ask a grown-up how you could earn something special by helping.']
];
function reply(v){for(var i=0;i<RESP.length;i++){if(RESP[i][0].test(v)){var s=rnd(RESP[i][1]);return i===0?s:s+' '+RESP[i][2]+' Your wish now hangs on my branches.';}}return rnd(WIS)+' Your special powers can help your wish come true. What is one small step you can take today? '+rnd(KIND)+'. Your wish now hangs on my branches.';}
function treeSvg(extra,style){return '<svg viewBox="0 0 '+TB[0]+' '+TB[1]+'" style="'+style+'" role="img" aria-label="The Wishing Tree"><image href="'+IMG.tree+'" width="'+TB[0]+'" height="'+TB[1]+'"/>'+extra+'</svg>';}
function orn(){var s='';S.wishes.forEach(function(w,i){var q=POS[i%POS.length];s+='<circle cx="'+(q[0]-TO[0])+'" cy="'+(q[1]-TO[1])+'" r="13" fill="'+w.c+'" stroke="#000" stroke-width="4"/>';});S.kind.forEach(function(k,i){var q=KPOS[i%KPOS.length];s+='<path transform="translate('+(q[0]-TO[0])+','+(q[1]-TO[1])+') scale(1.1)" d="M0,-5C-10,-18 -26,-3 0,18C26,-3 10,-18 0,-5Z" fill="#EE1160" stroke="#000" stroke-width="3.5"/>';});return s;}
var G={};
var GN={stick:['Stick\u2019s Skateboard','Ride, jump and collect stars across 30 skateboard levels!'],big:['Big Feet\u2019s Waterfall Adventure','Float down the giant waterfall on Big Feet\u2019s enormous feet. Steer, kick the logs and collect the stars!'],stretch:['Bubble Pop','Pop the bubbles with your stretchy arm. Reach and pop them all!'],twig:['Memory Match','Flip two cards. Find the matching pair!'],wags:['Wags: Sky Jump','Wags jumps up through the pine forest by himself. Tap left or right to steer him onto the branches, collect stars and climb to the top across 30 levels!'],monster:['Pass the Monster of the North','Hold to float the Balloon Heads up high. Rise when his mouth opens!']};
var WINT={stretch:'You popped every bubble with your stretchy arm!',twig:'What a great memory you have!',wags:'Ruff ruff! You jumped all the way up the forest!',monster:'The Balloon Heads floated you safely past the Monster of the North!'};
var GAMES={};var LVN=['Easy Peasy','Getting Good','Tricky','Super Tricky','Champion'];
function stopGame(){if(G.raf){cancelAnimationFrame(G.raf);G.raf=0;}try{BH.stop();}catch(e){}try{MM.stop();}catch(e){}try{TQ.stop();}catch(e){}try{SH.stop();}catch(e){}try{SB.stop();}catch(e){}try{BF.stop();}catch(e){}}
function beep(f,d){if(!S.sfx||S.sv<=0)return;try{var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());var o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.value=.14*S.sv;o.connect(g);g.connect(A.destination);o.start();o.frequency.linearRampToValueAtTime(f*1.4,A.currentTime+d);o.stop(A.currentTime+d);}catch(e){}}
GAMES.stretch=function(c,o,lv){var N=6+lv*2,i=0,ar=0,arT=0,hold=0,shake=0,t=0,bs=[],msg='',mt=0,g={score:0,max:6+lv*2};
function nb(){bs=[];for(var q=0;q<N;q++)bs.push({x:170+Math.random()*560,y:70+Math.random()*250,r:24+Math.random()*10,c:COLORS[q%COLORS.length],p:0});}
nb();
g.move=function(x,y){arT=Math.max(0,Math.min(430,x-110));};
g.down=function(x,y){if(typeof x==='number')g.move(x,y);hold=1;};
g.up=function(){hold=0;};
g.u=function(k){t+=k;if(hold)ar+=(arT-ar)*.32*k;
 if(shake>0){shake-=k;if(shake<=0)ar=0;}
 var tip=110+ar;
 bs.forEach(function(b){if(b.p)return;if(Math.hypot(tip-b.x,232-b.y)<b.r+16&&ar>10){b.p=1;i++;g.score=i;o.beep(520+i*40,.14);msg='Pop!';mt=40;}});
 var left=bs.filter(function(b){return !b.p;}).length;if(!left&&!g.win){g.win=1;}
 if(mt>0)mt-=k;};
g.d=function(){c.fillStyle='#0057A8';c.fillRect(0,0,800,450);
 var gr=c.createLinearGradient(0,300,0,450);gr.addColorStop(0,'#7CC242');gr.addColorStop(1,'#3f8f2a');c.fillStyle=gr;c.fillRect(0,300,800,150);c.fillStyle='#000';c.fillRect(0,296,800,8);
 for(var q=0;q<5;q++){var cx=((q*200-t*.25)%1100+1100)%1100-120;c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.ellipse(cx,64+(q%2)*52,52,20,0,0,7);c.fill();c.stroke();}
 bs.forEach(function(b){if(b.p)return;var wob=Math.sin(t/16+b.x)*5;c.globalAlpha=.85;c.fillStyle=b.c;c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.arc(b.x,b.y+wob,b.r,0,7);c.fill();c.stroke();c.globalAlpha=1;c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(b.x-b.r*.32,b.y+wob-b.r*.34,b.r*.24,0,7);c.fill();});
 var hx=110,hy=232,sh=shake>0?Math.sin(t*.9)*9:0,tip=hx+ar+sh;
 o.spr('stretch',hx+sh,hy,115);
 if(ar>2){c.strokeStyle='#FFE600';c.lineWidth=13;c.lineCap='round';c.beginPath();c.moveTo(hx+30+sh,hy-10);c.quadraticCurveTo(hx+30+ar*.5+sh,hy-30-ar*.08,tip,hy-14);c.stroke();c.strokeStyle='#000';c.lineWidth=4;c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(tip,hy-14,12,0,7);c.fill();c.strokeStyle='#000';c.lineWidth=4;c.stroke();}
 if(msg)o.tx(msg,400,96,40,'center');o.tx(i+' / '+N,20,44,32);};
return g;};
GAMES.monster=function(c,o,lv){var D=0,y=200,vy=0,hold=0,inv=0,msg='',mt=0,t=0,s=0,sp=2.6+lv*.4,L=Math.round(2000*(2.6+lv*.4)),CY=160-lv*14,MXS=[],pk=[],g={score:0,max:0},i;
for(i=1100;i<L-700;i+=1000-lv*60)MXS.push(i);
function nm(){var m0=MXS[0];MXS.forEach(function(m){if(Math.abs(m-D)<Math.abs(m0-D))m0=m;});return m0;}
for(i=0;i<Math.floor((L-500)/140);i++)pk.push({x:350+i*140,sy:60+((i*97)%260),c:COLORS[i%COLORS.length],t:0});
g.max=pk.length;g.down=function(){hold=1;};g.up=function(){hold=0;};
g.u=function(k){t+=k;if(!g.win)D+=sp*k;vy+=.32*k;if(hold)vy-=.75*k;vy=Math.max(-4,Math.min(4,vy));y+=vy*k;if(y<5){y=5;vy=0;}if(y>280){y=280;vy=-1.5;}
if(inv>0)inv-=k;if(mt>0)mt-=k;var MX=nm(),open=(t%CY)<CY*.55,dx=Math.abs(MX-D);
if(inv<=0&&dx<150&&((open&&y+170>255)||y+170>340)){inv=90;vy=-7;mt=70;msg='Gulp! Whoops!';o.beep(200,.25);}
pk.forEach(function(q){if(!q.t&&Math.abs(q.x-D)<50&&Math.abs(q.sy-(y+60))<60){q.t=1;s++;g.score=s;o.beep(500+s*40,.1);}});
if(D>=L&&!g.win){g.win=1;}};
g.d=function(){c.fillStyle='#00AEEF';c.fillRect(0,0,800,450);c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=4;for(var i=0;i<5;i++){var cx=((i*260-D*.3)%1300+1300)%1300-150;c.beginPath();c.ellipse(cx,70+(i%2)*60,60,24,0,0,7);c.fill();c.stroke();}
c.fillStyle='#006B3F';for(i=0;i<12;i++){var tx0=((i*130-D*.7)%1560+1560)%1560-100;c.beginPath();c.moveTo(tx0-50,452);c.lineTo(tx0,370);c.lineTo(tx0+50,452);c.closePath();c.fill();c.stroke();}
var MX=nm(),open=(t%CY)<CY*.55,dx=Math.abs(MX-D);MXS.forEach(function(m){var sx=m-D+200;if(sx>-200&&sx<1000)o.spr(open?'mon1':'mon0',sx,458,210);});
if(dx<700&&D<MX+200)o.tx('The Monster from the North!',400,84,32,'center');
if(dx<450&&D<MX&&inv<=0)o.tx('Hold to float UP!',400,130,34,'center');
pk.forEach(function(q){if(q.t)return;var px=q.x-D+200;if(px>-40&&px<840)o.B(px,q.sy+Math.sin(t/12+q.x)*5,q.c,1);});
if(inv>0&&Math.floor(inv/6)%2)c.globalAlpha=.4;o.spr('cluster',200,y+170+Math.sin(t/20)*4,170);c.globalAlpha=1;
if(mt>0)o.tx(msg,400,210,40,'center');if(g.win)o.tx(D>=L?'You passed the Monster!':'Time is up!',400,210,40,'center');
o.B(30,34,'#EE1160',.8);o.tx('x '+s,56,46,30);c.fillStyle='#fff';c.lineWidth=4;c.fillRect(320,22,320,14);c.strokeRect(320,22,320,14);c.fillStyle='#EE1160';c.fillRect(320,22,320*Math.min(1,D/L),14);c.fillStyle='#0b3d91';MXS.forEach(function(m){c.beginPath();c.arc(320+320*m/L,29,7,0,7);c.fill();c.stroke();});};return g;};
/* ===================== BALLOON HEAD MINI-GAMES ===================== */
var BH=(function(){
var W=800,H=450,NL=120,TAU=6.2832;
var WORLDS=['Sunny Meadow','Candy Hills','Cloud Castle','Rainbow Bridge','Giggle Beach','Starry Night','Jelly Jungle','Snowy Peaks','Party Town','Lollipop Lava','Space Fiesta','Grand Finale'];
var PAL=['#FFE600','#EE1A8C','#29B0E6','#8B2A8F','#EE3A2A','#5DB846'];
var PALX=['#FFE600','#EE1A8C','#29B0E6','#8B2A8F','#EE3A2A','#5DB846','#168A8A','#0F75BC','#8DC63F','#EE1560'];
var ASP=[1.1,.88,1.22,1.12,.8,.86];
var FOK=['happy','wink','wow','silly','sleepy','cool','love'];
var FDECOY=['meh','worried','angry'];
var CMF=['happy','love','wow','silly','cool','wink'];
var R={raf:0,cv:null,g:null,c:null,last:0,endT:0,cb:null,intro:0,info:null,hs:[]};
function rnd(a,b){return a+Math.random()*(b-a);}
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1));}
function pick(a){return a[Math.floor(Math.random()*a.length)];}
function shuffle(a){for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function seeded(n){var s=(n*2654435761)%4294967296;return function(){s=(s*1664525+1013904223)%4294967296;return s/4294967296;};}
function isEasy(){return S.age==='3-5';}
/* ---------- sound ---------- */
function ac(){try{var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state==='suspended'&&A.resume)A.resume();return A;}catch(e){return null;}}
function tone(f,d,type,vol,to,delay){if(!S.sfx||S.sv<=0)return;var A=ac();if(!A)return;try{var t0=A.currentTime+(delay||0),o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.001,(vol||.2)*S.sv),t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+d+.03);}catch(e){}}
function noise(d,vol){if(!S.sfx||S.sv<=0)return;var A=ac();if(!A)return;try{var n=Math.floor(A.sampleRate*d),b=A.createBuffer(1,n,A.sampleRate),da=b.getChannelData(0);for(var i=0;i<n;i++)da[i]=(Math.random()*2-1)*(1-i/n);var s=A.createBufferSource(),g=A.createGain(),f=A.createBiquadFilter();f.type='highpass';f.frequency.value=1400;g.gain.value=(vol||.2)*S.sv;s.buffer=b;s.connect(f);f.connect(g);g.connect(A.destination);s.start();}catch(e){}}
var SND={
pop:function(p){p=p||0;tone(420+p*45,.13,'sine',.28,110);noise(.08,.22);},
star:function(){tone(784,.12,'triangle',.22,0,0);tone(1175,.12,'triangle',.22,0,.09);tone(1568,.2,'triangle',.22,0,.18);},
heart:function(){tone(523,.14,'sine',.25,0,0);tone(659,.14,'sine',.25,0,.1);tone(784,.22,'sine',.25,0,.2);},
clock:function(){tone(900,.07,'square',.1);tone(700,.09,'square',.1,0,.12);tone(500,.25,'sine',.2,250,.24);},
rainbow:function(){for(var i=0;i<6;i++)tone(400+i*120,.12,'triangle',.2,0,i*.05);noise(.3,.18);},
crack:function(){tone(220,.06,'square',.12);noise(.05,.2);},
bad:function(){tone(190,.22,'sawtooth',.14,110);},
good:function(){tone(660,.09,'sine',.24,0,0);tone(880,.13,'sine',.24,0,.08);},
swap:function(){tone(380,.07,'sine',.18,560);},
tap:function(){tone(520,.05,'sine',.15);},
match:function(c){c=Math.min(c||1,8);tone(500+c*70,.14,'triangle',.24,700+c*80);noise(.07,.15);},
combo:function(c){tone(500+Math.min(c,12)*55,.1,'triangle',.22,0,0);tone(750+Math.min(c,12)*55,.14,'triangle',.22,0,.07);},
win:function(){var n=[523,659,784,1047,784,1047,1319];for(var i=0;i<n.length;i++)tone(n[i],.2,'triangle',.26,0,i*.11);},
lose:function(){tone(440,.25,'sine',.22,0,0);tone(370,.25,'sine',.22,0,.22);tone(300,.4,'sine',.22,200,.44);},
go:function(){tone(440,.1,'triangle',.2);tone(660,.14,'triangle',.2,0,.1);}
};
/* ---------- drawing ---------- */
function tx(c,s,x,y,sz,al,col){c.font='700 '+sz+'px Advert,Trebuchet MS,Verdana,sans-serif';c.textAlign=al||'center';c.textBaseline='alphabetic';c.lineJoin='round';var dk=(col==='#000'||col==='#555');if(!dk){c.lineWidth=Math.max(4,sz*.2);c.strokeStyle='#000';c.strokeText(s,x,y);}c.fillStyle=col||'#fff';c.fillText(s,x,y);}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function heartP(c,x,y,s){c.beginPath();c.moveTo(x,y+s*.9);c.bezierCurveTo(x-s*1.4,y-s*.1,x-s*.7,y-s*1.2,x,y-s*.4);c.bezierCurveTo(x+s*.7,y-s*1.2,x+s*1.4,y-s*.1,x,y+s*.9);c.closePath();}
function starP(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad);}c.closePath();}
function heart(c,x,y,s,col,on){c.fillStyle=on===false?'rgba(255,255,255,.35)':col;c.strokeStyle='#000';c.lineWidth=3;heartP(c,x,y,s);c.fill();c.stroke();}
function star(c,x,y,r,col){c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=Math.max(2,r*.16);c.lineJoin='round';starP(c,x,y,r);c.fill();c.stroke();}
function hearts(c,xr,y,n,max,s){for(var i=0;i<max;i++)heart(c,xr-(max-1-i)*(s*2.5),y,s,'#EE1160',i<n);}
/* Original Balloon Head style (from the book's mosaic): flat colour egg, thick black outline,
   two small oval eyes, a ring nose and one wide curved smile. Every expression is built from those parts. */
function face(c,x,y,r,e,asp){
 asp=asp||1;var rx=r*asp,ry=r*1.12,lw=Math.max(2.4,r*.12);
 c.lineCap='round';c.lineJoin='round';c.strokeStyle='#000';c.fillStyle='#000';c.lineWidth=lw;
 var ex=rx*.42,ey=y-ry*.5,nx=x,ny=y-ry*.1,nrx=rx*.29,nry=ry*.3;
 function eye(px,py,w,h,rot){c.beginPath();c.ellipse(px,py,w,h,rot||0,0,TAU);c.fill();}
 function ring(k,dy){c.beginPath();c.ellipse(nx,ny+(dy||0),nrx*k,nry*k,0,0,TAU);c.stroke();}
 function mouth(w,d,yy,tilt){c.beginPath();c.moveTo(x-w,yy-(tilt||0));c.quadraticCurveTo(x,yy+d*2,x+w,yy+(tilt||0));c.stroke();}
 var ew=rx*.1,eh=ry*.065,my=y+ry*.42;
 switch(e){
 case 'none':return;
 case 'wink':eye(x-ex,ey,ew,eh);c.beginPath();c.moveTo(x+ex-ew*1.5,ey);c.lineTo(x+ex+ew*1.5,ey);c.stroke();ring(1);mouth(rx*.6,ry*.2,my);break;
 case 'wow':eye(x-ex,ey,ew*1.3,eh*1.5);eye(x+ex,ey,ew*1.3,eh*1.5);ring(1.35,ry*.12);break;
 case 'silly':eye(x-ex,ey,ew*1.5,eh*1.6);eye(x+ex,ey,ew*.9,eh*.9);ring(1);mouth(rx*.6,ry*.2,my,ry*.12);break;
 case 'sleepy':[-1,1].forEach(function(sd){c.beginPath();c.ellipse(x+sd*ex,ey-eh*.6,ew*1.1,eh*1.5,0,.15*Math.PI,.85*Math.PI);c.stroke();});ring(.7);mouth(rx*.3,ry*.08,my);break;
 case 'cool':eye(x-ex,ey,ew*1.2,eh*1.3);eye(x+ex,ey,ew*1.2,eh*1.3);ring(1);mouth(rx*.72,ry*.34,my-ry*.04);break;
 case 'love':eye(x-ex,ey,ew*1.4,eh*1.7);eye(x+ex,ey,ew*1.4,eh*1.7);ring(.85);mouth(rx*.36,ry*.14,my);break;
 case 'sad':eye(x-ex,ey,ew,eh);eye(x+ex,ey,ew,eh);ring(1);mouth(rx*.5,-ry*.26,my+ry*.1);c.fillStyle='#29B0E6';c.lineWidth=Math.max(1.5,r*.055);c.beginPath();c.moveTo(x-ex-ew*.2,ey+eh*1.6);c.quadraticCurveTo(x-ex-ew*1.6,ey+eh*4.6,x-ex-ew*.2,ey+eh*5.4);c.quadraticCurveTo(x-ex+ew*1.2,ey+eh*4.6,x-ex-ew*.2,ey+eh*1.6);c.fill();c.stroke();break;
 case 'meh':eye(x-ex,ey,ew,eh);eye(x+ex,ey,ew,eh);ring(1);c.beginPath();c.moveTo(x-rx*.35,my);c.lineTo(x+rx*.35,my);c.stroke();break;
 case 'worried':eye(x-ex,ey,ew,eh);eye(x+ex,ey,ew,eh);ring(1);mouth(rx*.4,-ry*.07,my+ry*.04);break;
 case 'angry':eye(x-ex,ey,ew*1.1,eh*.8,.35);eye(x+ex,ey,ew*1.1,eh*.8,-.35);ring(1);c.beginPath();c.moveTo(x-rx*.35,my+ry*.02);c.lineTo(x+rx*.35,my+ry*.02);c.stroke();break;
 default:eye(x-ex,ey,ew,eh);eye(x+ex,ey,ew,eh);ring(1);mouth(rx*.6,ry*.2,my);}
}
function balloon(c,x,y,r,fill,fc,o){o=o||{};var asp=o.asp||1,rx=r*asp,ry=r*1.12,lw=Math.max(3,r*.12);
 if(!o.nostr){c.strokeStyle='#000';c.lineWidth=Math.max(1.5,r*.05);c.beginPath();c.moveTo(x,y+ry+r*.2);c.bezierCurveTo(x-r*.35,y+ry+r*.5,x+r*.35,y+ry+r*.8,x,y+ry+r*1.2);c.stroke();}
 c.fillStyle=fill;c.strokeStyle='#000';c.lineWidth=lw;c.lineJoin='round';c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.fill();c.stroke();
 c.beginPath();c.moveTo(x,y+ry-1);c.lineTo(x-r*.14,y+ry+r*.2);c.lineTo(x+r*.14,y+ry+r*.2);c.closePath();c.fillStyle='#000';c.fill();
 if(fc)face(c,x,y,r,fc,asp);}
function sky(c,t,a,b){var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a||'#0057A8');g.addColorStop(1,b||'#00AEEF');c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle='rgba(255,255,255,.85)';c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=3;for(var q=0;q<5;q++){var cx=((q*230-t*.35)%1200+1200)%1200-180,cy=60+(q%3)*120;c.beginPath();c.ellipse(cx,cy,58,20,0,0,TAU);c.fill();c.stroke();c.beginPath();c.ellipse(cx+26,cy-12,34,16,0,0,TAU);c.fill();}}
/* ---------- base ---------- */
function base(n){var o={n:n,fx:[],ft:[],res:null,t:0,easy:isEasy()};
 o.burst=function(x,y,col,m){for(var i=0;i<(m||10);i++){var a=Math.random()*TAU,s=rnd(1.5,5.5);o.fx.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-1.5,l:rnd(24,42),m:42,c:Array.isArray(col)?pick(col):col,z:rnd(3,7),sq:Math.random()<.4});}};
 o.float=function(x,y,s,col,sz){o.ft.push({x:x,y:y,s:s,c:col||'#fff',l:56,z:sz||30});};
 o.fxU=function(k){var i;for(i=o.fx.length-1;i>=0;i--){var p=o.fx[i];p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.18*k;p.l-=k;if(p.l<=0)o.fx.splice(i,1);}for(i=o.ft.length-1;i>=0;i--){var f=o.ft[i];f.y-=.9*k;f.l-=k;if(f.l<=0)o.ft.splice(i,1);}};
 o.fxD=function(c){var i;for(i=0;i<o.fx.length;i++){var p=o.fx[i];c.globalAlpha=Math.max(0,Math.min(1,p.l/p.m*1.5));c.fillStyle=p.c;c.strokeStyle='#000';c.lineWidth=1.5;if(p.sq){c.fillRect(p.x-p.z/2,p.y-p.z/2,p.z,p.z*.7);}else{c.beginPath();c.arc(p.x,p.y,p.z/2,0,TAU);c.fill();}}c.globalAlpha=1;for(i=0;i<o.ft.length;i++){var f=o.ft[i];c.globalAlpha=Math.min(1,f.l/20);tx(c,f.s,f.x,f.y,f.z,'center',f.c);}c.globalAlpha=1;};
 o.finish=function(win,stars,score,extra){if(o.res)return;o.res={win:win,stars:stars,score:score||0,extra:extra||''};if(win)SND.win();else SND.lose();};
 return o;}
function levelLabel(c,n){tx(c,'Level '+n,W-12,H-10,20,'right');}
/* ---------- 1. BUBBLE POP ---------- */
var NEWS={3:'New! Gold star balloons give +3 pops!',11:'New! Heart balloons give you a heart back!',21:'New! Clock balloons slow everything down!',31:'New! Rainbow balloons pop them ALL!',41:'New! Tough balloons need 2 taps!',51:'Careful! Sleepy grey balloons: do NOT pop!',61:'Wobbly balloons are on the loose!'};
function gBP(c,n){
 var o=base(n),w=Math.floor((n-1)/10),T=(n-1)/119,boss=(n%10===0),easy=o.easy;
 var goal=Math.round(10+n*.3)+(boss?6:0);
 var maxL=Math.max(3,6-Math.floor(w/3))+(easy?2:0),lives=maxL;
 var rate=(1+T*2.4)*(boss?1.3:1)*(easy?.85:1),spd=(.9+T*2)*(easy?.8:1),rad=Math.round(38-T*11);
 var bs=[],got=0,score=0,combo=0,comboT=0,slow=0,spawnT=20,banner='',bannerT=0;
 if(n===1){banner='Tap the balloons to pop them!';bannerT=220;}else if(NEWS[n]){banner=NEWS[n];bannerT=200;}else if(boss){banner='Bonus Burst! Lots of bonus balloons!';bannerT=150;}
 o.hint='Pop '+goal+' balloons!';
 function spawn(){var type='n',m=boss?2:1;
  if(n>=3&&Math.random()<.09*m)type='s';
  else if(n>=11&&lives<maxL&&Math.random()<.06)type='h';
  else if(n>=21&&Math.random()<.04*m)type='c';
  else if(n>=31&&Math.random()<.035*m)type='r';
  else if(n>=41&&Math.random()<.14)type='a';
  else if(n>=51&&Math.random()<.1)type='z';
  var rr=rad+rnd(-4,6);if(type==='a')rr+=6;
  bs.push({x:rnd(rr+30,W-rr-30),y:H+rr*1.4,r:rr,t:type,hp:type==='a'?2:1,asp:rnd(.82,1.2),sp:spd*rnd(.8,1.25),ph:rnd(0,TAU),amp:n>=61?rnd(.5,2.4):(n>=21?rnd(0,.6):0),shake:0,
   col:type==='s'?'#FFE600':type==='h'?'#EE1560':type==='c'?'#29B0E6':type==='z'?'#9aa3ad':pick(PALX),face:type==='z'?'sleepy':pick(['happy','wink','wow','silly','cool','love'])});}
 function popB(b,fromRainbow){var i=bs.indexOf(b);if(i>=0)bs.splice(i,1);o.burst(b.x,b.y,b.t==='n'?b.col:['#FFE600','#EE1A8C','#29B0E6','#5DB846'],12);}
 function hitB(b){
  if(b.t==='a'&&b.hp>1){b.hp--;b.shake=14;SND.crack();o.burst(b.x,b.y,'#fff',5);return;}
  popB(b);
  if(b.t==='z'){lives--;combo=0;SND.bad();o.float(b.x,b.y,'Oh no!','#ffd0d8',30);return;}
  combo=comboT>0?combo+1:1;comboT=75;var mult=Math.min(5,1+Math.floor(combo/4)),cnt=1;
  if(b.t==='s'){cnt=3;SND.star();}
  else if(b.t==='h'){lives=Math.min(maxL,lives+1);SND.heart();o.float(b.x,b.y-24,'+1 heart','#EE1160',26);}
  else if(b.t==='c'){slow=260;SND.clock();o.float(b.x,b.y-24,'Slow down!','#00AEEF',26);}
  else if(b.t==='r'){SND.rainbow();var all=bs.slice();all.forEach(function(q){if(q.t==='z'){popB(q);return;}popB(q);cnt++;});}
  else SND.pop(Math.min(combo,12));
  got+=cnt;score+=cnt*10*mult;o.float(b.x,b.y,'+'+cnt,'#FFE600',32);
  if(combo>=4&&combo%4===0){o.float(W/2,H-60,'Combo x'+mult+'!','#7CC242',40);SND.combo(combo);}
 }
 o.down=function(x,y){if(o.res)return;var hit=null;for(var i=bs.length-1;i>=0;i--){var b=bs[i],dx=x-b.x,dy=(y-b.y)/1.12,q=b.r+14;if(dx*dx+dy*dy<=q*q){hit=b;break;}}if(!hit){combo=0;return;}hitB(hit);};
 o.u=function(k){o.t+=k;o.fxU(k);if(o.res)return;var sf=slow>0?.4:1;if(slow>0)slow-=k;if(comboT>0){comboT-=k;if(comboT<=0)combo=0;}if(bannerT>0)bannerT-=k;
  spawnT-=k*sf;if(spawnT<=0){spawn();spawnT=(60/rate)*rnd(.6,1.4);}if(bs.length<2&&spawnT>25)spawnT=12;
  for(var i=bs.length-1;i>=0;i--){var b=bs[i];b.y-=b.sp*k*sf;b.x=clamp(b.x+Math.sin(o.t/28+b.ph)*b.amp*k*sf,b.r,W-b.r);if(b.shake>0)b.shake-=k;
   if(b.y<-b.r*1.6){bs.splice(i,1);if(b.t==='n'||b.t==='a'){lives--;combo=0;SND.bad();o.float(clamp(b.x,60,W-60),40,'Missed!','#ffd0d8',28);}}}
  if(got>=goal)o.finish(true,lives>=maxL?3:(lives>=Math.ceil(maxL*.5)?2:1),score);
  else if(lives<=0)o.finish(false,0,score);};
 o.api={bs:function(){return bs;}};
 o.d=function(){sky(c,o.t);
  bs.forEach(function(b){var sh=b.shake>0?Math.sin(b.shake*1.6)*4:0,x=b.x+sh,fill=b.col;
   if(b.t==='s'){c.fillStyle='rgba(255,230,0,'+(.25+.15*Math.sin(o.t/8))+')';c.beginPath();c.arc(x,b.y,b.r*1.5,0,TAU);c.fill();}
   if(b.t==='r'){var g=c.createLinearGradient(x-b.r,b.y-b.r,x+b.r,b.y+b.r);['#EE1A8C','#EE3A2A','#FFE600','#5DB846','#29B0E6','#8B2A8F'].forEach(function(cl,i){g.addColorStop(i/5,cl);});fill=g;}
   balloon(c,x,b.y,b.r,fill,b.face,{asp:b.asp});
   if(b.t==='a'){c.strokeStyle='#fff';c.lineWidth=4;c.setLineDash([8,6]);c.beginPath();c.ellipse(x,b.y,b.r+7,b.r*1.12+7,0,0,TAU);c.stroke();c.setLineDash([]);if(b.hp<2){c.strokeStyle='#000';c.lineWidth=3;c.beginPath();c.moveTo(x-b.r*.7,b.y-b.r*.5);c.lineTo(x-b.r*.3,b.y-b.r*.1);c.lineTo(x-b.r*.6,b.y+b.r*.1);c.stroke();}else tx(c,'2',x+b.r*.7,b.y-b.r*.8,22);}
   var bx=x+b.r*.62,by=b.y-b.r*.78;
   if(b.t==='s')star(c,bx,by,b.r*.4,'#fff');else if(b.t==='h')heart(c,bx,by,b.r*.28,'#fff');
   else if(b.t==='c'){c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;c.beginPath();c.arc(bx,by,b.r*.3,0,TAU);c.fill();c.stroke();c.beginPath();c.moveTo(bx,by-b.r*.2);c.lineTo(bx,by);c.lineTo(bx+b.r*.14,by+b.r*.06);c.stroke();}});
  o.fxD(c);
  rr(c,10,8,150,34,12);c.fillStyle='#fff';c.fill();c.strokeStyle='#000';c.lineWidth=4;c.stroke();tx(c,'Score '+score,22,34,22,'left','#000');
  rr(c,250,12,300,26,13);c.fillStyle='#fff';c.fill();c.stroke();c.fillStyle='#7CC242';rr(c,254,16,Math.max(0,292*Math.min(1,got/goal)),18,9);c.fill();tx(c,got+' / '+goal,400,34,18,'center');
  hearts(c,W-24,26,lives,maxL,10);
  if(slow>0){tx(c,'Slow time!',400,H-14,24,'center','#00AEEF');}
  if(combo>=2)tx(c,'x'+combo,20,H-14,28,'left','#FFE600');
  if(bannerT>0){c.globalAlpha=Math.min(1,bannerT/30);tx(c,banner,400,200,28,'center','#FFE600');c.globalAlpha=1;}
  levelLabel(c,n);};
 return o;}
/* ---------- 2. COLOR MATCHING ---------- */
function cmParams(n){
 var T=(n-1)/119,rng=seeded(n*13+5),easy=isEasy();
 var cols=n<=10?6:(n<=40?7:8),rows=n<=20?5:6,nc=n<=30?4:(n<=80?5:6);
 var order=['c1','c2','sc','jl','c3','mx'],kind=order[n%6];
 if(n<=2)kind='c1';else if(kind==='jl'&&n<8)kind='c2';else if(kind==='c3'&&n<21)kind='c2';else if(kind==='mx'&&n<41)kind='sc';
 var moves=Math.round(23-T*5);if(easy)moves=Math.round(moves*1.25);
 var P=moves*(CM_K0+T*CM_K1);
 var cs=[],ks=[],i;for(i=0;i<nc;i++)ks.push(i);
 for(i=ks.length-1;i>0;i--){var j=Math.floor(rng()*(i+1)),t=ks[i];ks[i]=ks[j];ks[j]=t;}
 var p={cols:cols,rows:rows,nc:nc,moves:moves,kind:kind,collect:[],score:0,jelly:[],jhp:1};
 function addJ(cnt){var seen={};while(p.jelly.length<cnt){var r=Math.floor(rng()*rows),cc=Math.floor(rng()*cols),key=r*100+cc;if(seen[key])continue;seen[key]=1;p.jelly.push([r,cc]);}}
 if(kind==='c1')p.collect=[{k:ks[0],need:Math.round(P*.78)}];
 else if(kind==='c2')p.collect=[{k:ks[0],need:Math.round(P*.55)},{k:ks[1],need:Math.round(P*.55)}];
 else if(kind==='c3')p.collect=[{k:ks[0],need:Math.round(P*.4)},{k:ks[1],need:Math.round(P*.4)},{k:ks[2],need:Math.round(P*.4)}];
 else if(kind==='sc')p.score=Math.round(moves*(CM_S0+T*CM_S1)/10)*10;
 else if(kind==='jl'){addJ(clamp(Math.round(cols*rows*(.08+T*.05)),4,cols*rows-6));p.jhp=n>=50?2:1;p.moves+=5;moves=p.moves;}
 else if(kind==='mx'){p.collect=[{k:ks[0],need:Math.round(P*.3)}];addJ(clamp(Math.round(cols*rows*(.05+T*.04)),3,cols*rows-8));p.jhp=n>=70?2:1;p.moves+=3;moves=p.moves;}
 return p;}
var CM_K0=1.05,CM_K1=.2,CM_S0=65,CM_S1=10;
function gCM(c,n){
 var o=base(n),p=cmParams(n),cols=p.cols,rows=p.rows,nc=p.nc;
 var cs=Math.min(Math.floor(530/cols),Math.floor(410/rows),68),ox=240+Math.floor((550-cols*cs)/2),oy=Math.floor((H-rows*cs)/2)+8;
 var B=[],J=[],pops=[],ph='idle',pt=0,sel=null,casc=0,score=0,moves=p.moves,col={},idleT=0,hint=null,sw=null,drag=null,moving=false,banner='',bannerT=0;
 p.collect.forEach(function(q){col[q.k]=0;});
 var jleft=0;
 function mkTile(k,y,x){return {k:k,s:'',x:x,y:y,sc:1,tg:-1};}
 function cx(cc){return ox+cc*cs+cs/2;}function cy(r){return oy+r*cs+cs/2;}
 function randK(){return Math.floor(Math.random()*nc);}
 function inb(r,cc){return r>=0&&cc>=0&&r<rows&&cc<cols;}
 function fillBoard(){
  do{for(var r=0;r<rows;r++){B[r]=B[r]||[];for(var cc=0;cc<cols;cc++){var k,tries=0;do{k=randK();tries++;}while(tries<30&&((cc>=2&&B[r][cc-1]&&B[r][cc-2]&&B[r][cc-1].k===k&&B[r][cc-2].k===k)||(r>=2&&B[r-1][cc].k===k&&B[r-2][cc].k===k)));B[r][cc]=mkTile(k,cy(r),cx(cc));}}}while(!findMoves().length);}
 for(var r0=0;r0<rows;r0++){J[r0]=[];for(var c0=0;c0<cols;c0++)J[r0][c0]=0;}
 p.jelly.forEach(function(q){J[q[0]][q[1]]=p.jhp;jleft++;});
 fillBoard();
 o.hint='Swap neighbours to match 3!';
 if(n===1){banner='Swap two balloons to make a row of 3!';bannerT=240;}
 else if(n===3){banner='Match 4 to make a special balloon!';bannerT=200;}
 else if(p.kind==='jl'&&(n===8||n===9)){banner='Match on gold tiles to clear them!';bannerT=200;}
 /* --- matching --- */
 function findRuns(){var runs=[],r,cc,s,e;
  for(r=0;r<rows;r++){cc=0;while(cc<cols){var t=B[r][cc];if(!t||t.k<0){cc++;continue;}e=cc;while(e+1<cols&&B[r][e+1]&&B[r][e+1].k===t.k)e++;if(e-cc>=2){var cells=[];for(s=cc;s<=e;s++)cells.push([r,s]);runs.push({cells:cells,dir:'h',k:t.k});}cc=e+1;}}
  for(cc=0;cc<cols;cc++){r=0;while(r<rows){var t2=B[r][cc];if(!t2||t2.k<0){r++;continue;}e=r;while(e+1<rows&&B[e+1][cc]&&B[e+1][cc].k===t2.k)e++;if(e-r>=2){var cl=[];for(s=r;s<=e;s++)cl.push([s,cc]);runs.push({cells:cl,dir:'v',k:t2.k});}r=e+1;}}
  return runs;}
 function swapData(a,b){var t=B[a[0]][a[1]];B[a[0]][a[1]]=B[b[0]][b[1]];B[b[0]][b[1]]=t;}
 function isSpecialSwap(a,b){var x=B[a[0]][a[1]],y=B[b[0]][b[1]];return !!((x&&x.s)||(y&&y.s));}
 function findMoves(){var out=[],r,cc;for(r=0;r<rows;r++)for(cc=0;cc<cols;cc++){[[0,1],[1,0]].forEach(function(d){var r2=r+d[0],c2=cc+d[1];if(!inb(r2,c2))return;var a=[r,cc],b=[r2,c2];if(isSpecialSwap(a,b)){out.push([a,b]);return;}swapData(a,b);var ok=findRuns().length>0;swapData(a,b);if(ok)out.push([a,b]);});}return out;}
 function startClear(set,makes,swapKs){
  // expand specials
  var q=Object.keys(set),seen={};
  while(q.length){var key=q.pop();if(seen[key])continue;seen[key]=1;var rc=set[key],t=B[rc[0]][rc[1]];if(!t||!t.s)continue;var add=[],i,j;
   if(t.s==='h'){for(i=0;i<cols;i++)add.push([rc[0],i]);}
   else if(t.s==='v'){for(i=0;i<rows;i++)add.push([i,rc[1]]);}
   else if(t.s==='b'){for(i=-1;i<=1;i++)for(j=-1;j<=1;j++)if(inb(rc[0]+i,rc[1]+j))add.push([rc[0]+i,rc[1]+j]);}
   else if(t.s==='r'){var tk=t.tg>=0?t.tg:randK();for(i=0;i<rows;i++)for(j=0;j<cols;j++)if(B[i][j]&&B[i][j].k===tk)add.push([i,j]);o.float(cx(rc[1]),cy(rc[0]),'Rainbow!','#FFE600',30);SND.rainbow();}
   add.forEach(function(a){var kk=a[0]*100+a[1];if(!set[kk]&&B[a[0]][a[1]]){set[kk]=a;q.push(kk);}});}
  var cnt=0;
  Object.keys(set).forEach(function(key){var rc=set[key],t=B[rc[0]][rc[1]];if(!t)return;cnt++;
   if(t.k>=0&&col[t.k]!==undefined)col[t.k]++;
   score+=10*Math.max(1,casc)+(t.s?30:0);
   if(J[rc[0]][rc[1]]>0){J[rc[0]][rc[1]]--;if(J[rc[0]][rc[1]]===0){jleft--;score+=40;o.burst(cx(rc[1]),cy(rc[0]),'#FFE600',12);}}
   o.burst(cx(rc[1]),cy(rc[0]),t.k>=0?PAL[t.k]:'#fff',6);
   pops.push({t:t,l:12});B[rc[0]][rc[1]]=null;});
  makes.forEach(function(m){if(set[m.r*100+m.c])return;var t=B[m.r][m.c];if(!t)return;t.s=m.s;if(m.s==='r')t.k=-1;t.sc=1.5;o.float(cx(m.c),cy(m.r)-20,m.s==='r'?'Rainbow!':'Special!','#fff',22);});
  if(casc>1){o.float(ox+cols*cs/2,oy+rows*cs/2,'Combo x'+casc+'!','#FFE600',40);SND.combo(casc);}else SND.match(casc);
  ph='clear';pt=14;}
 function processRuns(runs,sw){
  var set={},makes=[],hmap={},vmap={};
  runs.forEach(function(r){r.cells.forEach(function(a){set[a[0]*100+a[1]]=a;if(r.dir==='h')hmap[a[0]*100+a[1]]=r;else vmap[a[0]*100+a[1]]=r;});});
  var used={};
  Object.keys(hmap).forEach(function(key){if(vmap[key]){var rc=set[key];makes.push({r:rc[0],c:rc[1],s:'b'});used[key]=1;}});
  runs.forEach(function(r){if(r.cells.length<4)return;var anchor=r.cells[Math.floor(r.cells.length/2)];if(sw){r.cells.forEach(function(a){if((a[0]===sw[0][0]&&a[1]===sw[0][1])||(a[0]===sw[1][0]&&a[1]===sw[1][1]))anchor=a;});}
   var key=anchor[0]*100+anchor[1];if(used[key])return;used[key]=1;makes.push({r:anchor[0],c:anchor[1],s:r.cells.length>=5?'r':(r.dir==='h'?'h':'v')});});
  makes.forEach(function(m){delete set[m.r*100+m.c];});
  startClear(set,makes);}
 function trySwap(a,b){if(ph!=='idle'||o.res||moves<=0)return false;if(!inb(b[0],b[1])||Math.abs(a[0]-b[0])+Math.abs(a[1]-b[1])!==1)return false;
  swapData(a,b);sw=[a,b];ph='swap';pt=10;sel=null;hint=null;idleT=0;SND.swap();return true;}
 function afterSwap(){var a=sw[0],b=sw[1];
  if(isSpecialSwap(a,b)){var ta=B[a[0]][a[1]],tb=B[b[0]][b[1]],set={};
   set[a[0]*100+a[1]]=a;set[b[0]*100+b[1]]=b;
   if(ta.s==='r')ta.tg=tb.k;if(tb.s==='r')tb.tg=ta.k;
   if(ta.s==='r'&&tb.s==='r'){for(var i=0;i<rows;i++)for(var j=0;j<cols;j++)if(B[i][j])set[i*100+j]=[i,j];}
   moves--;casc=1;startClear(set,[]);return;}
  var runs=findRuns();
  if(runs.length){moves--;casc=1;processRuns(runs,sw);}
  else{swapData(a,b);ph='back';pt=12;SND.bad();}}
 function gravity(){var any=false;
  for(var cc=0;cc<cols;cc++){var wr=rows-1,r;for(r=rows-1;r>=0;r--){if(B[r][cc]){if(wr!==r){B[wr][cc]=B[r][cc];B[r][cc]=null;}wr--;}}
   var missing=wr+1;for(r=wr;r>=0;r--){B[r][cc]=mkTile(randK(),oy-(wr-r+1)*cs+cs/2-cs*.3,cx(cc));any=true;}}
  ph='fall';}
 function objDone(){var ok=true;p.collect.forEach(function(q){if(col[q.k]<q.need)ok=false;});if(p.score&&score<p.score)ok=false;if(p.jelly.length&&jleft>0)ok=false;return ok;}
 function checkEnd(){
  if(objDone()){var fr=moves/p.moves;o.finish(true,fr>=.3?3:(fr>=.1?2:1),score);ph='over';for(var i=0;i<4;i++)o.burst(rnd(150,650),rnd(80,300),PAL,14);return;}
  if(moves<=0){o.finish(false,0,score);ph='over';return;}
  if(!findMoves().length){reshuffle();}
  ph='idle';idleT=0;}
 function reshuffle(){var ts=[];B.forEach(function(row){row.forEach(function(t){if(t&&t.k>=0&&!t.s)ts.push(t);});});
  var tries=0;do{shuffle(ts.map(function(t){return t.k;})).forEach(function(k,i){ts[i].k=k;});tries++;}while(tries<60&&(findRuns().length||!findMoves().length));
  if(findRuns().length||!findMoves().length){for(var r=0;r<rows;r++)for(var cc=0;cc<cols;cc++)B[r][cc]=null;fillBoard();for(r=0;r<rows;r++)for(cc=0;cc<cols;cc++){B[r][cc].x=cx(cc);B[r][cc].y=cy(r);}}
  o.float(ox+cols*cs/2,oy+rows*cs/2,'Shuffle!','#fff',40);}
 function cellAt(x,y){var cc=Math.floor((x-ox)/cs),r=Math.floor((y-oy)/cs);return inb(r,cc)?[r,cc]:null;}
 o.down=function(x,y){if(o.res||ph!=='idle')return;var ce=cellAt(x,y);if(!ce){sel=null;return;}idleT=0;hint=null;
  if(sel&&Math.abs(sel[0]-ce[0])+Math.abs(sel[1]-ce[1])===1){trySwap(sel,ce);drag=null;return;}
  if(sel&&sel[0]===ce[0]&&sel[1]===ce[1]){sel=null;drag=null;return;}
  sel=ce;drag={x:x,y:y,ce:ce};SND.tap();};
 o.move=function(x,y){if(!drag||ph!=='idle'||o.res)return;var dx=x-drag.x,dy=y-drag.y;if(Math.max(Math.abs(dx),Math.abs(dy))<cs*.45)return;
  var d=Math.abs(dx)>Math.abs(dy)?[0,dx>0?1:-1]:[dy>0?1:-1,0],a=drag.ce,b=[a[0]+d[0],a[1]+d[1]];drag=null;if(inb(b[0],b[1]))trySwap(a,b);};
 o.up=function(){drag=null;};
 o.u=function(k){o.t+=k;o.fxU(k);if(bannerT>0)bannerT-=k;
  moving=false;var r,cc,t;
  for(r=0;r<rows;r++)for(cc=0;cc<cols;cc++){t=B[r][cc];if(!t)continue;var tx_=cx(cc),ty_=cy(r),dx=tx_-t.x,dy=ty_-t.y;
   if(Math.abs(dx)>.6||Math.abs(dy)>.6){moving=true;var f=1-Math.pow(1-.3,k);t.x+=dx*f+(dx>0?.4:-.4)*(Math.abs(dx)>.6?k:0);t.y+=dy*f+(dy>0?1.2:-1.2)*(Math.abs(dy)>.6?k:0);if(Math.abs(tx_-t.x)<.7)t.x=tx_;if(Math.abs(ty_-t.y)<.7)t.y=ty_;}else{t.x=tx_;t.y=ty_;}
   if(t.sc>1)t.sc=Math.max(1,t.sc-.03*k);}
  for(var i=pops.length-1;i>=0;i--){pops[i].l-=k;if(pops[i].l<=0)pops.splice(i,1);}
  if(o.res)return;
  if(ph==='swap'){pt-=k;if(pt<=0)afterSwap();}
  else if(ph==='back'){pt-=k;if(pt<=0)ph='idle';}
  else if(ph==='clear'){pt-=k;if(pt<=0)gravity();}
  else if(ph==='fall'){if(!moving){var runs=findRuns();if(runs.length){casc++;processRuns(runs,null);}else{casc=0;checkEnd();}}}
  else if(ph==='idle'){idleT+=k;if(idleT>420&&!hint){var m=findMoves();if(m.length)hint=pick(m);}}};
 o.api={moves:findMoves,swap:function(m){return trySwap(m[0],m[1]);},state:function(){return ph;},left:function(){return moves;},score:function(){return score;},col:col,need:p.collect,p:p,B:B,objDone:objDone,jleft:function(){return jleft;}};
 function drawTile(t,x,y,sc,sel_){var r=cs*.37*sc;
  if(t.k<0){var g=c.createLinearGradient(x-r,y-r,x+r,y+r);['#EE1A8C','#EE3A2A','#FFE600','#5DB846','#29B0E6','#8B2A8F'].forEach(function(cl,i){g.addColorStop(i/5,cl);});balloon(c,x,y-cs*.03,r,g,'wow',{nostr:true,asp:1.05});}
  else balloon(c,x,y-cs*.03,r,PAL[t.k],CMF[t.k],{nostr:true,asp:ASP[t.k]});
  if(t.s){c.save();c.strokeStyle='#fff';c.lineWidth=3.5;c.lineCap='round';c.shadowColor='#000';c.shadowBlur=0;
   if(t.s==='h'){c.beginPath();c.moveTo(x-r*.9,y+r*.75);c.lineTo(x+r*.9,y+r*.75);c.moveTo(x-r*.9,y-r*.95);c.lineTo(x+r*.9,y-r*.95);c.stroke();}
   else if(t.s==='v'){c.beginPath();c.moveTo(x-r*1.02,y-r*.7);c.lineTo(x-r*1.02,y+r*.7);c.moveTo(x+r*1.02,y-r*.7);c.lineTo(x+r*1.02,y+r*.7);c.stroke();}
   else if(t.s==='b'){c.globalAlpha=.55+.3*Math.sin(o.t/6);c.beginPath();c.arc(x,y,r*1.3,0,TAU);c.stroke();c.globalAlpha=1;star(c,x+r*.65,y-r*.85,r*.38,'#fff');}
   c.restore();}
  if(sel_){c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();c.ellipse(x,y,r*1.2,r*1.35,0,0,TAU);c.stroke();}}
 o.d=function(){
  c.fillStyle='#1a8f5a';c.fillRect(0,0,W,H);var gg=c.createLinearGradient(0,0,0,H);gg.addColorStop(0,'#0057A8');gg.addColorStop(1,'#00A651');c.fillStyle=gg;c.fillRect(0,0,W,H);
  // panel
  rr(c,10,10,222,H-20,20);c.fillStyle='#fff';c.fill();c.strokeStyle='#000';c.lineWidth=5;c.stroke();
  tx(c,'Level '+n,121,44,26,'center','#000');
  tx(c,'Moves',121,76,18,'center','#555');tx(c,String(moves),121,120,46,'center',moves<=3?'#E8202A':'#000');
  var yy=148;
  p.collect.forEach(function(q){var done=col[q.k]>=q.need;balloon(c,44,yy+14,15,PAL[q.k],CMF[q.k],{nostr:true,asp:ASP[q.k]});tx(c,done?'Done!':Math.min(col[q.k],q.need)+' / '+q.need,150,yy+22,22,'center',done?'#00A651':'#000');yy+=46;});
  if(p.score){tx(c,'Score goal',121,yy+10,16,'center','#555');rr(c,28,yy+18,186,20,10);c.fillStyle='#ddd';c.fill();c.strokeStyle='#000';c.lineWidth=3;c.stroke();c.fillStyle='#FFE600';rr(c,30,yy+20,Math.max(0,182*Math.min(1,score/p.score)),16,8);c.fill();tx(c,score+' / '+p.score,121,yy+58,18,'center','#000');yy+=64;}
  if(p.jelly.length){c.fillStyle='#FFE600';c.strokeStyle='#000';c.lineWidth=3;rr(c,29,yy+4,30,30,7);c.fill();c.stroke();star(c,44,yy+19,8,'#fff');tx(c,jleft>0?jleft+' left':'Done!',150,yy+28,22,'center',jleft>0?'#000':'#00A651');yy+=46;}
  if(!p.score)tx(c,'Score '+score,121,H-28,18,'center','#555');
  // board
  rr(c,ox-8,oy-8,cols*cs+16,rows*cs+16,16);c.fillStyle='rgba(255,255,255,.28)';c.fill();c.strokeStyle='#000';c.lineWidth=4;c.stroke();
  var r,cc;for(r=0;r<rows;r++)for(cc=0;cc<cols;cc++){var x0=ox+cc*cs,y0=oy+r*cs;c.fillStyle=((r+cc)%2)?'rgba(255,255,255,.22)':'rgba(255,255,255,.1)';c.fillRect(x0,y0,cs,cs);
   if(J[r][cc]>0){c.fillStyle=J[r][cc]>1?'rgba(255,200,0,.9)':'rgba(255,230,0,.62)';rr(c,x0+3,y0+3,cs-6,cs-6,9);c.fill();c.strokeStyle='#000';c.lineWidth=J[r][cc]>1?4:2.5;c.stroke();if(J[r][cc]>1){c.strokeStyle='#fff';c.lineWidth=2;rr(c,x0+8,y0+8,cs-16,cs-16,6);c.stroke();}}}
  c.save();c.beginPath();c.rect(ox-4,oy-4,cols*cs+8,rows*cs+8);c.clip();
  for(r=0;r<rows;r++)for(cc=0;cc<cols;cc++){var t=B[r][cc];if(!t)continue;var isSel=sel&&sel[0]===r&&sel[1]===cc,hh=hint&&((hint[0][0]===r&&hint[0][1]===cc)||(hint[1][0]===r&&hint[1][1]===cc));
   var sc=t.sc*(isSel?1.12+.04*Math.sin(o.t/4):1)*(hh?1+.08*Math.sin(o.t/5):1);drawTile(t,t.x,t.y,sc,isSel);}
  pops.forEach(function(q){var s=Math.max(0,q.l/12);c.globalAlpha=s;drawTile(q.t,q.t.x,q.t.y,s*1.2,false);c.globalAlpha=1;});
  c.restore();
  o.fxD(c);
  if(bannerT>0){c.globalAlpha=Math.min(1,bannerT/30);tx(c,banner,ox+cols*cs/2,oy-14>20?oy-14:24,22,'center','#FFE600');c.globalAlpha=1;}
  levelLabel(c,n);};
 return o;}
/* ---------- 3. MATCH TAP ---------- */
function gMT(c,n){
 var o=base(n),T=(n-1)/119,boss=(n%10===0),easy=o.easy;
 var mode=n<=25?'color':(n<=50?'face':(n<=75?'mix':'both'));
 var need=Math.round(10+n*.22)+(boss?5:0);
 var perTap=Math.max(1.35,3.4-T*1.9)*(boss?.78:1);
 var tlim=need*perTap*(easy?1.3:1)+6,tleft=tlim;
 var lives0=3+(easy?2:0),lives=lives0,cnt=Math.round(4+T*8),life=Math.max(1.8,6.5-T*4.2)*(easy?1.4:1)*60;
 var mvSp=n>=41?(.25+(n-41)/79*1.4):0,nCol=Math.min(6,3+Math.floor(T*4)),nFace=Math.min(8,3+Math.floor(T*5.5));
 var swapEvery=Math.max(2,5-Math.floor(T*3)),cols=PAL.slice(0,nCol),faces=FOK.concat(['sad']).slice(0,nFace);
 var bs=[],tg={k:'color',col:cols[0],face:'happy'},correct=0,mist=0,combo=0,best=0,score=0,tcount=0,flash=0,banner='',bannerT=0,spawnQ=[];
 var mr=cnt>8?30:(cnt>6?34:38);
 o.hint='Tap the matching balloons!';
 if(n===1){banner='Tap balloons that match the COLOR on top!';bannerT=240;}
 else if(n===26){banner='New! Now match the FACE!';bannerT=200;}
 else if(n===51){banner='New! Sometimes COLOR, sometimes FACE!';bannerT=200;}
 else if(n===76){banner='New! Match BOTH colour and face!';bannerT=200;}
 else if(boss){banner='Speed Challenge! Be quick!';bannerT=160;}
 function m(b){return tg.k==='color'?b.col===tg.col:(tg.k==='face'?b.face===tg.face:(b.col===tg.col&&b.face===tg.face));}
 function newTarget(){tg.k=mode==='mix'?pick(['color','face']):(mode==='both'?'both':mode);tg.col=pick(cols);tg.face=pick(faces);flash=40;}
 function place(r){for(var tries=0;tries<40;tries++){var x=rnd(r+16,W-r-16),y=rnd(120+r,H-r*1.4-16),ok=true;for(var i=0;i<bs.length;i++){var q=bs[i],d=Math.hypot(q.x-x,q.y-y);if(d<(q.r+r)*(1.05-tries*.012)){ok=false;break;}}if(ok)return [x,y];}return [rnd(r+16,W-r-16),rnd(120+r,H-r*1.4-16)];}
 function mk(forceMatch){var r=mr,pos=place(r),b={x:pos[0],y:pos[1],r:r,col:pick(cols),face:pick(faces),age:0,life:life*rnd(.9,1.15),sc:0,out:0,wob:rnd(0,TAU),vx:0,vy:0,sh:0,asp:rnd(.85,1.2)};
  if(mvSp){var a=rnd(0,TAU);b.vx=Math.cos(a)*mvSp;b.vy=Math.sin(a)*mvSp;}
  if(forceMatch){if(tg.k!=='face')b.col=tg.col;if(tg.k!=='color')b.face=tg.face;}
  else if(m(b)&&Math.random()<.7){if(tg.k==='face'){do{b.face=pick(faces);}while(b.face===tg.face);}else{do{b.col=pick(cols);}while(b.col===tg.col&&cols.length>1);if(tg.k==='both')b.face=pick(faces);}}
  else if(tg.k==='both'&&Math.random()<.5&&!m(b)){if(Math.random()<.5){b.col=tg.col;do{b.face=pick(faces);}while(b.face===tg.face);}else{b.face=tg.face;do{b.col=pick(cols);}while(b.col===tg.col&&cols.length>1);}}
  bs.push(b);return b;}
 function matches(){var k=0;bs.forEach(function(b){if(!b.out&&m(b))k++;});return k;}
 function ensure(){var need2=Math.max(1,Math.ceil(cnt*.25));var guard=0;while(matches()<need2&&guard<20){guard++;var c2=bs.filter(function(b){return !b.out&&!m(b);});if(!c2.length)break;var b=pick(c2);if(tg.k!=='face')b.col=tg.col;if(tg.k!=='color')b.face=tg.face;}}
 newTarget();for(var i0=0;i0<cnt;i0++)mk(i0<Math.ceil(cnt*.3));
 function refill(){spawnQ.push(rnd(8,22));}
 o.down=function(x,y){if(o.res)return;var hit=null,bd=1e9;for(var i=0;i<bs.length;i++){var b=bs[i];if(b.out)continue;var d=Math.hypot(x-b.x,(y-b.y)/1.12);if(d<=b.r+12&&d<bd){bd=d;hit=b;}}if(!hit)return;
  if(m(hit)){combo++;best=Math.max(best,combo);correct++;var mult=Math.min(5,1+Math.floor(combo/3));score+=10*mult;hit.out=1;hit.pp=1;o.burst(hit.x,hit.y,PAL.indexOf(hit.col)>=0?hit.col:'#fff',12);SND.pop(Math.min(combo,12));
   o.float(hit.x,hit.y,'+'+(10*mult),'#FFE600',28);if(combo>=3&&combo%3===0){o.float(W/2,H-50,'Combo x'+mult+'!','#7CC242',38);SND.combo(combo);}
   if(combo%5===0){tleft+=1.5;o.float(W-90,70,'+1.5s','#7CC242',26);}
   tcount++;refill();if(tcount>=swapEvery&&correct<need){tcount=0;newTarget();SND.good();bs.forEach(function(b){if(!b.out&&!m(b)&&false)b.out=1;});ensure();}
   if(correct>=need){var pf=tleft/tlim*.6+(1-mist/lives0)*.4;o.finish(true,pf>=.55?3:(pf>=.3?2:1),score);for(var q=0;q<3;q++)o.burst(rnd(150,650),rnd(120,320),PAL,14);}}
  else{mist++;lives--;combo=0;hit.sh=18;SND.bad();o.float(hit.x,hit.y-hit.r,'Oops!','#ffd0d8',28);if(lives<=0)o.finish(false,0,score);}};
 o.u=function(k){o.t+=k;o.fxU(k);if(bannerT>0)bannerT-=k;if(flash>0)flash-=k;if(o.res)return;
  tleft-=k/60;if(tleft<=0){tleft=0;o.finish(false,0,score);return;}
  for(var i=bs.length-1;i>=0;i--){var b=bs[i];if(b.sc<1&&!b.out)b.sc=Math.min(1,b.sc+.1*k);b.age+=k;if(b.sh>0)b.sh-=k;
   if(!b.out){b.x+=b.vx*k;b.y+=b.vy*k;if(b.x<b.r||b.x>W-b.r)b.vx*=-1;if(b.y<120+b.r*.6||b.y>H-b.r*1.4)b.vy*=-1;b.x=clamp(b.x,b.r,W-b.r);
    if(b.age>b.life){b.out=1;if(m(b)&&combo>0){combo=0;o.float(b.x,b.y,'Missed','#ffd0d8',22);}refill();}}
   else{b.sc-=.14*k;b.y-=(b.pp?0:1.5)*k;if(b.sc<=-.2)bs.splice(i,1);}}
  for(i=spawnQ.length-1;i>=0;i--){spawnQ[i]-=k;if(spawnQ[i]<=0){spawnQ.splice(i,1);var live=bs.filter(function(b){return !b.out;}).length;if(live<cnt){mk(matches()<Math.ceil(cnt*.25));}}}
  if(matches()<1){var c2=bs.filter(function(b){return !b.out;});if(c2.length){var bb=pick(c2);if(tg.k!=='face')bb.col=tg.col;if(tg.k!=='color')bb.face=tg.face;}else mk(true);}};
 o.api={bs:function(){return bs;},m:m};
 o.d=function(){sky(c,o.t,'#8B2A8F','#EE1A8C');
  bs.forEach(function(b){if(b.sc<=0)return;var s=Math.max(0,b.sc),fade=b.out?Math.max(0,b.sc):1,wob=Math.sin(o.t/18+b.wob)*3,x=b.x+(b.sh>0?Math.sin(b.sh*1.5)*6:0),near=!b.out&&b.life-b.age<70;
   if(near&&Math.floor(b.age/5)%2)c.globalAlpha=.55;else c.globalAlpha=Math.min(1,fade*1.2);
   balloon(c,x,b.y+wob,b.r*(b.out?(b.pp?s*1.2:s):(.6+.4*s)),b.col,b.face,{asp:b.asp});c.globalAlpha=1;});
  o.fxD(c);
  // target panel
  rr(c,300,6,200,104,18);c.fillStyle=flash>0&&Math.floor(flash/4)%2?'#FFE600':'#fff';c.fill();c.strokeStyle='#000';c.lineWidth=5;c.stroke();
  var lab=tg.k==='color'?'COLOR':(tg.k==='face'?'FACE':'EXACT MATCH');tx(c,'Tap this '+lab,400,28,17,'center','#000');
  if(tg.k==='color')balloon(c,400,66,26,tg.col,'none',{nostr:true,asp:1.05});else if(tg.k==='face')balloon(c,400,66,26,'#fff',tg.face,{nostr:true,asp:1.05});else balloon(c,400,66,26,tg.col,tg.face,{nostr:true,asp:1.05});
  // timer & hud
  c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;rr(c,10,8,270,22,11);c.fill();c.stroke();c.fillStyle='#7CC242';rr(c,13,11,Math.max(0,264*Math.min(1,correct/need)),16,8);c.fill();tx(c,correct+' / '+need,145,27,16,'center','#000');
  var fr=tleft/tlim;c.fillStyle='#fff';rr(c,10,38,270,16,8);c.fill();c.stroke();c.fillStyle=fr<.2?'#E8202A':'#00AEEF';rr(c,12,40,Math.max(0,266*fr),12,6);c.fill();tx(c,Math.ceil(tleft)+'s',320,52,16,'center');
  hearts(c,W-24,26,lives,lives0,9);tx(c,'Score '+score,W-12,60,18,'right');
  if(combo>=2)tx(c,'Combo x'+combo,14,H-12,26,'left','#FFE600');
  if(bannerT>0){c.globalAlpha=Math.min(1,bannerT/30);tx(c,banner,400,H/2+30,26,'center','#FFE600');c.globalAlpha=1;}
  levelLabel(c,n);};
 return o;}
/* ---------- 4. FIND THE SAD BALLOON HEAD ---------- */
function gSAD(c,n){
 var o=base(n),T=(n-1)/119,w=Math.floor((n-1)/10),boss=(n%10===0),easy=o.easy;
 var cnt=Math.round(4+17*Math.pow(T,.8))+(boss?2:0),rounds=3+Math.floor(w/2)+(boss?2:0);
 var timed=n>=21,tpr=timed?clamp(14-(n-20)*.08,5,14)*(easy?1.3:1):0;
 var mvSp=n>=41?.25+(n-41)/79*1.5:0,decoy=n>=31?Math.min(.55,.1+(n-30)/90*.5):0,camo=n>=61;
 var area=(W-60)*(H-130)/cnt,r=clamp(Math.sqrt(area*.4/Math.PI),20,48);if(n>=81)r*=.86;
 var bs=[],round=1,mist=0,tl=tpr,tsum=0,idle=0,wait=0,banner='',bannerT=0,foundB=null;
 o.hint='Find the SAD balloon!';
 if(n===1){banner='One balloon is sad. Tap it!';bannerT=220;}else if(n===21){banner='New! A timer for each round!';bannerT=200;}
 else if(n===31){banner='New! Grumpy and worried decoys!';bannerT=200;}else if(n===41){banner='New! Moving balloons!';bannerT=200;}
 else if(n===61){banner='New! All the same colour!';bannerT=200;}else if(n===81){banner='New! Tiny balloons!';bannerT=200;}
 function setup(){bs=[];foundB=null;idle=0;tl=tpr;var col=pick(PAL),si=Math.floor(Math.random()*cnt),md=r*2.15,i;
  for(i=0;i<cnt;i++){var x,y,tries=0,f=md;do{x=rnd(r+14,W-r-14);y=rnd(70+r,H-r*1.3-26);var ok=true;for(var j=0;j<bs.length;j++){if(Math.hypot(bs[j].x-x,bs[j].y-y)<f){ok=false;break;}}tries++;if(!ok&&tries%8===0)f*=.88;}while(!ok&&tries<80);
   var sad=i===si,fc=sad?'sad':((Math.random()<decoy)?pick(FDECOY):pick(FOK)),a=rnd(0,TAU);
   bs.push({x:x,y:y,sad:sad,face:fc,col:camo?col:pick(PAL),vx:mvSp?Math.cos(a)*mvSp:0,vy:mvSp?Math.sin(a)*mvSp:0,sc:-i*.04,wob:rnd(0,TAU),sh:0,asp:rnd(.85,1.2)});}
  // sad balloon in a random draw order position
  var s=bs.splice(si,1)[0];bs.splice(Math.floor(Math.random()*(bs.length+1)),0,s);}
 setup();
 o.down=function(x,y){if(o.res||wait>0)return;var hit=null,bd=1e9;for(var i=0;i<bs.length;i++){var b=bs[i];var d=Math.hypot(x-b.x,(y-b.y)/1.12);if(d<=r+8&&d<bd){bd=d;hit=b;}}if(!hit)return;
  if(hit.sad){foundB=hit;hit.face='happy';o.burst(hit.x,hit.y,PAL,22);SND.good();SND.star();o.float(hit.x,hit.y-r,'Found it!','#FFE600',34);tsum+=timed?tl/tpr:1;wait=55;}
  else{mist++;hit.sh=16;SND.bad();o.float(hit.x,hit.y-r,'Not sad!','#ffd0d8',26);if(timed){tl=Math.max(0,tl-2);}}};
 o.u=function(k){o.t+=k;o.fxU(k);if(bannerT>0)bannerT-=k;bs.forEach(function(b){if(b.sc<1)b.sc=Math.min(1,b.sc+.07*k);if(b.sh>0)b.sh-=k;b.x+=b.vx*k;b.y+=b.vy*k;if(b.x<r+8||b.x>W-r-8)b.vx*=-1;if(b.y<70+r||b.y>H-r*1.3-26)b.vy*=-1;});
  if(o.res)return;
  if(wait>0){wait-=k;if(wait<=0){round++;if(round>rounds){var pf=timed?(.5*(1-Math.min(1,mist/(rounds*1.5)))+.5*(tsum/rounds)):(1-Math.min(1,mist/(rounds*2)));o.finish(true,pf>=.65?3:(pf>=.35?2:1),Math.round(pf*1000));for(var q=0;q<3;q++)o.burst(rnd(150,650),rnd(100,320),PAL,14);}else setup();}return;}
  idle+=k;if(timed){tl-=k/60;if(tl<=0){tl=0;o.finish(false,0,0);}}};
 o.d=function(){sky(c,o.t,'#00AEEF','#7CC242');
  var hintOn=!timed&&idle>(easy?420:720);
  bs.forEach(function(b){if(b.sc<=0)return;var s=Math.min(1,b.sc),x=b.x+(b.sh>0?Math.sin(b.sh*1.6)*6:0),y=b.y+Math.sin(o.t/20+b.wob)*(mvSp?1:4),hs=(hintOn&&b.sad)?1+.1*Math.sin(o.t/4):1;
   balloon(c,x,y,r*s*hs,b.col,b.face,{nostr:r>26,asp:b.asp});});
  o.fxD(c);
  rr(c,10,8,160,34,12);c.fillStyle='#fff';c.fill();c.strokeStyle='#000';c.lineWidth=4;c.stroke();tx(c,'Round '+Math.min(round,rounds)+' / '+rounds,22,34,22,'left','#000');
  tx(c,'Find the SAD balloon!',400,34,28,'center');
  if(timed){var fr=tl/tpr;c.fillStyle='#fff';rr(c,250,H-34,300,22,11);c.fill();c.stroke();c.fillStyle=fr<.25?'#E8202A':'#FFE600';rr(c,253,H-31,Math.max(0,294*fr),16,8);c.fill();tx(c,Math.ceil(tl)+'s',400,H-16,16,'center','#000');}
  if(bannerT>0){c.globalAlpha=Math.min(1,bannerT/30);tx(c,banner,400,H/2,28,'center','#FFE600');c.globalAlpha=1;}
  levelLabel(c,n);};
 o.api={bs:function(){return bs;}};
 return o;}
var GAMES={bp:gBP,cm:gCM,mt:gMT,sad:gSAD};
/* ---------- runner ---------- */
function stop(){if(R.raf){cancelAnimationFrame(R.raf);R.raf=0;}R.hs.forEach(function(h){try{h[0].removeEventListener(h[1],h[2]);}catch(e){}});R.hs=[];R.g=null;R.cv=null;}
function pause(){if(R.raf){cancelAnimationFrame(R.raf);R.raf=0;}}
function resume(){if(R.g&&!R.raf){R.last=0;R.raf=requestAnimationFrame(frame);}}
function frame(ts){R.raf=requestAnimationFrame(frame);var dt=R.last?ts-R.last:16.7;R.last=ts;var k=Math.min(3,dt/16.667),g=R.g,c=R.c;if(!g)return;
 if(R.intro>0){R.intro-=k;g.u(0);}else g.u(k);
 g.d();
 if(R.intro>0){var a=Math.min(1,R.intro/20);c.fillStyle='rgba(0,0,0,'+(.45*a)+')';c.fillRect(0,0,W,H);c.globalAlpha=a;tx(c,'Level '+g.n,400,190,62,'center','#FFE600');tx(c,WORLDS[Math.floor((g.n-1)/10)],400,236,28);tx(c,g.hint||'',400,282,24,'center','#fff');c.globalAlpha=1;}
 if(g.res){R.endT+=k;var q=Math.min(1,R.endT/18);c.globalAlpha=q;tx(c,g.res.win?'Hooray!':'Oh no!',400,H/2,72*(.7+.3*q),'center',g.res.win?'#FFE600':'#ffd0d8');c.globalAlpha=1;if(R.endT>(g.res.win?80:70)){var cb=R.cb,res=g.res;stop();if(cb)cb(res);}}}
function start(cv,gid,n,cb){stop();R.cv=cv;R.c=cv.getContext('2d');R.cb=cb;R.endT=0;R.intro=70;R.last=0;R.g=GAMES[gid](R.c,n);
 function ps(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
 function on(t,f){cv.addEventListener(t,f);R.hs.push([cv,t,f]);}
 on('pointerdown',function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}ac();if(R.intro>0||!R.g)return;var q=ps(e);R.g.down(q[0],q[1]);});
 on('pointermove',function(e){if(R.intro>0||!R.g)return;var q=ps(e);if(R.g.move)R.g.move(q[0],q[1]);});
 ['pointerup','pointercancel'].forEach(function(t){on(t,function(){if(R.g&&R.g.up)R.g.up();});});
 SND.go();R.raf=requestAnimationFrame(frame);}
return {N:NL,worlds:WORLDS,start:start,stop:stop,pause:pause,resume:resume,games:GAMES,palette:PAL,face:face,balloon:balloon,cmParams:cmParams,snd:SND,
 setCM:function(a,b,c2,d){CM_K0=a;CM_K1=b;CM_S0=c2;CM_S1=d;}};
})();

/* ===== Balloon Heads collection / level screens ===== */
var BHN={bp:['Bubble Pop','Pop the floating balloons! Catch the bonus ones.'],cm:['Color Matching','Swap and match 3 or more. Reach the goals before moves run out!'],mt:['Match Tap','Tap the balloon heads that match the target. Build combos!'],sad:['Find the Sad Balloon','One balloon head is sad. Can you spot it?']};
var BHK=['bp','cm','mt','sad'];
function bhP(g){return S.bprog[g]||{};}
function bhStars(g){var p=bhP(g),t=0,i;for(i=1;i<=BH.N;i++)t+=p[i]||0;return t;}
function bhDone(g){var p=bhP(g),t=0,i;for(i=1;i<=BH.N;i++)if(p[i]>0)t++;return t;}
function bhOpen(g,n){return n===1||bhP(g)[n-1]>0;}
function bhNext(g){var p=bhP(g),i;for(i=1;i<=BH.N;i++)if(!(p[i]>0))return i;return BH.N;}
function bSVG(x,y,s,col,f,asp){asp=asp||1;var k='stroke="#000" stroke-width="3.6" stroke-linecap="round" fill="none"',rx=26*asp,ex=11*asp,m='',ring='<ellipse cx="0" cy="-3" rx="'+7*asp+'" ry="8" fill="'+col+'" stroke="#000" stroke-width="3.6"/>',eyes='<ellipse cx="'+-ex+'" cy="-15" rx="3" ry="2" fill="#000"/><ellipse cx="'+ex+'" cy="-15" rx="3" ry="2" fill="#000"/>',smile='<path d="M-14 13Q0 24 14 13" '+k+'/>';
 if(f==='sad')m=eyes+ring+'<path d="M-12 22Q0 11 12 22" '+k+'/><path d="M'+(-ex)+' -11q-4 6 0 8q4-2 0-8z" fill="#29B0E6" stroke="#000" stroke-width="1.6"/>';
 else if(f==='wow')m='<ellipse cx="'+-ex+'" cy="-15" rx="3.6" ry="3" fill="#000"/><ellipse cx="'+ex+'" cy="-15" rx="3.6" ry="3" fill="#000"/><ellipse cx="0" cy="3" rx="'+9*asp+'" ry="11" fill="'+col+'" stroke="#000" stroke-width="3.6"/>';
 else if(f==='cool')m=eyes+ring+'<path d="M-19 11Q0 29 19 11" '+k+'/>';
 else if(f==='wink')m='<ellipse cx="'+-ex+'" cy="-15" rx="3" ry="2" fill="#000"/><path d="M'+(ex-4)+' -15h8" '+k+'/>'+ring+smile;
 else m=eyes+ring+smile;
 return '<g transform="translate('+x+','+y+') scale('+s+')"><path d="M0 30Q-6 42 0 56" '+k+' stroke-width="2"/><ellipse cx="0" cy="0" rx="'+rx+'" ry="30" fill="'+col+'" stroke="#000" stroke-width="4.5"/><path d="M0 29L-4 36H4Z" fill="#000" stroke="#000" stroke-width="2"/>'+m+'</g>';}
function bhArt(g){var s='';
 if(g==='bp')s=bSVG(40,50,.8,'#EE1A8C','happy',.9)+bSVG(100,40,1,'#FFE600','wow',1.1)+'<path d="M112 5l3 7 7 0-5 5 2 8-7-4-7 4 2-8-5-5 7 0z" fill="#fff" stroke="#000" stroke-width="2" transform="translate(-6,-4) scale(.9)"/>'+bSVG(160,55,.8,'#29B0E6','cool')+bSVG(205,38,.7,'#5DB846','love');
 else if(g==='cm')s=bSVG(40,36,.62,'#EE1A8C','happy')+bSVG(90,36,.62,'#EE1A8C','love')+bSVG(140,36,.62,'#EE1A8C','wow')+bSVG(40,86,.62,'#29B0E6','cool')+bSVG(90,86,.62,'#5DB846','happy')+bSVG(140,86,.62,'#FFE600','love')+'<path d="M170 60h50M210 50l12 10-12 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>';
 else if(g==='mt')s='<rect x="82" y="2" width="76" height="50" rx="10" fill="#fff" stroke="#000" stroke-width="4"/>'+bSVG(120,26,.42,'#EE3A2A','happy')+bSVG(36,82,.7,'#EE3A2A','love')+bSVG(120,86,.7,'#8B2A8F','wow')+bSVG(200,82,.7,'#EE3A2A','cool');
 else s=bSVG(35,50,.8,'#5DB846','happy')+bSVG(95,50,.8,'#FFE600','wink')+bSVG(155,50,.8,'#29B0E6','sad')+bSVG(212,50,.8,'#EE1A8C','cool');
 return '<svg viewBox="0 0 240 110" aria-hidden="true" style="width:100%;height:90px;display:block">'+s+'</svg>';}
function bhStarsHTML(n,sz){var s='',i;for(i=0;i<3;i++)s+='<svg width="'+sz+'" height="'+sz+'" viewBox="-12 -12 24 24" aria-hidden="true" style="display:inline-block;vertical-align:middle"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<n?'#FFE600':'#d4d4d4')+'" stroke="#000" stroke-width="2"/></svg>';return '<span role="img" aria-label="'+n+' of 3 stars">'+s+'</span>';}
function bhPick(){var tot=0;BHK.forEach(function(g){tot+=bhStars(g);});
 return '<h2><img src="'+IMG.cluster+'" alt="" style="height:64px;width:auto;vertical-align:middle;margin-right:8px">Balloon Heads</h2><p>Pick a game! Stars earned: <b>'+tot+'</b> of '+(BHK.length*BH.N*3)+'</p><div class="bhc"><div><img data-a="mos" src="'+IMG.mosaic+'" alt="Colorful Balloon Heads. Tap to change the colors." style="width:100%;max-height:50vh;object-fit:contain;border-radius:14px;cursor:pointer;filter:hue-rotate('+(S.hue||0)+'deg)"><p style="font-size:14px;margin:2px 0">Tap the picture to change the colors!</p></div><div class="bhg">'+BHK.map(function(g){var d=bhDone(g);return '<button class="card bgc" data-a="bhpick" data-id="'+g+'" aria-label="'+BHN[g][0]+', '+d+' of '+BH.N+' levels done">'+bhArt(g)+'<b>'+BHN[g][0]+'</b><span class="bd">'+BHN[g][1]+'</span><span class="bs">&#9733; '+bhStars(g)+' / '+(BH.N*3)+' &nbsp;&middot;&nbsp; Level '+Math.min(BH.N,d+1)+' of '+BH.N+'</span><span class="pb"><i style="width:'+Math.round(d/BH.N*100)+'%"></i></span></button>';}).join('')+'</div></div>';}
function bhLevels(){var g=S.bci,p=bhP(g),nx=bhNext(g),cur=(S.bcur&&bhOpen(g,S.bcur))?S.bcur:nx,h='<h2><img src="'+IMG.cluster+'" alt="" style="height:56px;width:auto;vertical-align:middle;margin-right:8px">'+BHN[g][0]+'</h2><p style="margin:2px auto">'+BHN[g][1]+'</p><p style="margin:2px auto">&#9733; <b>'+bhStars(g)+'</b> / '+(BH.N*3)+' &nbsp;&middot;&nbsp; <b>'+bhDone(g)+'</b> of '+BH.N+' levels done</p><div><button class="pink" data-a="bhlv" data-lv="'+nx+'">'+(bhDone(g)?'Continue: Level '+nx:'Play Level 1')+'</button></div>',w,i;
 for(w=0;w<BH.N/10;w++){h+='<h3 class="wn">World '+(w+1)+': '+BH.worlds[w]+'</h3><div class="lvg">';for(i=w*10+1;i<=w*10+10;i++){var ok=bhOpen(g,i),st=p[i]||0;h+='<button class="card lvb'+(ok?'':' miss')+(i%10===0?' boss':'')+(i===nx?' next':'')+'"'+(i===cur?' id="bhcur"':'')+(ok?'':' disabled')+' data-a="bhlv" data-lv="'+i+'" aria-label="Level '+i+(ok?(', '+st+' stars'):', locked')+'"><b>'+i+'</b>'+(ok?bhStarsHTML(st,13):'<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="#777" stroke="#000" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2.5"/></svg>')+'</button>';}h+='</div>';}
 return h;}
function bhResult(){var r=S.bres||{},g=S.bci,n=S.bl,fr=['stick','big','stretch','twig','wags'][n%5];
 if(S.bhm==='win')return '<div class="pop" style="text-align:center"><div class="bhw">'+ART[fr](0)+'</div><h2>Level '+n+' complete!</h2><div>'+bhStarsHTML(r.stars||1,44)+'</div><p>'+(r.stars===3?'Perfect! Amazing playing!':r.stars===2?'Great job! Can you get 3 stars?':'Well done! Try again for more stars!')+'</p>'+(r.score?'<p style="margin:2px auto">Score: <b>'+r.score+'</b></p>':'')+'<div>'+(n<BH.N?'<button class="pink" data-a="bhnext">Next level</button>':'')+'<button data-a="bhagain">Play again</button><button data-a="bhlist">All levels</button></div></div>';
 return '<div class="pop" style="text-align:center"><div class="bhw">'+ART[fr](0)+'</div><h2>Oh no! So close!</h2><p>'+(g==='cm'?'You ran out of moves.':g==='sad'?'Time ran out.':'Do not give up. Try again!')+' You can do it!</p><div><button class="pink" data-a="bhagain">Try again</button><button data-a="bhlist">All levels</button></div></div>';}
function bhEnd(res){var g=S.bci;S.bres=res;if(res.win){var b=S.bprog[g]=S.bprog[g]||{};b[S.bl]=Math.max(b[S.bl]||0,res.stars||1);saveBP();S.bhm='win';}else S.bhm='lose';render();}

/* ===== TWIGGLES - MEMORY MATCH (replaces the old Twiggles card game) ===== */
var MM=(function(){
var INK='#4a3b5c',SW='stroke="'+INK+'" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
function f(x,y,k,o){k=k||1;o=o||{};var e=o.eye||9*k,ey=y-(o.up||0),er=3.6*k;
  var s='<circle cx="'+(x-e)+'" cy="'+ey+'" r="'+er+'" fill="'+INK+'"/><circle cx="'+(x+e)+'" cy="'+ey+'" r="'+er+'" fill="'+INK+'"/>'+
  '<circle cx="'+(x-e+1.2*k)+'" cy="'+(ey-1.3*k)+'" r="'+1.2*k+'" fill="#fff"/><circle cx="'+(x+e+1.2*k)+'" cy="'+(ey-1.3*k)+'" r="'+1.2*k+'" fill="#fff"/>'+
  '<ellipse cx="'+(x-e-5*k)+'" cy="'+(ey+7*k)+'" rx="'+4.5*k+'" ry="'+3*k+'" fill="#ff9db5" opacity=".7"/><ellipse cx="'+(x+e+5*k)+'" cy="'+(ey+7*k)+'" rx="'+4.5*k+'" ry="'+3*k+'" fill="#ff9db5" opacity=".7"/>';
  if(!o.nomouth)s+='<path d="M'+(x-5*k)+' '+(ey+7*k)+'Q'+x+' '+(ey+14*k)+' '+(x+5*k)+' '+(ey+7*k)+'" fill="none" stroke="'+INK+'" stroke-width="'+2.6*k+'" stroke-linecap="round"/>';
  return s;}
function leaf(d,c){return '<path d="'+d+'" fill="'+(c||'#7fd48b')+'" '+SW+'/>';}
var ART={
apple:'<path d="M50 30C38 22 16 28 16 54c0 22 14 38 25 38 5 0 6-2 9-2s4 2 9 2c11 0 25-16 25-38 0-26-22-32-34-24z" fill="#ff6b7d" '+SW+'/><path d="M50 30c0-8 2-13 6-17" fill="none" stroke="#7a4e2d" stroke-width="4" stroke-linecap="round"/>'+leaf('M54 22c6-10 18-9 22-6-3 9-13 13-22 6z')+'<ellipse cx="29" cy="46" rx="4" ry="8" fill="#fff" opacity=".5" transform="rotate(20 29 46)"/>'+f(50,60,1.1),
banana:'<path d="M18 20C-2 68 38 102 90 78L87 66C54 76 36 52 38 22 38 12 20 12 18 20z" fill="#ffe15c" '+SW+'/><rect x="17" y="8" width="20" height="10" rx="4" fill="#9b7040" '+SW+'/><path d="M80 70l9 8" stroke="#9b7040" stroke-width="5" stroke-linecap="round"/>'+f(40,60,.85,{eye:6.5,nomouth:0}),
strawberry:'<path d="M50 92C26 80 12 56 17 40c4-13 16-15 33-15s29 2 33 15c5 16-9 40-33 52z" fill="#ff5f7a" '+SW+'/>'+[[32,48],[68,48],[50,38],[40,72],[60,72],[50,84],[27,62],[73,62]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="2.4" ry="3.4" fill="#ffe9a8"/>';}).join('')+leaf('M50 30l-16-8 10-2 6-10 6 10 10 2z','#6fd187')+f(50,58,1.1),
orange:'<circle cx="50" cy="56" r="35" fill="#ffa94d" '+SW+'/>'+leaf('M50 22c4-10 16-12 22-8-2 10-12 14-22 8z')+'<path d="M50 22v6" '+SW+' fill="none"/><ellipse cx="30" cy="44" rx="4" ry="8" fill="#fff" opacity=".5" transform="rotate(25 30 44)"/>'+f(50,58,1.1),
grapes:'<path d="M50 24c0-8 4-12 10-14" fill="none" stroke="#7a4e2d" stroke-width="4" stroke-linecap="round"/>'+leaf('M54 18c8-8 20-6 24-2-4 9-16 12-24 2z')+[[28,40],[50,38],[72,40],[38,58],[62,58],[50,76]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="14" fill="#a984e8" '+SW+'/><ellipse cx="'+(p[0]-5)+'" cy="'+(p[1]-5)+'" rx="2.5" ry="4" fill="#fff" opacity=".5"/>';}).join('')+f(50,56,.9,{nomouth:0}),
watermelon:'<path d="M6 34A44 44 0 0 0 94 34z" fill="#6fd187" '+SW+'/><path d="M13 34A37 37 0 0 0 87 34z" fill="#ff6b7d"/><path d="M13 34A37 37 0 0 0 87 34" fill="none" stroke="#e9f7c8" stroke-width="3"/>'+[[28,44],[72,44],[40,40],[60,40]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="2.4" ry="4" fill="'+INK+'"/>';}).join('')+f(50,52,1.1),
pineapple:'<path d="M50 34L38 6l9 14 3-18 3 18 9-14z" fill="#6fd187" '+SW+'/><path d="M42 38L22 16l24 12zM58 38l20-22-24 12z" fill="#52c177" '+SW+'/><ellipse cx="50" cy="66" rx="26" ry="30" fill="#ffd451" '+SW+'/><path d="M32 46l36 40M44 38l30 34M28 62l24 28M68 46L32 86M56 38L26 72M72 62L48 90" stroke="#e8a92a" stroke-width="2" fill="none" opacity=".7"/>'+f(50,66,1.1),
cherry:'<path d="M30 58C32 36 44 24 54 14M70 62C68 38 60 26 54 14" fill="none" stroke="#7a4e2d" stroke-width="4" stroke-linecap="round"/>'+leaf('M54 14c6-8 18-8 24-3-4 9-16 12-24 3z')+'<circle cx="30" cy="74" r="19" fill="#ff4f6d" '+SW+'/><circle cx="70" cy="78" r="19" fill="#ff4f6d" '+SW+'/><ellipse cx="22" cy="66" rx="3" ry="5" fill="#fff" opacity=".5"/><ellipse cx="62" cy="70" rx="3" ry="5" fill="#fff" opacity=".5"/>'+f(30,76,.7,{eye:7})+f(70,80,.7,{eye:7}),
pear:'<path d="M50 14c10 0 12 10 12 18 0 8 24 18 24 40 0 14-14 22-36 22S14 86 14 72c0-22 24-32 24-40 0-8 2-18 12-18z" fill="#c8e66a" '+SW+'/><path d="M50 14c0-6 2-9 5-11" fill="none" stroke="#7a4e2d" stroke-width="4" stroke-linecap="round"/>'+leaf('M54 16c6-8 16-8 22-4-4 8-14 11-22 4z')+'<ellipse cx="32" cy="66" rx="3.5" ry="8" fill="#fff" opacity=".5" transform="rotate(15 32 66)"/>'+f(50,70,1.15),
lemon:'<path d="M10 56c0-5 5-7 9-9 6-14 18-22 31-22s25 8 31 22c4 2 9 4 9 9s-5 7-9 9c-6 14-18 22-31 22s-25-8-31-22c-4-2-9-4-9-9z" fill="#ffe94d" '+SW+'/>'+leaf('M60 26c4-10 16-14 24-10-2 10-14 14-24 10z')+'<ellipse cx="32" cy="44" rx="4" ry="7" fill="#fff" opacity=".55" transform="rotate(25 32 44)"/>'+f(50,58,1.15),
cat:'<path d="M18 44L22 10l26 18zM82 44L78 10 52 28z" fill="#ffb86b" '+SW+'/><path d="M26 34l2-14 10 8zM74 34l-2-14-10 8z" fill="#ffa6c1"/><ellipse cx="50" cy="58" rx="36" ry="32" fill="#ffb86b" '+SW+'/><path d="M40 36l4 8M50 34v9M60 36l-4 8" stroke="#e6893a" stroke-width="3" stroke-linecap="round"/>'+f(50,58,1.1,{nomouth:1})+'<path d="M46 68l4 4 4-4z" fill="#ff7a9a"/><path d="M50 72v4M50 76q-5 5-10 1M50 76q5 5 10 1" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/><path d="M14 66l14 3M14 76l14-3M86 66l-14 3M86 76l-14-3" stroke="'+INK+'" stroke-width="2.2" stroke-linecap="round"/>',
dog:'<ellipse cx="16" cy="52" rx="12" ry="26" fill="#a8703a" '+SW+' transform="rotate(12 16 52)"/><ellipse cx="84" cy="52" rx="12" ry="26" fill="#a8703a" '+SW+' transform="rotate(-12 84 52)"/><ellipse cx="50" cy="56" rx="33" ry="33" fill="#e0aa72" '+SW+'/><ellipse cx="50" cy="70" rx="17" ry="13" fill="#f8e2c0"/>'+f(50,52,1.05,{nomouth:1})+'<ellipse cx="50" cy="63" rx="6" ry="4.5" fill="'+INK+'"/><path d="M50 67v5M50 72q-6 5-11 0M50 72q6 5 11 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/><path d="M45 77q5 10 10 0z" fill="#ff7a9a"/>',
rabbit:'<ellipse cx="35" cy="24" rx="10" ry="23" fill="#fff" '+SW+' transform="rotate(-8 35 24)"/><ellipse cx="65" cy="24" rx="10" ry="23" fill="#fff" '+SW+' transform="rotate(8 65 24)"/><ellipse cx="35" cy="26" rx="4.5" ry="15" fill="#ffb3c7" transform="rotate(-8 35 26)"/><ellipse cx="65" cy="26" rx="4.5" ry="15" fill="#ffb3c7" transform="rotate(8 65 26)"/><circle cx="50" cy="64" r="30" fill="#fff" '+SW+'/>'+f(50,62,1.05,{nomouth:1})+'<path d="M47 68l3 3 3-3z" fill="#ff7a9a"/><path d="M50 71v3M50 74q-5 4-9 0M50 74q5 4 9 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/><rect x="46.5" y="75" width="7" height="7" rx="2" fill="#fff" '+SW+'/>',
bear:'<circle cx="24" cy="32" r="13" fill="#b57b4a" '+SW+'/><circle cx="76" cy="32" r="13" fill="#b57b4a" '+SW+'/><circle cx="24" cy="32" r="6" fill="#e9b88a"/><circle cx="76" cy="32" r="6" fill="#e9b88a"/><circle cx="50" cy="56" r="34" fill="#c98e5a" '+SW+'/><ellipse cx="50" cy="68" rx="15" ry="12" fill="#f3d6b0"/>'+f(50,52,1.05,{nomouth:1})+'<ellipse cx="50" cy="63" rx="5.5" ry="4" fill="'+INK+'"/><path d="M50 67v4M50 71q-5 4-9 0M50 71q5 4 9 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/>',
pig:'<path d="M20 38L16 14l24 12zM80 38l4-24-24 12z" fill="#ff9db8" '+SW+'/><ellipse cx="50" cy="58" rx="36" ry="32" fill="#ffb3c7" '+SW+'/>'+f(50,50,1.1,{nomouth:1})+'<ellipse cx="50" cy="68" rx="16" ry="12" fill="#ff8fae" '+SW+'/><ellipse cx="44" cy="68" rx="2.6" ry="4" fill="'+INK+'"/><ellipse cx="56" cy="68" rx="2.6" ry="4" fill="'+INK+'"/><path d="M42 82q8 5 16 0" fill="none" stroke="'+INK+'" stroke-width="2.6" stroke-linecap="round"/>',
frog:'<ellipse cx="50" cy="64" rx="40" ry="28" fill="#7fd48b" '+SW+'/><circle cx="28" cy="34" r="16" fill="#7fd48b" '+SW+'/><circle cx="72" cy="34" r="16" fill="#7fd48b" '+SW+'/><circle cx="28" cy="34" r="10" fill="#fff" '+SW+'/><circle cx="72" cy="34" r="10" fill="#fff" '+SW+'/><circle cx="29" cy="35" r="5" fill="'+INK+'"/><circle cx="71" cy="35" r="5" fill="'+INK+'"/><circle cx="31" cy="33" r="1.6" fill="#fff"/><circle cx="73" cy="33" r="1.6" fill="#fff"/><ellipse cx="22" cy="68" rx="6" ry="4" fill="#ff9db5" opacity=".7"/><ellipse cx="78" cy="68" rx="6" ry="4" fill="#ff9db5" opacity=".7"/><path d="M28 64q22 24 44 0" fill="none" stroke="'+INK+'" stroke-width="3" stroke-linecap="round"/><circle cx="46" cy="58" r="1.8" fill="'+INK+'"/><circle cx="54" cy="58" r="1.8" fill="'+INK+'"/>',
lion:'<circle cx="50" cy="54" r="42" fill="#f08a3c" '+SW+'/>'+[0,1,2,3,4,5,6,7,8,9].map(function(i){var a=i*36*Math.PI/180;return '<circle cx="'+(50+Math.cos(a)*38).toFixed(1)+'" cy="'+(54+Math.sin(a)*38).toFixed(1)+'" r="9" fill="#f08a3c" '+SW+'/>';}).join('')+'<circle cx="50" cy="54" r="38" fill="#f08a3c"/><circle cx="26" cy="30" r="8" fill="#ffd27a" '+SW+'/><circle cx="74" cy="30" r="8" fill="#ffd27a" '+SW+'/><circle cx="50" cy="58" r="29" fill="#ffd27a" '+SW+'/>'+f(50,54,1.05,{nomouth:1})+'<path d="M45 62l5 4 5-4z" fill="#d9567a" '+SW+'/><path d="M50 66v4M50 70q-5 4-9 0M50 70q5 4 9 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/>',
panda:'<circle cx="24" cy="30" r="13" fill="#3a2f48" '+SW+'/><circle cx="76" cy="30" r="13" fill="#3a2f48" '+SW+'/><circle cx="50" cy="56" r="35" fill="#fff" '+SW+'/><ellipse cx="34" cy="50" rx="9" ry="12" fill="#3a2f48" transform="rotate(25 34 50)"/><ellipse cx="66" cy="50" rx="9" ry="12" fill="#3a2f48" transform="rotate(-25 66 50)"/><circle cx="35" cy="49" r="4" fill="#fff"/><circle cx="65" cy="49" r="4" fill="#fff"/><circle cx="35.5" cy="49.5" r="2.2" fill="'+INK+'"/><circle cx="64.5" cy="49.5" r="2.2" fill="'+INK+'"/><ellipse cx="50" cy="63" rx="6" ry="4.5" fill="#3a2f48"/><path d="M50 67v4M50 71q-5 4-9 0M50 71q5 4 9 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="25" cy="66" rx="5" ry="3.2" fill="#ff9db5" opacity=".7"/><ellipse cx="75" cy="66" rx="5" ry="3.2" fill="#ff9db5" opacity=".7"/>',
mouse:'<circle cx="22" cy="34" r="18" fill="#c9c9d9" '+SW+'/><circle cx="78" cy="34" r="18" fill="#c9c9d9" '+SW+'/><circle cx="22" cy="34" r="10" fill="#ffb3c7"/><circle cx="78" cy="34" r="10" fill="#ffb3c7"/><ellipse cx="50" cy="60" rx="32" ry="30" fill="#e2e2ef" '+SW+'/>'+f(50,56,1.05,{nomouth:1})+'<ellipse cx="50" cy="66" rx="4.5" ry="3.4" fill="#ff7a9a"/><path d="M50 69v3M50 72q-5 4-9 0M50 72q5 4 9 0" fill="none" stroke="'+INK+'" stroke-width="2.4" stroke-linecap="round"/><path d="M10 64l16 3M10 74l16-3M90 64l-16 3M90 74l-16-3" stroke="'+INK+'" stroke-width="2.2" stroke-linecap="round"/>',
chick:'<path d="M44 24c-2-8 0-14 4-16 2 6 4 8 4 16zM54 24c2-8 6-12 10-12-1 6-3 10-6 14z" fill="#ffe15c" '+SW+'/><circle cx="50" cy="58" r="36" fill="#ffe15c" '+SW+'/><path d="M10 60q-4 14 8 18zM90 60q4 14-8 18z" fill="#ffd23c" '+SW+'/>'+f(50,52,1.1,{nomouth:1})+'<path d="M42 62l8 12 8-12q-8-5-16 0z" fill="#ff9a3c" '+SW+'/>'
};
var SETS={
 fruit:{name:'Fruit Match',bk:'#b9ecd4',items:[['apple','Apple'],['banana','Banana'],['strawberry','Strawberry'],['orange','Orange'],['grapes','Grapes'],['watermelon','Melon'],['pineapple','Pineapple'],['cherry','Cherries'],['pear','Pear'],['lemon','Lemon']]},
 animal:{name:'Animal Match',bk:'#bfe3ff',items:[['cat','Cat'],['dog','Dog'],['rabbit','Rabbit'],['bear','Bear'],['pig','Pig'],['frog','Frog'],['lion','Lion'],['panda','Panda'],['mouse','Mouse'],['chick','Chick']]}
};

function svg(k){return '<svg viewBox="0 0 100 100" aria-hidden="true">'+ART[k]+'</svg>';}
var mode='fruit',pairs=6,cards=[],first=null,lock=false,tries=0,score=0,streak=0,left=0,secs=0,timer=0,started=false,paused=false,over=false,root=null,tmo=[],craf=0,parts=[],cv=null,cx=null,keyH=null;
try{var sv=JSON.parse(localStorage.getItem('twMemory')||'{}');if(sv.mode&&SETS[sv.mode])mode=sv.mode;if([2,6,8,10].indexOf(sv.pairs)>=0)pairs=sv.pairs;}catch(e){}
function save(){try{localStorage.setItem('twMemory',JSON.stringify({mode:mode,pairs:pairs}));}catch(e){}}
function tone(fq,d,type,vol,delay){if(!S.sfx||S.sv<=0)return;try{var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state==='suspended')A.resume();var t=A.currentTime+(delay||0),o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.value=fq;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(.002,(vol||.16)*S.sv),t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(A.destination);o.start(t);o.stop(t+d+.03);}catch(e){}}
var SFX={flip:function(){tone(520,.08,'triangle');},match:function(){[660,880,1100].forEach(function(n,i){tone(n,.16,'triangle',.18,i*.09);});},miss:function(){tone(300,.18,'sine',.14);tone(240,.22,'sine',.12,.12);},win:function(){[523,659,784,1047,784,1047,1319].forEach(function(n,i){tone(n,.22,'triangle',.2,i*.12);});}};
function fmt(s){return Math.floor(s/60)+':'+('0'+(s%60)).slice(-2);}
function menu(){
 return '<div class="mm-panel mm-menu"><div class="mm-hd"><div class="mm-mascot">'+IM('twig')+'</div><div><h1 class="mm-logo">TWIGGLES<small>MEMORY MATCH</small></h1><p class="mm-how">Tap a card to flip it. Tap another card to find its twin. Match all the pairs to win!</p></div></div>'+
 '<p class="mm-lab">1. Pick a game</p><div class="mm-row" role="group" aria-label="Game">'+['fruit','animal'].map(function(m){return '<button class="mm-mode" data-a="mmmode" data-v="'+m+'" aria-pressed="'+(m===mode)+'">'+svg(m==='fruit'?'apple':'cat')+'<span>'+SETS[m].name+'</span></button>';}).join('')+'</div>'+
 '<p class="mm-lab">2. Pick how many pairs</p><div class="mm-row" role="group" aria-label="Difficulty">'+[['Easy',2],['Medium',6],['Hard',8],['Expert',10]].map(function(l){return '<button class="mm-lvl" data-a="mmpairs" data-v="'+l[1]+'" aria-pressed="'+(l[1]===pairs)+'"><b>'+l[0]+'</b><span>'+l[1]+' pairs</span></button>';}).join('')+'</div>'+
 '<button class="mm-btn" data-a="mmplay">Play!</button></div>';}
function pick(m,p){if(m)mode=m;if(p)pairs=+p;save();}
/* confetti */
function fitCv(){if(!cv)return;var r=window.devicePixelRatio||1;cv.width=innerWidth*r;cv.height=innerHeight*r;cx.setTransform(r,0,0,r,0,0);}
var CC=['#EE1A8C','#FFE600','#5DB846','#29B0E6','#8B2A8F','#EE3A2A'];
function burst(x,y,n,big){for(var i=0;i<n;i++){var a=Math.random()*6.283,s=(big?5:3)+Math.random()*(big?9:5);parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-(big?5:3),l:70+Math.random()*50,c:CC[i%CC.length],z:6+Math.random()*7,r:Math.random()*6,vr:(Math.random()-.5)*.4,st:Math.random()<.45});}if(!craf)craf=requestAnimationFrame(loop);}
function starP(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();}
function loop(){if(!cx){craf=0;return;}cx.clearRect(0,0,innerWidth,innerHeight);for(var i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.28;p.vx*=.99;p.l--;p.r+=p.vr;if(p.l<=0){parts.splice(i,1);continue;}cx.globalAlpha=Math.min(1,p.l/30);cx.fillStyle=p.c;if(p.st){starP(cx,p.x,p.y,p.z*1.2);cx.fill();}else{cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillRect(-p.z/2,-p.z/4,p.z,p.z/2);cx.restore();}}cx.globalAlpha=1;craf=parts.length?requestAnimationFrame(loop):0;}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function q(s){return root.querySelector(s);}
function later(f,ms){var id=setTimeout(f,ms);tmo.push(id);return id;}
function stop(){clearInterval(timer);timer=0;tmo.forEach(clearTimeout);tmo=[];if(craf){cancelAnimationFrame(craf);craf=0;}parts=[];if(cv&&cv.parentNode)cv.parentNode.removeChild(cv);cv=cx=null;removeEventListener('resize',onResize);if(keyH){removeEventListener('keydown',keyH);keyH=null;}try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}root=null;}
function onResize(){fitCv();layout();}
function mount(el){stop();root=el;if(!root)return;
 root.innerHTML='<div class="mm-panel mm-g"><div class="mm-stats"><div class="mm-stat" id="mm-sc"><b>0</b><span>Score</span></div><div class="mm-stat" id="mm-tm"><b>0:00</b><span>Time</span></div><div class="mm-stat" id="mm-tr"><b>0</b><span>Tries</span></div><div class="mm-stat" id="mm-lf"><b>0</b><span>Pairs left</span></div></div><div class="mm-bw"><div class="mm-board" id="mm-board"></div></div><p class="mm-hint" id="mm-hint" role="status">Tap a card to flip it!</p>'+
 '<div class="mm-ctrls"><button class="mm-ctl" id="mm-pause" aria-label="Pause"><svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg><span>Pause</span></button><button class="mm-ctl" id="mm-restart" aria-label="Restart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg><span>Restart</span></button></div>'+
 '<div class="mm-veil" id="mm-pv" hidden><div class="mm-modal" role="dialog" aria-label="Paused"><h2>Paused</h2><p>Your cards are hiding. Take a break!</p><button class="mm-btn" id="mm-resume">Keep playing</button></div></div>'+
 '<div class="mm-veil" id="mm-wv" hidden><div class="mm-modal" role="dialog" aria-label="You won"><div class="mm-wm">'+IM('twig')+'</div><h2 id="mm-wt">You did it!</h2><div class="mm-starsrow" id="mm-ws"></div><p id="mm-wmsg"></p><div class="mm-res"><div><b id="mm-wsc">0</b><span>Score</span></div><div><b id="mm-wtm">0:00</b><span>Time</span></div><div><b id="mm-wtr">0</b><span>Tries</span></div></div><div class="mm-row"><button class="mm-btn" id="mm-again">Play Again</button><button class="mm-btn alt" id="mm-change">Change game</button></div></div></div></div>';
 cv=document.createElement('canvas');cv.className='mm-fx';document.body.appendChild(cv);cx=cv.getContext('2d');fitCv();addEventListener('resize',onResize);
 q('#mm-pause').onclick=function(){setPause(!paused);};q('#mm-resume').onclick=function(){setPause(false);};q('#mm-restart').onclick=function(){tone(480,.1);newGame();};
 q('#mm-again').onclick=newGame;q('#mm-change').onclick=function(){stopGame();S.gm='lv';render();};
 keyH=function(e){if(e.key==='Escape'&&!over)setPause(!paused);};addEventListener('keydown',keyH);
 newGame();}
function setStat(){if(!root)return;q('#mm-sc').firstChild.textContent=score;q('#mm-tm').firstChild.textContent=fmt(secs);q('#mm-tr').firstChild.textContent=tries;q('#mm-lf').firstChild.textContent=left;}
function bump(id){var e=q(id);if(!e)return;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');}
function startTimer(){if(timer)return;timer=setInterval(function(){if(!paused&&root){secs++;q('#mm-tm').firstChild.textContent=fmt(secs);}},1000);}
function setPause(on){if(over||!root)return;paused=on;q('#mm-pv').hidden=!on;q('#mm-pause span').textContent=on?'Resume':'Pause';}
function newGame(){clearInterval(timer);timer=0;tmo.forEach(clearTimeout);tmo=[];if(!root)return;var set=SETS[mode],items=set.items.slice().sort(function(){return Math.random()-.5;}).slice(0,pairs),deck=[];
 items.forEach(function(it){deck.push(it);deck.push(it);});deck.sort(function(){return Math.random()-.5;});
 first=null;lock=false;tries=0;score=0;streak=0;left=pairs;secs=0;started=false;paused=false;over=false;
 q('#mm-pv').hidden=true;q('#mm-wv').hidden=true;q('#mm-pause span').textContent='Pause';
 var b=q('#mm-board');b.innerHTML='';
 cards=deck.map(function(it,i){var c=document.createElement('button');c.className='mm-card';c.style.setProperty('--bk',set.bk);c.dataset.k=it[0];c.setAttribute('aria-label','Card '+(i+1)+', face down');
  c.innerHTML='<div class="mm-in"><div class="mm-f mm-back"><svg viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8l11 27 29 3-22 20 7 29-25-15-25 15 7-29L10 38l29-3z" fill="#fff" stroke="#fff" stroke-width="6" stroke-linejoin="round"/></svg></div><div class="mm-f mm-front">'+svg(it[0])+'<em>'+it[1]+'</em></div></div>';
  c.onclick=function(){flip(c,it);};b.appendChild(c);return c;});
 q('#mm-hint').textContent='Tap a card to flip it!';setStat();layout();}
function layout(){if(!root)return;var w=q('.mm-bw'),W=w.clientWidth,H=w.clientHeight,n=cards.length,gap=W<500?8:12,best=0,bc=2;
 for(var c=2;c<=6;c++){if(c>n)break;var rows=Math.ceil(n/c),s=Math.min((W-gap*(c-1))/c,(H-gap*(rows-1))/(rows*1.12));if(s>best){best=s;bc=c;}}
 best=Math.max(56,Math.min(best,200));var b=q('#mm-board');b.style.setProperty('--gap',gap+'px');b.style.gridTemplateColumns='repeat('+bc+',minmax(0,'+best+'px))';b.style.gridAutoRows=(best*1.12)+'px';
 cards.forEach(function(c){c.style.setProperty('--fs',Math.max(12,Math.min(24,best*.14))+'px');});}
function flip(c,it){if(lock||paused||over||c.classList.contains('up')||c.classList.contains('done'))return;
 if(!started){started=true;startTimer();}
 c.classList.add('up');c.setAttribute('aria-label',it[1]);SFX.flip();speak(it[1]);
 if(!first){first=c;q('#mm-hint').textContent='Now find the twin!';return;}
 tries++;bump('#mm-tr');var a=first;first=null;
 if(a.dataset.k===c.dataset.k){streak++;score+=100+(streak-1)*50;left--;bump('#mm-sc');bump('#mm-lf');lock=true;setStat();
  later(function(){a.classList.replace('up','done');c.classList.replace('up','done');SFX.match();
   [a,c].forEach(function(e){var r=e.getBoundingClientRect();if(!reduce)burst(r.left+r.width/2,r.top+r.height/2,22);});
   q('#mm-hint').textContent=streak>1?'Amazing! '+streak+' in a row!':'You found a pair!';lock=false;setStat();if(left===0)win();},520);}
 else{streak=0;lock=true;q('#mm-hint').textContent='Not a match. Remember where they are!';setStat();
  a.classList.add('shake');c.classList.add('shake');
  later(function(){SFX.miss();a.classList.remove('up','shake');c.classList.remove('up','shake');a.setAttribute('aria-label','Card, face down');c.setAttribute('aria-label','Card, face down');lock=false;},1100);}}
function win(){over=true;clearInterval(timer);timer=0;SFX.win();
 var st=tries<=pairs*1.5?3:(tries<=pairs*2.6?2:1),key='twBest-'+mode+pairs,best=null;
 try{best=+localStorage.getItem(key)||null;if(!best||tries<best){localStorage.setItem(key,tries);best=tries;}}catch(e){}
 var idx={2:1,6:2,8:3,10:4}[pairs],pg=S.prog.twig=S.prog.twig||{};pg[idx]=Math.max(pg[idx]||0,st);if(pairs===10)pg[5]=Math.max(pg[5]||0,st);saveP();
 q('#mm-ws').innerHTML=[0,1,2].map(function(i){return '<svg viewBox="-12 -12 24 24" class="'+(i<st?'on':'')+'"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<st?'#FFE600':'#e6e0ee')+'" stroke="#000" stroke-width="1.8" stroke-linejoin="round"/></svg>';}).join('');
 q('#mm-wt').textContent=st===3?'Super memory!':'You did it!';
 q('#mm-wmsg').textContent=(st===3?'You found every pair like a champion.':st===2?'Great job! Can you win with fewer tries?':'Well done! Try again for more stars.')+(best?' Best: '+best+' tries.':'');
 q('#mm-wsc').textContent=score;q('#mm-wtm').textContent=fmt(secs);q('#mm-wtr').textContent=tries;
 later(function(){if(!root)return;q('#mm-wv').hidden=false;if(!reduce){burst(innerWidth*.25,innerHeight*.4,60,true);burst(innerWidth*.75,innerHeight*.4,60,true);later(function(){burst(innerWidth*.5,innerHeight*.3,70,true);},350);}},350);}
return {menu:menu,pick:pick,mount:mount,stop:stop,pause:function(){if(root&&started&&!over)setPause(true);}};
})();

/* ===== TWIGGLES' QUEST: 6 levels x 5 stages = 30 puzzles. Progress: localStorage "stickQuest". No accounts, payments or ads. ===== */
var TQ=(function(){
var KEY='stickQuest',P={done:{}};
try{var pv=JSON.parse(localStorage.getItem(KEY));if(pv&&pv.done&&typeof pv.done==='object')P.done=pv.done;}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function shuf(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t;}return a;}
function pickN(a,n){return shuf(a).slice(0,n);}
function rnd(n){return Math.floor(Math.random()*n);}
function ids(n){var a=[],i;for(i=0;i<n;i++)a.push(i);return a;}
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var HC={pink:'#EE1160',yellow:'#FFE600',teal:'#1B9AAA',blue:'#2F6FDC',orange:'#F26B21',green:'#6DBE45',purple:'#8B2A8F'};
var HK=['pink','yellow','teal','blue','orange','green','purple'];
var BK='#000';

/* ---------- art: flat colours, thick black outlines, like the book ---------- */
/* ---------- THE CLEVER PEOPLE: one single design, used everywhere ----------
   Matches the book art + the character sheet:
   tall egg-shaped white head, thick black outline, ring nose, wide smile (two small dot eyes, like Hush in the book),
   big bushy fan of tapered hair strokes sitting on top of the head, thin stick body with a shallow-V arm line,
   hip bar, two straight legs and flat black oval shoes pointing outward.
   viewBox 0 0 100 135. Head centre (50,73). Hair fan origin (50,57). Same shapes every time (no randomness). */
var CP_HAIR=(function(){
 var ox=50,oy=57,n=40,a0=Math.PI-0.14,a1=2*Math.PI+0.14,w0=5.2,jit=[0,-3,4,-2,5,-4,2,-5,1],d='',mass='',i,t,a,R,c,sn,x0,y0,nx,ny,first,last;
 function f(v){return v.toFixed(1);}
 for(i=0;i<n;i++){t=i/(n-1);a=a0+(a1-a0)*t;c=Math.cos(a);sn=Math.sin(a);
  /* roots are spread along the top of the head, so the strokes fan out like a brush, not from one point */
  x0=ox+13*c;y0=oy+2.5*sn;nx=-sn*w0/2;ny=c*w0/2;
  R=Math.sqrt(Math.pow(27*c,2)+Math.pow(52*sn,2))+jit[i%9];
  d+='M'+f(x0-nx)+' '+f(y0-ny)+'L'+f(x0+c*R)+' '+f(y0+sn*R)+'L'+f(x0+nx)+' '+f(y0+ny)+'Z';
  mass+=(i?'L':'M')+f(x0+c*R*.5)+' '+f(y0+sn*R*.5);}
 /* the strokes fuse into one bushy mass at their roots */
 d+=mass+'L'+f(ox+13*Math.cos(a1))+' '+f(oy+2.5*Math.sin(a1))+'L'+f(ox+13*Math.cos(a0))+' '+f(oy+2.5*Math.sin(a0))+'Z';
 return d;})();
/* the Clever People in the book have two small dot eyes high on the face (see Hush). */
var CP_EYES=true;
function hairG(col){return '<path d="'+CP_HAIR+'" fill="'+col+'"/>';}
/* a Clever Person. options: head (head only), bald (no hair), wave (one arm up) */
function cpG(hc,o){o=o||{};var col=HC[hc]||hc||'#999',s='';
 if(!o.head){
  s+='<g fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">'+
   '<path d="M50 94V118"/>'+
   '<path d="'+(o.wave?'M50 108L36 104M50 108L63 92':'M50 108L35 104M50 108L65 103')+'"/>'+
   '<path d="M40 119L60 117M40 119V129M60 117V129"/></g>'+
   '<ellipse cx="34.5" cy="131" rx="7.6" ry="3.5" transform="rotate(-9 34.5 131)" fill="#000"/><ellipse cx="65.5" cy="131" rx="7.6" ry="3.5" transform="rotate(9 65.5 131)" fill="#000"/>';}
 if(!o.bald)s+=hairG(col);
 s+='<path d="M50 50C61 50 67 58.5 67 73C67 87.5 59 96.5 50 96.5C41 96.5 33 87.5 33 73C33 58.5 39 50 50 50Z" fill="#fff" stroke="#000" stroke-width="3.8" stroke-linejoin="round"/>'+
  '<ellipse cx="50" cy="70" rx="4.4" ry="4.9" fill="#fff" stroke="#000" stroke-width="3.9"/>'+
  '<path d="M41 79Q50 90.5 59 79" fill="none" stroke="#000" stroke-width="3.6" stroke-linecap="round"/>'+(CP_EYES?'<circle cx="43" cy="60" r="1.8"/><circle cx="57" cy="59.3" r="1.8"/>':'');
 return s;}
function cp(hc,o){o=o||{};return '<svg viewBox="'+(o.head?'8 4 84 96':'0 0 100 135')+'" class="tq-cp" aria-hidden="true">'+cpG(hc,o)+'</svg>';}
function hairSvg(hc){return '<svg viewBox="12 6 76 54" aria-hidden="true">'+hairG(HC[hc])+'</svg>';}
/* a pine tree like the book (viewBox 0 0 100 180) */
function treeG(crown,trunk,tall){crown=crown||'#1E6B45';trunk=trunk||'#96603A';
 var s=tall?'<path d="M42 70L37 180H63L58 70Z" fill="'+trunk+'" stroke="#000" stroke-width="4" stroke-linejoin="round"/>':'<path d="M41 120L37.6 180H62.4L59 120Z" fill="'+trunk+'" stroke="#000" stroke-width="4" stroke-linejoin="round"/>';
 (tall?[[34,90,46],[17,64,36],[0,42,26]]:[[53.6,134,50],[26.8,93.8,40],[0,61.6,28]]).forEach(function(t){var y0=t[0]+3,y1=t[1],hw=t[2],dy=y1-y0,cx=50;
  s+='<path d="M'+cx+' '+y0+'L'+(cx+hw*.4)+' '+(y0+dy*.44)+'L'+(cx+hw*.2)+' '+(y0+dy*.46)+'L'+(cx+hw)+' '+y1+'L'+(cx+hw*.25)+' '+(y1-dy*.07)+'L'+(cx-hw*.3)+' '+(y1-dy*.04)+'L'+(cx-hw)+' '+y1+'L'+(cx-hw*.24)+' '+(y0+dy*.48)+'L'+(cx-hw*.42)+' '+(y0+dy*.42)+'Z" fill="'+crown+'" stroke="#000" stroke-width="4" stroke-linejoin="round"/>';});
 return s;}
function treeSvg(crown){return '<svg viewBox="0 0 100 184" aria-hidden="true">'+treeG(crown)+'</svg>';}
function tw(h){return '<img class="tq-tw" src="'+IMG.twig+'" alt="Twiggles"'+(h?' style="height:'+h+'px"':'')+'>';}
/* icons, viewBox 0 0 60 60 */
var L1='stroke="#000" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
var ICG={
sun:function(){var r='',i,a;for(i=0;i<10;i++){a=i*Math.PI/5;r+='M'+(30+Math.cos(a)*16)+' '+(30+Math.sin(a)*16)+'L'+(30+Math.cos(a)*23)+' '+(30+Math.sin(a)*23);}return '<path d="'+r+'" '+L1+' fill="none"/><circle cx="30" cy="30" r="12" fill="#FFE600" '+L1+'/>';},
tree:function(){return '<rect x="27" y="40" width="6" height="14" fill="#96603A" '+L1+'/><path d="M30 5L45 28H37L50 46H10L23 28H15Z" fill="#1E6B45" '+L1+'/>';},
mountain:function(){return '<path d="M5 50L24 14L34 31L42 21L56 50Z" fill="#8E9094" '+L1+'/><path d="M24 14L17 28L24 24L31 28Z" fill="#fff" '+L1+'/>';},
lake:function(){return '<ellipse cx="30" cy="33" rx="25" ry="14" fill="#29B0E6" '+L1+'/><path d="M14 33q4-4 8 0M30 39q4-4 8 0M34 28q4-4 8 0" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';},
house:function(){return '<rect x="13" y="28" width="34" height="25" fill="#EE1160" '+L1+'/><path d="M8 30L30 8L52 30Z" fill="#2F4FA8" '+L1+'/><rect x="26" y="37" width="9" height="16" fill="#FFE600" '+L1+'/>';},
river:function(){return '<path d="M4 20Q17 6 30 20T56 20M4 40Q17 26 30 40T56 40" fill="none" stroke="#000" stroke-width="13" stroke-linecap="round"/><path d="M4 20Q17 6 30 20T56 20M4 40Q17 26 30 40T56 40" fill="none" stroke="#29B0E6" stroke-width="7" stroke-linecap="round"/>';},
star:function(){var p='',i,a,r;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;r=i%2?11:26;p+=(i?'L':'M')+(30+Math.cos(a)*r).toFixed(1)+' '+(32+Math.sin(a)*r).toFixed(1);}return '<path d="'+p+'Z" fill="#FFE600" '+L1+'/>';},
acorn:function(){return '<path d="M17 28Q17 52 30 55Q43 52 43 28Z" fill="#D9A066" '+L1+'/><path d="M13 29Q13 14 30 14Q47 14 47 29Z" fill="#96603A" '+L1+'/><path d="M30 14V7" '+L1+'/>';},
key:function(){return '<circle cx="18" cy="24" r="11" fill="#FFE600" '+L1+'/><circle cx="18" cy="24" r="4" fill="#fff" '+L1+'/><path d="M28 28L52 46M42 38L38 44M48 43L44 49" fill="none" stroke="#000" stroke-width="9" stroke-linecap="round"/><path d="M28 28L52 46M42 38L38 44M48 43L44 49" fill="none" stroke="#FFE600" stroke-width="4" stroke-linecap="round"/>';},
feather:function(){return '<path d="M10 52Q4 18 50 8Q46 44 10 52Z" fill="#29B0E6" '+L1+'/><path d="M10 52L40 18" fill="none" '+L1+'/>';},
mushroom:function(){return '<rect x="22" y="30" width="16" height="22" rx="5" fill="#fff" '+L1+'/><path d="M6 32Q30 -4 54 32Z" fill="#EE1160" '+L1+'/><circle cx="22" cy="22" r="3.5" fill="#fff"/><circle cx="36" cy="18" r="3" fill="#fff"/><circle cx="44" cy="27" r="2.6" fill="#fff"/>';},
leaf:function(){return '<path d="M10 50Q4 14 50 8Q54 46 10 50Z" fill="#7CC242" '+L1+'/><path d="M10 50Q28 30 42 16" fill="none" '+L1+'/>';},
paw:function(){return '<ellipse cx="30" cy="39" rx="12" ry="10" fill="#5a3a22" '+L1+'/><circle cx="14" cy="26" r="5.5" fill="#5a3a22" '+L1+'/><circle cx="25" cy="16" r="5.5" fill="#5a3a22" '+L1+'/><circle cx="37" cy="16" r="5.5" fill="#5a3a22" '+L1+'/><circle cx="47" cy="26" r="5.5" fill="#5a3a22" '+L1+'/>';},
dog:function(){return '<path d="M12 24L6 6L24 16ZM48 24L54 6L36 16Z" fill="#1B9AAA" '+L1+'/><circle cx="30" cy="32" r="19" fill="#29B0E6" '+L1+'/><circle cx="23" cy="27" r="3" fill="#000"/><circle cx="37" cy="27" r="3" fill="#000"/><ellipse cx="30" cy="36" rx="5" ry="3.5" fill="#000"/><path d="M24 43Q30 50 36 43" fill="#EE1160" '+L1+'/>';},
bird:function(){return '<path d="M20 50V56M32 50V56" '+L1+'/><ellipse cx="28" cy="36" rx="18" ry="14" fill="#FFE600" '+L1+'/><circle cx="42" cy="22" r="10" fill="#FFE600" '+L1+'/><path d="M50 20L58 24L50 28Z" fill="#F26B21" '+L1+'/><circle cx="44" cy="20" r="2.4" fill="#000"/><path d="M14 36Q24 26 30 40" fill="#F26B21" '+L1+'/>';},
carrot:function(){return '<path d="M38 16L54 26L12 54Z" fill="#F26B21" transform="rotate(-8 30 36)" '+L1+'/><path d="M40 14L44 4M44 18L54 12M36 20L30 8" fill="none" stroke="#7CC242" stroke-width="5" stroke-linecap="round"/>';},
bunny:function(){return '<ellipse cx="22" cy="12" rx="5" ry="11" fill="#fff" '+L1+'/><ellipse cx="38" cy="12" rx="5" ry="11" fill="#fff" '+L1+'/><circle cx="30" cy="32" r="17" fill="#fff" '+L1+'/><circle cx="24" cy="29" r="2.6" fill="#000"/><circle cx="36" cy="29" r="2.6" fill="#000"/><ellipse cx="30" cy="36" rx="3.4" ry="2.6" fill="#EE1160"/><path d="M30 38V42M24 43Q30 47 36 43" fill="none" '+L1+'/>';},
flower:function(){var r='',i,a;for(i=0;i<6;i++){a=i*Math.PI/3;r+='<circle cx="'+(30+Math.cos(a)*14).toFixed(1)+'" cy="'+(30+Math.sin(a)*14).toFixed(1)+'" r="9" fill="#EE1160" '+L1+'/>';}return r+'<circle cx="30" cy="30" r="8" fill="#FFE600" '+L1+'/>';},
heart:function(){return '<path d="M30 52C8 36 6 20 16 14C24 10 29 16 30 20C31 16 36 10 44 14C54 20 52 36 30 52Z" fill="#EE1160" '+L1+'/>';},
moon:function(){return '<path d="M38 6A24 24 0 1 0 54 40A19 19 0 1 1 38 6Z" fill="#FFE600" '+L1+'/>';},
wtree:function(){return '<rect x="25" y="38" width="11" height="17" fill="#8E9094" '+L1+'/><path d="M30 2L36 12L48 6L44 18L57 22L45 29L55 40L40 38L34 48L28 38L14 46L18 33L4 28L17 22L10 9L24 14Z" fill="#2F55B0" '+L1+'/><ellipse cx="24" cy="24" rx="3" ry="5" fill="#FFE600"/><ellipse cx="37" cy="24" rx="3" ry="5" fill="#FFE600"/>';},
rock:function(){return '<path d="M6 50Q4 26 20 20Q32 12 44 24Q56 32 54 50Z" fill="#8E9094" '+L1+'/><path d="M16 34Q22 26 30 28" fill="none" stroke="#C7C8CA" stroke-width="3" stroke-linecap="round"/>';},
bush:function(){return '<circle cx="18" cy="38" r="14" fill="#4DA84D" '+L1+'/><circle cx="34" cy="32" r="17" fill="#4DA84D" '+L1+'/><circle cx="44" cy="42" r="11" fill="#4DA84D" '+L1+'/>';},
pebble:function(){return '<ellipse cx="30" cy="38" rx="20" ry="13" fill="#C7C8CA" '+L1+'/>';},
bridge:function(){return '<path d="M2 40Q30 10 58 40" fill="none" stroke="#000" stroke-width="13" stroke-linecap="round"/><path d="M2 40Q30 10 58 40" fill="none" stroke="#D9A066" stroke-width="7" stroke-linecap="round"/>';}
};
function icG(k){return ICG[k]();}
function ic(k){return '<svg viewBox="0 0 60 60" class="tq-ic" aria-hidden="true">'+ICG[k]()+'</svg>';}
function arrowSvg(d){var r={up:0,right:90,down:180,left:270}[d];return '<svg viewBox="0 0 40 40" aria-hidden="true"><g transform="rotate('+r+' 20 20)"><path d="M20 5L33 20H25V34H15V20H7Z" fill="#7CC242" stroke="#000" stroke-width="3" stroke-linejoin="round"/></g></svg>';}
function starSvg(on){var p='',i,a,r;for(i=0;i<10;i++){a=-Math.PI/2+i*Math.PI/5;r=i%2?10:24;p+=(i?'L':'M')+(30+Math.cos(a)*r).toFixed(1)+' '+(32+Math.sin(a)*r).toFixed(1);}return '<svg viewBox="0 0 60 60"><path d="'+p+'Z" fill="'+(on?'#FFE600':'#e8e4ee')+'" stroke="#000" stroke-width="3.4" stroke-linejoin="round"/></svg>';}
/* the map from Hush: viewBox 0 0 300 200 */
function mapG(){
 return '<rect x="3" y="3" width="294" height="194" rx="8" fill="#FFFBE6" stroke="#000" stroke-width="5"/>'+
 '<path d="M52 168C84 140 70 108 112 100C150 92 160 124 200 108C236 94 214 64 250 52" fill="none" stroke="#000" stroke-width="15" stroke-linecap="round"/><path d="M52 168C84 140 70 108 112 100C150 92 160 124 200 108C236 94 214 64 250 52" fill="none" stroke="#F4C86A" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 0"/>'+
 '<g transform="translate(14,14) scale(1.1)">'+icG('sun')+'</g><g transform="translate(100,6) scale(1.3)">'+icG('mountain')+'</g>'+
 '<g transform="translate(236,6) scale(1.1)">'+icG('wtree')+'</g><g transform="translate(8,118) scale(1.2)">'+icG('house')+'</g>'+
 '<g transform="translate(118,128) scale(1.2)">'+icG('lake')+'</g><g transform="translate(222,126) scale(1.15)">'+icG('tree')+'</g>';}
function mapSvg(){return '<svg viewBox="0 0 300 200" aria-hidden="true">'+mapG()+'</svg>';}
function mapTile(c,r,cols,rows){var w=300/cols,h=200/rows;return '<svg viewBox="'+(c*w)+' '+(r*h)+' '+w+' '+h+'" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+mapG()+'</svg>';}

/* ---------- sounds: gentle ---------- */
function snd(k){try{if(k==='ok'){beep(660,.1);setTimeout(function(){beep(880,.14);},110);}else if(k==='no'){beep(300,.16);}else if(k==='win'){[523,659,784,1047].forEach(function(f,i){setTimeout(function(){beep(f,.2);},i*130);});}else if(k==='tap'){beep(520,.06);}else if(typeof k==='number'){beep(k,.28);}}catch(e){}}
function say(t){try{speak(t);}catch(e){}}

/* ---------- drag and drop + tap-to-place (works for little fingers) ---------- */
function dnd(root,o){
 var sel=null,dr=null,ghost=null;
 function unsel(){if(sel){sel.classList.remove('sel');sel=null;}root.classList.remove('picking');}
 function setSel(ch){unsel();sel=ch;ch.classList.add('sel');root.classList.add('picking');snd('tap');}
 function shake(a,b){[a,b].forEach(function(x){if(!x)return;x.classList.add('shk');setTimeout(function(){x.classList.remove('shk');},500);});}
 function place(ch,sl){
  if(!ch||!sl||ch.classList.contains('used'))return;
  if(sl.classList.contains('full')&&!o.multi)return;
  if(o.accept(ch,sl)){unsel();o.ok(ch,sl);}else{unsel();shake(ch,sl);snd('no');if(o.bad)o.bad(ch,sl);}
 }
 root.addEventListener('pointerdown',function(e){
  if(o.lock&&o.lock())return;
  var ch=e.target.closest&&e.target.closest('.tq-chip');
  if(ch&&root.contains(ch)&&!ch.classList.contains('used')){dr={ch:ch,x:e.clientX,y:e.clientY,id:e.pointerId,mv:false};try{ch.setPointerCapture(e.pointerId);}catch(x){}return;}
  var sl=e.target.closest&&e.target.closest('.tq-slot');
  if(sl&&sel){place(sel,sl);}
 });
 root.addEventListener('pointermove',function(e){
  if(!dr||e.pointerId!==dr.id)return;
  if(!dr.mv&&Math.abs(e.clientX-dr.x)+Math.abs(e.clientY-dr.y)>10){
   dr.mv=true;ghost=dr.ch.cloneNode(true);ghost.className=dr.ch.className.replace(/\b(sel|lift)\b/g,'')+' tq-ghost';
   var r=dr.ch.getBoundingClientRect();ghost.style.cssText='position:fixed;pointer-events:none;z-index:60;width:'+r.width+'px;height:'+r.height+'px;margin:0';
   document.body.appendChild(ghost);dr.ch.classList.add('lift');}
  if(ghost){var w=ghost.offsetWidth,h=ghost.offsetHeight;ghost.style.left=(e.clientX-w/2)+'px';ghost.style.top=(e.clientY-h/2)+'px';}
 });
 function end(e,cancel){
  if(!dr||e.pointerId!==dr.id)return;
  var d=dr;dr=null;if(ghost){ghost.parentNode&&ghost.parentNode.removeChild(ghost);ghost=null;}
  d.ch.classList.remove('lift');try{d.ch.releasePointerCapture(e.pointerId);}catch(x){}
  if(cancel)return;
  if(d.mv){var el=document.elementFromPoint(e.clientX,e.clientY),sl=el&&el.closest&&el.closest('.tq-slot');if(sl&&root.contains(sl))place(d.ch,sl);}
  else{if(sel===d.ch)unsel();else setSel(d.ch);}
 }
 root.addEventListener('pointerup',function(e){end(e,false);});
 root.addEventListener('pointercancel',function(e){end(e,true);});
}
/* "tap what you find" engine: targets are .tq-t, look-alikes are .tq-d */
function finder(c,root,total,o){
 var got=0;o=o||{};
 root.addEventListener('pointerdown',function(e){
  var t=e.target.closest&&e.target.closest('.tq-t');
  if(t&&!t.classList.contains('found')){t.classList.add('found');t.removeAttribute('data-t');got++;snd('ok');if(o.found)o.found(t,got);c.prog(got,total);c.idle();if(got>=total)c.later(function(){if(o.done)o.done();else c.win();},700);return;}
  var d=e.target.closest&&e.target.closest('.tq-d');
  if(d){d.classList.remove('shk');void d.getBoundingClientRect();d.classList.add('shk');snd('no');c.miss();}
 });
 return {got:function(){return got;}};
}
function flash(el){if(!el)return;(el.length?[].slice.call(el):[el]).forEach(function(e){e.classList.remove('tq-hl');void e.getBoundingClientRect();e.classList.add('tq-hl');setTimeout(function(){e.classList.remove('tq-hl');},3200);});}
function hitC(x,y,r,cls,attr){return '<circle class="tq-hitc '+(cls||'')+'" cx="'+x+'" cy="'+y+'" r="'+r+'" '+(attr||'')+'/>';}

/* ---------- helpers used by stages ---------- */
function ringAt(hc){if(!hc||!hc.parentNode)return;var r=document.createElementNS('http://www.w3.org/2000/svg','circle');r.setAttribute('cx',hc.getAttribute('cx'));r.setAttribute('cy',hc.getAttribute('cy'));r.setAttribute('r',(+hc.getAttribute('r'))+6);r.setAttribute('class','tq-ringh');hc.parentNode.appendChild(r);setTimeout(function(){if(r.parentNode)r.parentNode.removeChild(r);},3600);}
function hintFind(root){var t=root.querySelector('.tq-t:not(.found)');if(t)ringAt(t.querySelector('.tq-hitc'));}
function svgOpen(vb,extra){return '<svg class="tq-sv" viewBox="'+vb+'" '+(extra||'')+'>';}
function optBtn(inner,ok,extra){return '<button class="tq-opt" '+(ok?'data-ok="1" ':'')+(extra||'')+'>'+inner+'</button>';}
var CN={pink:'pink',yellow:'yellow',teal:'teal',blue:'blue',orange:'orange',green:'green',purple:'purple'};

/* =================== LEVEL 1: THE HIDDEN CLEVER PEOPLE =================== */
/* 1-1 find the hidden people */
function s11(c){
 var n=c.easy?3:5,TS=[{x:56,s:.95,d:1},{x:136,s:.8,d:-1},{x:214,s:1,d:1},{x:294,s:.82,d:-1},{x:354,s:.7,d:1}],
  who=shuf(ids(5)).slice(0,n),cols=pickN(HK,n),h=svgOpen('0 0 400 240','data-kind="find"'),hits='';
 TS.forEach(function(t,i){var k=who.indexOf(i);
  if(k>=0){var ps=.8*t.s,px=t.x+t.d*14*t.s,py=224-135*ps;
   h+='<g class="tq-t" data-t="1" data-i="'+i+'"><g transform="translate('+(px-50*ps)+','+py+') scale('+ps+')"><g class="pi" style="transition:transform .5s ease">'+cpG(cols[k])+'</g></g></g>';
   hits+=hitC(px,py+58*ps,Math.max(24,26*t.s),'','data-h="'+i+'"');}
  h+='<g transform="translate('+(t.x-50*t.s)+','+(226-180*t.s)+') scale('+t.s+')">'+treeG(null,null,1)+'</g>';});
 /* hit circles sit on top of the trees; they belong to their target group via data-i */
 h+=hits+'</svg>';
 c.play.innerHTML='<div class="tq-cnt"></div>'+h;c.cnt(n,cols);
 /* clicks on the hit circle: find the group by index */
 var root=c.play;
 root.addEventListener('pointerdown',function(e){var hc=e.target.closest&&e.target.closest('[data-h]');if(!hc)return;
  var i=hc.getAttribute('data-h'),g=root.querySelector('.tq-t[data-i="'+i+'"]');if(!g||g.classList.contains('found'))return;
  g.classList.add('found');g.removeAttribute('data-t');hc.parentNode.removeChild(hc);
  var pi=g.querySelector('.pi'),d=TS[i].d;pi.style.transform='translate('+(d*58)+'px,0)';
  snd('ok');found++;c.prog(found);c.idle();if(found>=n)c.later(c.win,800);});
 var found=0;
 c.hint=function(){var hc=root.querySelector('[data-h]');ringAt(hc);};
}
/* 1-2 match the Clever People to their hiding places */
function s12(c){
 var n=c.easy?3:4,cols=pickN(HK,n),left=n,h='<div class="tq-row" data-kind="drag">';
 cols.forEach(function(k){h+='<div class="tq-slot tq-tree" data-n="'+k+'"><svg viewBox="0 0 150 190"><g class="pf" transform="translate(54,90) scale(.7)"></g><g transform="translate(25,4)">'+treeG(null,null,1)+'</g><circle cx="75" cy="46" r="14" fill="'+HC[k]+'" stroke="#000" stroke-width="4"/></svg></div>';});
 h+='</div><div class="tq-row">';shuf(cols).forEach(function(k){h+='<div class="tq-chip" data-k="'+k+'">'+cp(k)+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},
  ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.querySelector('.pf').innerHTML=cpG(ch.dataset.k);snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}
/* 1-3 spot the differences */
function s13(c){
 var nd=c.easy?3:4,hv=pickN(HK,3),found=0;
 var DF=[{x:62,y:126},{x:100,y:76},{x:138,y:126},{x:34,y:79}].slice(0,nd);
 function panel(right){var s='<svg viewBox="0 0 200 170" data-kind="diff" '+(right?'data-r="1"':'')+'>';
  var T=[{x:34,s:.7},{x:100,s:.8},{x:166,s:.66}];
  T.forEach(function(t,i){if(right&&i===1&&nd>=2)return;s+='<g transform="translate('+(t.x-50*t.s)+','+(152-180*t.s)+') scale('+t.s+')">'+treeG(right&&i===0&&nd>=4?'#EE1160':null,null,1)+'</g>';});
  [{x:62,k:hv[0]},{x:100,k:hv[1]},{x:138,k:hv[2]}].forEach(function(p,i){if(right&&i===2)return;var col=(right&&i===0)?(hv[0]==='blue'?'orange':'blue'):p.k,ps=.46;s+='<g transform="translate('+(p.x-50*ps)+','+(166-135*ps)+') scale('+ps+')">'+cpG(col)+'</g>';});
  DF.forEach(function(d,i){s+='<g class="dg" data-i="'+i+'">'+hitC(d.x,d.y,24,'','data-d="'+i+'"')+'</g>';});
  return s+'</svg>';}
 c.play.innerHTML='<div class="tq-cnt"></div><div class="tq-diff">'+panel(false)+panel(true)+'</div>';c.cnt(nd);
 c.play.addEventListener('pointerdown',function(e){var sv=e.target.closest&&e.target.closest('svg');if(!sv)return;var hc=e.target.closest('[data-d]');
  if(!hc){c.miss();return;}var i=hc.getAttribute('data-d');if(sv.querySelector('.tq-ring[data-i="'+i+'"]'))return;
  [].forEach.call(c.play.querySelectorAll('svg'),function(v){var d=DF[i],r=document.createElementNS('http://www.w3.org/2000/svg','circle');r.setAttribute('class','tq-ring');r.setAttribute('data-i',i);r.setAttribute('cx',d.x);r.setAttribute('cy',d.y);r.setAttribute('r',26);v.appendChild(r);});
  found++;snd('ok');c.prog(found);c.idle();if(found>=nd)c.later(c.win,800);});
 c.hint=function(){var done={};[].forEach.call(c.play.querySelectorAll('.tq-ring'),function(r){done[r.getAttribute('data-i')]=1;});
  for(var i=0;i<nd;i++)if(!done[i]){var hc=c.play.querySelectorAll('svg')[1].querySelector('[data-d="'+i+'"]');ringAt(hc);return;}};
}
/* 1-4 remember who hides where */
function s14(c){
 var n=c.easy?3:4,xs=n===3?[80,200,320]:[55,150,245,340],s=n===3?.95:.8,cols=pickN(HK,n),ps=.78,phase='show',order=[],cur=-1,found=0,h=svgOpen('0 0 400 240','data-kind="hide"');
 function standX(i){return xs[i]+44*s;}
 xs.forEach(function(tx,i){var px=standX(i);
  h+='<g transform="translate('+(px-50*ps)+','+(226-135*ps)+') scale('+ps+')"><g class="pi" data-i="'+i+'" style="transition:transform .7s ease,opacity .5s">'+cpG(cols[i])+'</g></g>';
  h+='<g transform="translate('+(tx-50*s)+','+(226-180*s)+') scale('+s+')">'+treeG(null,null,1)+'</g>';});
 xs.forEach(function(tx,i){h+='<rect class="tq-hit" data-i="'+i+'" x="'+(tx-48*s)+'" y="'+(226-184*s)+'" width="'+(96*s)+'" height="'+(184*s)+'" fill="rgba(255,255,255,.001)" style="pointer-events:all"/>';});
 h+='</svg>';
 c.play.innerHTML='<div class="tq-ask" id="ask"></div>'+h+'<button class="tq-bt" id="rdy" style="width:auto;padding:6px 30px">I remember!</button>';
 var ask=c.play.querySelector('#ask'),rdy=c.play.querySelector('#rdy');
 function pi(i){return c.play.querySelector('.pi[data-i="'+i+'"]');}
 function dx(i){return -(standX(i)-xs[i])/ps;}
 function hideAll(){phase='hiding';rdy.style.display='none';ids(n).forEach(function(i){pi(i).style.transform='translate('+dx(i)+'px,0)';c.later(function(){pi(i).style.opacity=0;},720);});
  c.later(function(){order=shuf(ids(n));found=0;nextQ();},1000);}
 function nextQ(){if(found>=n){c.later(c.win,500);return;}cur=order[found];phase='ask';ask.innerHTML='<span>Where is</span>'+cp(cols[cur],{head:1})+'<span>?</span>';c.say('Where is this hair? Tap the tree!');}
 function peek(i,ms){var p=pi(i);p.style.opacity=1;p.style.transform='translate('+(dx(i)*.62)+'px,0)';c.later(function(){if(phase!=='done'&&!p.classList.contains('out')){p.style.transform='translate('+dx(i)+'px,0)';c.later(function(){if(!p.classList.contains('out'))p.style.opacity=0;},650);}},ms||1300);}
 rdy.onclick=function(){if(phase==='show')hideAll();};
 c.say('Look! Remember who hides behind each tree.');ask.innerHTML='<span>Remember!</span>';
 c.play.addEventListener('pointerdown',function(e){var r=e.target.closest&&e.target.closest('.tq-hit');if(!r||phase!=='ask')return;c.idle();
  var i=+r.getAttribute('data-i');if(pi(i).classList.contains('out'))return;
  if(i===cur){var p=pi(i);p.classList.add('out');p.style.opacity=1;p.style.transform='translate(0,0)';snd('ok');found++;phase='wait';ask.innerHTML='<span>Yes!</span>';c.later(nextQ,1000);}
  else{snd('no');c.miss();phase='wait';var t=r;t.classList.add('shk');peek(i,1000);ask.innerHTML='<span>That is</span>'+cp(cols[i],{head:1})+'<span>hair. Try again!</span>';c.later(function(){phase='ask';nextQ();},1700);}
 });
 c.later(function(){if(phase==='show')hideAll();},14000);
 c.hint=function(){if(phase==='ask'){peek(cur,1500);}else if(phase==='show'){c.say('Look at each tree and the hair beside it.');}};
}
/* 1-5 forest observation: count and compare */
function s15(c){
 var cs=pickN(HK,4),counts=[3,2,2,1],spots=shuf(ids(8)),pl=[],q=0,h=svgOpen('0 0 400 240','data-kind="choice"');
 counts.forEach(function(k,ci){for(var j=0;j<k;j++)pl.push(cs[ci]);});
 var pos=[];[0,1].forEach(function(r){[62,146,254,338].forEach(function(x){pos.push([x,r?228:152]);});});
 [62,150,250,338].forEach(function(x,i){h+='<g transform="translate('+(x-50*.4)+','+(78-184*.42)+') scale(.42)">'+treeG(null,null,1)+'</g>';});
 var ps=.5;spots.forEach(function(sp,i){var p=pos[sp],k=pl[i];h+='<g transform="translate('+(p[0]-50*ps)+','+(p[1]-135*ps)+') scale('+ps+')">'+cpG(k)+'</g>'+hitC(p[0],p[1]-30,24,'','data-k="'+k+'"');});
 h+='</svg>';
 c.play.innerHTML='<div class="tq-ask" id="ask" style="display:none"></div>'+h+'<div class="tq-opts" id="opts"></div>';
 var ask=c.play.querySelector('#ask'),opts=c.play.querySelector('#opts');
 var Q=[
  function(){var k=cs[1];return {t:'How many people have <b>'+CN[k]+'</b> hair?',o:shuf([1,2,3]).map(function(v){return {h:''+v,ok:v===2};}),hl:k};},
  function(){return {t:'How many trees are there?',o:shuf([3,4,5]).map(function(v){return {h:''+v,ok:v===4};}),hl:'tree'};},
  function(){return {t:'Which hair color is there the <b>most</b>?',o:shuf([cs[0],cs[1],cs[3]]).map(function(k){return {h:hairSvg(k),ok:k===cs[0]};}),hl:cs[0]};}];
 var cq=null;
 function show(){cq=Q[q]();ask.innerHTML=cq.t;c.say(ask.textContent);opts.innerHTML=cq.o.map(function(o){return optBtn(o.h,o.ok);}).join('');}
 opts.addEventListener('click',function(e){var b=e.target.closest('.tq-opt');if(!b)return;c.idle();
  if(b.hasAttribute('data-ok')){b.classList.add('good');snd('ok');q++;opts.style.pointerEvents='none';c.later(function(){opts.style.pointerEvents='';if(q>=(c.easy?2:3))c.win();else show();},800);}
  else{b.classList.add('shk');snd('no');c.miss();c.later(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){if(cq.hl==='tree'){c.say('Count the trees at the top.');return;}[].forEach.call(c.play.querySelectorAll('[data-k="'+cq.hl+'"]'),ringAt);};
 show();
}

/* =================== LEVEL 2: THE COLORFUL HAIR MYSTERY =================== */
/* 2-1 give each person the hair color of their bubble */
function s21(c){
 var n=c.easy?3:4,cols=pickN(HK,n),left=n,h='<div class="tq-row" data-kind="drag">';
 cols.forEach(function(k){h+='<div class="tq-slot tq-bp" data-n="'+k+'"><div class="tq-wish" style="background:'+HC[k]+'"></div><svg viewBox="0 0 100 135">'+cpG('#999',{bald:1})+'</svg></div>';});
 h+='</div><div class="tq-row">';shuf(cols).forEach(function(k){h+='<div class="tq-chip" data-k="'+k+'">'+hairSvg(k)+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},
  ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.querySelector('svg').innerHTML=cpG(ch.dataset.k);snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}
/* 2-2 complete the color pattern */
function s22(c){
 var PT=[[0,1,0,1,0,1],[0,0,1,0,0,1],[0,1,2,0,1,2],[0,1,1,0,1,1]].slice(0,c.easy?3:4),r=0,ans,cols;
 c.play.innerHTML='<div class="tq-ask" id="ask" style="display:none">What comes next?</div><div class="tq-row" id="row" data-kind="choice"></div><div class="tq-opts" id="opts"></div>';
 var row=c.play.querySelector('#row'),opts=c.play.querySelector('#opts');
 function round(){var pt=PT[r];cols=pickN(HK,3);var seq=pt.map(function(i){return cols[i];});ans=seq[5];
  row.innerHTML=seq.slice(0,5).map(function(k){return '<div class="tq-opt" style="border-width:3px;min-width:0;min-height:0;padding:2px;cursor:default">'+cp(k,{head:1})+'</div>';}).join('')+'<div class="tq-opt" id="qm" style="border-style:dashed;cursor:default;min-width:70px">?</div>';
  var o=cols.slice(0,pt.indexOf(2)>=0?3:2);if(o.indexOf(ans)<0)o[0]=ans;var extra=HK.filter(function(k){return o.indexOf(k)<0;});if(o.length<3)o.push(extra[rnd(extra.length)]);
  opts.innerHTML=shuf(o).map(function(k){return optBtn(cp(k,{head:1}),k===ans,'data-k="'+k+'"');}).join('');c.say('What comes next?');}
 opts.addEventListener('click',function(e){var b=e.target.closest('.tq-opt');if(!b)return;c.idle();
  if(b.hasAttribute('data-ok')){b.classList.add('good');c.play.querySelector('#qm').innerHTML=cp(ans,{head:1});snd('ok');opts.style.pointerEvents='none';r++;c.later(function(){opts.style.pointerEvents='';if(r>=PT.length)c.win();else round();},900);}
  else{b.classList.add('shk');snd('no');c.miss();c.later(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){flash(opts.querySelector('[data-ok]'));};
 round();
}
/* 2-3 sort the colors into baskets */
function s23(c){
 var nb=c.easy?2:3,cols=pickN(HK,nb),left=nb*2,h='<div class="tq-row" data-kind="drag">';
 cols.forEach(function(k){h+='<div class="tq-slot tq-bin" data-n="'+k+'" style="background:'+HC[k]+'66"><b>'+CN[k]+'</b></div>';});
 h+='</div><div class="tq-row">';var chips=[];cols.forEach(function(k){chips.push(k,k);});
 shuf(chips).forEach(function(k){h+='<div class="tq-chip" data-k="'+k+'">'+cp(k)+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{multi:true,accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},
  ok:function(ch,sl){ch.classList.add('used');sl.insertAdjacentHTML('beforeend',cp(ch.dataset.k,{head:1}));snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot[data-n="'+ch.dataset.k+'"]'));}};
}
/* 2-4 remember the color sequence */
function s24(c){
 var cols=pickN(HK,4),lens=c.easy?[2,2,3]:[2,3,4],r=0,seq=[],pos=0,busy=true,h='<div class="tq-ask" id="ask" style="display:none"></div><div class="tq-seq" id="sq" data-kind="memseq">';
 cols.forEach(function(k,i){h+='<button data-i="'+i+'" aria-label="'+CN[k]+' hair">'+cp(k,{head:1})+'</button>';});
 c.play.innerHTML=h+'</div><div class="tq-cnt" id="dots"></div>';
 var ask=c.play.querySelector('#ask'),sq=c.play.querySelector('#sq'),dots=c.play.querySelector('#dots');
 function btn(i){return sq.querySelector('[data-i="'+i+'"]');}
 function glow(i,ms){var b=btn(i);b.classList.add('tq-glow');snd(392+i*98);c.later(function(){b.classList.remove('tq-glow');},ms||520);}
 function playSeq(){busy=true;pos=0;c.say('Watch the hair!');drawDots();
  seq.forEach(function(v,k){c.later(function(){glow(v,520);},900+k*850);});
  c.later(function(){busy=false;c.say('Your turn! Tap them in the same order.');},900+seq.length*850);}
 function drawDots(){dots.innerHTML=seq.map(function(v,k){return '<i class="'+(k<pos?'on':'')+'"></i>';}).join('');}
 function round(){seq=[];var L=lens[r],last=-1;while(seq.length<L){var v=rnd(4);if(v!==last){seq.push(v);last=v;}}playSeq();}
 sq.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||busy)return;c.idle();var i=+b.getAttribute('data-i');
  if(i===seq[pos]){glow(i,300);pos++;drawDots();if(pos>=seq.length){busy=true;r++;c.later(function(){if(r>=lens.length)c.win();else{c.say('Great! Here comes a longer one.');c.later(round,900);}},700);}}
  else{snd('no');c.say('Oops! Let us watch again.');busy=true;c.miss();c.later(playSeq,1200);}});
 c.hint=function(){if(!busy)playSeq();};
 c.later(round,500);
}
/* 2-5 final color-matching puzzle: find the twins */
function s25(c){
 var np=c.easy?3:4,cols=pickN(HK,np),deck=shuf(cols.concat(cols)),first=null,lock=false,left=np,h='<div class="tq-row" style="max-width:560px" data-kind="pairs">';
 deck.forEach(function(k,i){h+='<button class="tq-card down" data-k="'+k+'" data-i="'+i+'" aria-label="Card, face down">?</button>';});
 c.play.innerHTML=h+'</div>';
 c.play.addEventListener('click',function(e){var b=e.target.closest('.tq-card');if(!b||lock||!b.classList.contains('down'))return;c.idle();
  b.classList.remove('down');b.innerHTML=cp(b.dataset.k,{head:1});snd('tap');
  if(!first){first=b;return;}var a=first;first=null;
  if(a.dataset.k===b.dataset.k){a.classList.add('done');b.classList.add('done');snd('ok');left--;if(!left)c.later(c.win,700);}
  else{lock=true;c.miss();c.later(function(){[a,b].forEach(function(x){x.classList.add('down');x.textContent='?';});lock=false;},1100);}});
 c.hint=function(){var d=c.play.querySelectorAll('.tq-card.down');var seen={},i;for(i=0;i<d.length;i++){var k=d[i].dataset.k;if(seen[k]){flash([seen[k],d[i]]);return;}seen[k]=d[i];}if(first)flash(first);};
}

/* =================== LEVEL 3: HUSH'S MAGICAL MAP =================== */
var NSV='http://www.w3.org/2000/svg';
/* 3-1 find the missing map pieces */
function s31(c){
 var n=c.easy?3:4,sym=pickN(['sun','mountain','lake','tree','house'],n),cells=shuf(ids(15)),h=svgOpen('0 0 400 240','data-kind="find"'),i,tx=[];
 var decos=['leaf','acorn','pebble','leaf','acorn','pebble','leaf'].slice(0,7);
 for(i=0;i<n;i++)tx.push(88+i*(224/(n-1||1)));
 for(i=0;i<n;i++)h+='<rect x="'+(tx[i]-2)+'" y="194" width="48" height="42" rx="5" fill="none" stroke="#999" stroke-width="3" stroke-dasharray="5 4"/>';
 function cellXY(ci){return [14+(ci%5)*76+rnd(18),8+Math.floor(ci/5)*62+rnd(8)];}
 var items='';
 decos.forEach(function(k,j){var p=cellXY(cells[n+j]),a=rnd(60)-30;items+='<g class="tq-d" transform="translate('+p[0]+','+p[1]+')"><g transform="rotate('+a+' 22 22) scale(.7)">'+icG(k)+'</g>'+hitC(22,22,26)+'</g>';});
 for(i=0;i<n;i++){var p=cellXY(cells[i]),a=rnd(36)-18;
  items+='<g class="tq-t" data-t="1" data-x="'+p[0]+'" data-y="'+p[1]+'" data-i="'+i+'" transform="translate('+p[0]+','+p[1]+')"><g class="mv" style="transition:transform .7s ease"><g transform="rotate('+a+' 22 23)"><path d="M0 6L10 0L26 4L40 0L45 14L40 30L45 42L28 47L12 43L0 45L5 28L0 14Z" fill="#FFFBE6" stroke="#000" stroke-width="3" stroke-linejoin="round"/><g transform="translate(9,9) scale(.45)">'+icG(sym[i])+'</g></g></g>'+hitC(22,23,30)+'</g>';}
 c.play.innerHTML='<div class="tq-cnt"></div>'+h+items+'</svg>';c.cnt(n);
 finder(c,c.play,n,{found:function(t,k){var mv=t.querySelector('.mv'),x=+t.dataset.x,y=+t.dataset.y;mv.style.transform='translate('+(tx[k-1]-x)+'px,'+(196-y)+'px)';}});
 c.hint=function(){hintFind(c.play);};
}
/* 3-2 match map symbols to their places */
function s32(c){
 var n=c.easy?3:4,ks=pickN(['lake','mountain','house','tree','sun','river'],n),left=n,h='<div class="tq-row" data-kind="drag">';
 ks.forEach(function(k){h+='<div class="tq-slot tq-sil" data-n="'+k+'">'+ic(k)+'</div>';});
 h+='</div><div class="tq-row">';shuf(ks).forEach(function(k){h+='<div class="tq-chip" data-k="'+k+'">'+ic(k)+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}
/* 3-3 put the map back together (tap two pieces to swap them) */
function s33(c){
 var cols=c.easy?2:3,rows=2,N=cols*rows,ord,ok=false,sel=null;
 do{ord=shuf(ids(N));ok=ord.every(function(v,i){return v!==i;});}while(!ok);
 var ar=(300/cols)+'/'+(200/rows);
 c.play.innerHTML='<div class="tq-jg" data-kind="swap"><div class="tq-sm" style="width:clamp(110px,24vw,190px);border:4px solid #000;border-radius:10px;overflow:hidden;background:#fff" aria-label="The whole map">'+mapSvg()+'</div><div class="tq-bd" style="display:grid;grid-template-columns:repeat('+cols+',auto);gap:4px"></div></div>';
 var bd=c.play.querySelector('.tq-bd');
 function draw(){bd.innerHTML=ord.map(function(t,pos){return '<button class="tq-tile'+(t===pos?' right':'')+(sel===pos?' sel':'')+'" data-p="'+pos+'" data-t="'+t+'" style="aspect-ratio:'+ar+';width:clamp(76px,'+(cols===2?'28':'22')+'vh,'+(cols===2?'170':'130')+'px);height:auto">'+mapTile(t%cols,Math.floor(t/cols),cols,rows)+'</button>';}).join('');}
 bd.addEventListener('click',function(e){var b=e.target.closest('.tq-tile');if(!b)return;c.idle();var p=+b.dataset.p;
  if(sel===null){sel=p;snd('tap');draw();return;}
  if(sel===p){sel=null;draw();return;}
  var t=ord[sel];ord[sel]=ord[p];ord[p]=t;sel=null;snd('tap');draw();
  if(ord.every(function(v,i){return v===i;})){snd('ok');c.later(c.win,800);}});
 c.hint=function(){var i;for(i=0;i<N;i++)if(ord[i]!==i){var from=ord.indexOf(i);flash(bd.querySelector('[data-p="'+from+'"]'));flash(bd.querySelector('[data-p="'+i+'"]'));return;}};
 draw();
}
/* 3-4 follow Hush's arrows */
function s34(c){
 var LS=c.easy?[3,4]:[4,6],r=0,path,steps,gx,gy,sx,sy,x,y,k,DX={up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]};
 var CW=62,OX=10,OY=8;
 c.play.innerHTML='<div class="tq-dir" data-kind="dirpad"><svg viewBox="0 0 330 200" class="tq-sv" id="g"></svg><div><small>Hush\u2019s arrows</small><div class="tq-steps" id="st"></div><small>Your turn</small><div class="tq-pad" id="pd"><span></span><button data-d="up" aria-label="Up">'+arrowSvg('up')+'</button><span></span><button data-d="left" aria-label="Left">'+arrowSvg('left')+'</button><button data-d="down" aria-label="Down">'+arrowSvg('down')+'</button><button data-d="right" aria-label="Right">'+arrowSvg('right')+'</button></div></div></div>';
 var g=c.play.querySelector('#g'),st=c.play.querySelector('#st'),pd=c.play.querySelector('#pd');
 function gen(L){for(var t=0;t<200;t++){var seen={},p=[],cx=rnd(2),cy=rnd(3),ok=true,j;sx=cx;sy=cy;seen[cx+','+cy]=1;
   for(j=0;j<L;j++){var ds=shuf(['up','down','left','right']).filter(function(d){var nx=cx+DX[d][0],ny=cy+DX[d][1];return nx>=0&&ny>=0&&nx<5&&ny<3&&!seen[nx+','+ny];});if(!ds.length){ok=false;break;}var d=ds[0];p.push(d);cx+=DX[d][0];cy+=DX[d][1];seen[cx+','+cy]=1;}
   if(ok){gx=cx;gy=cy;return p;}}return ['right','right','down'];}
 function round(){path=gen(LS[r]);k=0;x=sx;y=sy;var s='',i,j;
  for(j=0;j<3;j++)for(i=0;i<5;i++)s+='<rect x="'+(OX+i*CW)+'" y="'+(OY+j*CW)+'" width="'+(CW-4)+'" height="'+(CW-4)+'" rx="10" fill="#fff" stroke="#000" stroke-width="3"/>';
  s+='<g transform="translate('+(OX+gx*CW+2)+','+(OY+gy*CW+2)+') scale(.9)">'+icG('wtree')+'</g><g id="trail"></g>';
  s+='<image id="tw" href="'+IMG.twig+'" x="'+(OX+sx*CW+9)+'" y="'+(OY+sy*CW+4)+'" width="37.7" height="48" style="transition:transform .35s ease"/>';
  g.innerHTML=s;st.innerHTML=path.map(function(d,i){return '<span data-i="'+i+'">'+arrowSvg(d)+'</span>';}).join('');mark();c.say('Follow the arrows!');}
 function mark(){[].forEach.call(st.children,function(e,i){e.className=i<k?'ok':(i===k?'cur':'');});}
 pd.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||k>=path.length)return;c.idle();var d=b.dataset.d;
  if(d===path[k]){var tr=g.querySelector('#trail');tr.insertAdjacentHTML('beforeend','<circle cx="'+(OX+x*CW+(CW-4)/2)+'" cy="'+(OY+y*CW+(CW-4)/2+14)+'" r="5" fill="#F4C86A" stroke="#000" stroke-width="2"/>');
   x+=DX[d][0];y+=DX[d][1];k++;g.querySelector('#tw').style.transform='translate('+((x-sx)*CW)+'px,'+((y-sy)*CW)+'px)';snd('ok');mark();
   if(k>=path.length){c.say('You made it to the tree!');c.later(function(){r++;if(r>=LS.length)c.win();else round();},1100);}}
  else{b.classList.add('shk');setTimeout(function(){b.classList.remove('shk');},500);snd('no');c.miss();c.say('Look at the glowing arrow!');}});
 c.hint=function(){flash(pd.querySelector('[data-d="'+path[k]+'"]'));flash(st.children[k]);};
 round();
}
/* 3-5 complete Hush's map: copy the picture */
var MAPPOS={sun:[16,26],mountain:[50,26],wtree:[84,26],house:[16,74],lake:[52,74],tree:[86,74]};
function s35(c){
 var ks=c.easy?['sun','mountain','house','lake']:['sun','mountain','wtree','house','lake'],left=ks.length;
 function box(slots){return '<div class="tq-mb" style="position:relative;width:clamp(150px,34vw,250px);aspect-ratio:3/2;border:4px solid #000;border-radius:10px;background:#FFFBE6">'+
  '<svg viewBox="0 0 300 200" style="position:absolute;inset:0;width:100%;height:100%"><path d="M50 170C80 140 70 112 112 104C150 96 160 126 200 112C236 98 214 70 250 58" fill="none" stroke="#000" stroke-width="12" stroke-linecap="round" opacity=".15"/></svg>'+
  ks.map(function(k){var p=MAPPOS[k];return '<div '+(slots?'class="tq-slot" data-n="'+k+'"':'')+' style="position:absolute;left:calc('+p[0]+'% - 11%);top:calc('+p[1]+'% - 16%);width:22%;aspect-ratio:1;'+(slots?'border-radius:50%;border-width:3px;align-items:center;':'')+'">'+(slots?'':ic(k))+'</div>';}).join('')+'</div>';}
 var h='<div class="tq-jg" data-kind="drag"><div>'+box(false)+'<small>Hush’s map</small></div><div>'+box(true)+'<small>Your map</small></div></div><div class="tq-row">';
 shuf(ks).forEach(function(k){h+='<div class="tq-chip" data-k="'+k+'">'+ic(k)+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.innerHTML=ic(ch.dataset.k);sl.style.padding='1px';snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}

/* =================== LEVEL 4: THE ENCHANTED FOREST PATH =================== */
/* 4-1 choose the path Hush's map shows */
function s41(c){
 var R=c.easy?2:3,r=0,tgt,icons,busy=false,PA=['M200 206C200 150 70 156 64 92','M200 206L200 92','M200 206C200 150 330 156 336 92'],SX=[64,200,336];
 c.play.innerHTML='<div class="tq-ask" id="ask"></div><svg class="tq-sv" viewBox="0 0 400 240" data-kind="forks" id="fk"></svg>';
 var ask=c.play.querySelector('#ask'),fk=c.play.querySelector('#fk');
 var NM={mountain:'mountain',lake:'lake',house:'house',tree:'tree',sun:'sun'};
 function round(){busy=false;icons=pickN(['mountain','lake','house','tree','sun'],3);tgt=rnd(3);var s='';
  PA.forEach(function(d,i){s+='<g class="tq-pth" data-i="'+i+'"'+(i===tgt?' data-ok="1"':'')+'><path d="'+d+'" fill="none" stroke="#000" stroke-width="34" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#E8C98F" stroke-width="26" stroke-linecap="round"/><circle cx="'+SX[i]+'" cy="60" r="32" fill="#fff" stroke="#000" stroke-width="4"/><g transform="translate('+(SX[i]-26)+',34) scale(.87)">'+icG(icons[i])+'</g><path d="'+d+'" fill="none" stroke="rgba(255,255,255,.001)" stroke-width="64" style="pointer-events:stroke"/><circle cx="'+SX[i]+'" cy="60" r="36" fill="rgba(255,255,255,.001)" style="pointer-events:all"/></g>';});
  s+='<image id="tw" href="'+IMG.twig+'" x="178" y="186" width="44" height="56" style="transition:transform .9s ease"/>';
  fk.innerHTML=s;ask.innerHTML='<span>Hush’s map says:</span>'+ic(icons[tgt])+'<span>Which way?</span>';c.say('Hush’s map shows the '+NM[icons[tgt]]+'. Which path goes there?');}
 fk.addEventListener('pointerdown',function(e){var p=e.target.closest&&e.target.closest('.tq-pth');if(!p||busy)return;c.idle();var i=+p.dataset.i;
  if(i===tgt){busy=true;snd('ok');var tw=fk.querySelector('#tw');tw.style.transform='translate('+(SX[i]-200)+'px,'+(-122)+'px)';r++;c.later(function(){if(r>=R)c.win();else round();},1500);}
  else{snd('no');c.miss();p.classList.remove('shk');void p.getBoundingClientRect();p.classList.add('shk');c.say('Hmm, that path does not go to the '+NM[icons[tgt]]+'. Try another!');}});
 c.hint=function(){var p=fk.querySelector('[data-ok]');if(p)ringAt(p.querySelectorAll('circle')[0]);};
 round();
}
/* a random maze: every room joined, one way through */
function genMaze(C,R){
 var W=2*C-1,H=2*R-1,g=[],x,y,seen={},st=[[0,R-1]];
 for(y=0;y<H;y++){g.push([]);for(x=0;x<W;x++)g[y].push(0);}
 g[(R-1)*2][0]=1;seen['0,'+(R-1)]=1;
 while(st.length){var cu=st[st.length-1],cx=cu[0],cy=cu[1],nb=[];
  [[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){var nx=cx+d[0],ny=cy+d[1];if(nx>=0&&ny>=0&&nx<C&&ny<R&&!seen[nx+','+ny])nb.push([nx,ny]);});
  if(!nb.length){st.pop();continue;}
  var n=nb[rnd(nb.length)];seen[n[0]+','+n[1]]=1;g[n[1]*2][n[0]*2]=1;g[cy+n[1]][cx+n[0]]=1;st.push(n);}
 return {g:g,W:W,H:H};
}
/* 4-2 and 4-5: walk Twiggles through the forest maze */
function mazeStage(c,C,R,puddles){
 var M=genMaze(C,R),g=M.g,W=M.W,H=M.H,u=46,m=14,top=26,gx=W-1,gy=0,pos=[0,H-1],trail=[[0,H-1]],moving=false,done=false;
 function open(x,y){return x>=0&&y>=0&&x<W&&y<H&&g[y][x]===1;}
 function nbs(x,y){var r=[];[[1,0],[-1,0],[0,1],[0,-1]].forEach(function(d){if(open(x+d[0],y+d[1]))r.push(d);});return r;}
 var s='<svg class="tq-sv" viewBox="0 0 '+(W*u+2*m)+' '+(H*u+m+top)+'" data-kind="maze" id="mz">',x,y;
 for(y=0;y<H;y++)for(x=0;x<W;x++)if(g[y][x])s+='<rect x="'+(m+x*u-4)+'" y="'+(top+y*u-4)+'" width="'+(u+8)+'" height="'+(u+8)+'" rx="6" fill="#000"/>';
 for(y=0;y<H;y++)for(x=0;x<W;x++)if(g[y][x])s+='<rect x="'+(m+x*u)+'" y="'+(top+y*u)+'" width="'+u+'" height="'+u+'" fill="#EBD3A0"/>';
 if(puddles)for(y=0;y<H;y++)for(x=0;x<W;x++)if(g[y][x]&&nbs(x,y).length===1&&!(x===0&&y===H-1)&&!(x===gx&&y===gy))s+='<ellipse cx="'+(m+x*u+u/2)+'" cy="'+(top+y*u+u/2+4)+'" rx="15" ry="10" fill="#29B0E6" stroke="#000" stroke-width="3"/><path d="M'+(m+x*u+u/2-7)+' '+(top+y*u+u/2+4)+'q4-4 8 0' + '" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/>';
 var th=64,twd=th*421/566;
 s+='<image href="'+IMG.tree+'" x="'+(m+gx*u+u/2-twd/2)+'" y="'+(top+gy*u+u-th)+'" width="'+twd+'" height="'+th+'"/>';
 var tw2=34,th2=tw2*260/204;
 function twXY(p){return [m+p[0]*u+u/2-tw2/2,top+p[1]*u+u-th2-2];}
 var p0=twXY(pos);
 s+='<image id="tw" href="'+IMG.twig+'" x="'+p0[0]+'" y="'+p0[1]+'" width="'+tw2+'" height="'+th2+'" style="transition:transform .17s linear"/></svg>';
 c.play.innerHTML=s;var sv=c.play.querySelector('#mz'),tw=sv.querySelector('#tw');sv.__m={g:g,W:W,H:H,gx:gx,gy:gy,u:u,m:m,top:top,pos:function(){return pos;}};
 function show(){var p=twXY(pos);tw.style.transform='translate('+(p[0]-p0[0])+'px,'+(p[1]-p0[1])+'px)';}
 function arrive(){
  if(pos[0]===gx&&pos[1]===gy){done=true;moving=false;snd('ok');c.later(c.win,800);return;}
  var prev=trail.length>1?trail[trail.length-2]:null,ops=nbs(pos[0],pos[1]).filter(function(d){return !(prev&&pos[0]+d[0]===prev[0]&&pos[1]+d[1]===prev[1]);});
  if(ops.length===1&&nbs(pos[0],pos[1]).length===2){c.later(function(){go(ops[0]);},60);return;}
  if(ops.length===0&&trail.length>1){c.say('Oops, a dead end! Let us go back.');snd('no');c.miss();c.later(rewind,600);return;}
  moving=false;}
 function go(d){var nx=pos[0]+d[0],ny=pos[1]+d[1];if(!open(nx,ny)){moving=false;return;}
  var prev=trail.length>1?trail[trail.length-2]:null;
  if(prev&&prev[0]===nx&&prev[1]===ny)trail.pop();else trail.push([nx,ny]);
  pos=[nx,ny];show();c.later(arrive,170);}
 function rewind(){if(trail.length<=1){moving=false;return;}trail.pop();pos=trail[trail.length-1].slice();show();
  if(nbs(pos[0],pos[1]).length>=3||trail.length<=1){c.later(function(){moving=false;c.say('Pick another way!');},250);}else c.later(rewind,170);}
 sv.addEventListener('pointerdown',function(e){if(moving||done)return;c.idle();
  var pt=sv.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;var q=pt.matrixTransform(sv.getScreenCTM().inverse());
  var cx=m+pos[0]*u+u/2,cy=top+pos[1]*u+u/2,dx=q.x-cx,dy=q.y-cy,d;
  if(Math.abs(dx)<4&&Math.abs(dy)<4)return;
  d=Math.abs(dx)>=Math.abs(dy)?[dx>0?1:-1,0]:[0,dy>0?1:-1];
  if(!open(pos[0]+d[0],pos[1]+d[1])){var alt=Math.abs(dx)>=Math.abs(dy)?[0,dy>0?1:-1]:[dx>0?1:-1,0];if(open(pos[0]+alt[0],pos[1]+alt[1])&&Math.abs(dx)>u*.4&&Math.abs(dy)>u*.4)d=alt;else{snd('no');tw.classList.remove('shk');void tw.getBoundingClientRect();tw.classList.add('shk');return;}}
  moving=true;go(d);});
 c.hint=function(){/* breadth-first search to the tree, then ring the next few steps */
  var q=[[pos[0],pos[1]]],seen={},par={},k=pos[0]+','+pos[1];seen[k]=1;
  while(q.length){var a=q.shift();if(a[0]===gx&&a[1]===gy)break;nbs(a[0],a[1]).forEach(function(d){var b=[a[0]+d[0],a[1]+d[1]],kk=b[0]+','+b[1];if(!seen[kk]){seen[kk]=1;par[kk]=a;q.push(b);}});}
  var p=[gx,gy],path=[];while(p&&(p[0]!==pos[0]||p[1]!==pos[1])){path.unshift(p);p=par[p[0]+','+p[1]];}
  path.slice(0,3).forEach(function(cell){var d=document.createElementNS(NSV,'circle');d.setAttribute('cx',m+cell[0]*u+u/2);d.setAttribute('cy',top+cell[1]*u+u/2);d.setAttribute('r',9);d.setAttribute('class','tq-ringh');d.setAttribute('style','fill:#EE1A8C');sv.appendChild(d);setTimeout(function(){if(d.parentNode)d.parentNode.removeChild(d);},3200);});};
}
function s42(c){mazeStage(c,c.easy?3:4,3,true);}
/* 4-3 match big landmarks to the map symbols */
function sceneSvg(k){var s='<svg viewBox="0 0 200 120" aria-hidden="true">';
 if(k==='lake')s+='<ellipse cx="100" cy="72" rx="86" ry="38" fill="#29B0E6" stroke="#000" stroke-width="5"/><path d="M50 70q8-7 16 0M96 84q8-7 16 0M120 62q8-7 16 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M20 40V18M28 42V22M12 42V26" stroke="#7CC242" stroke-width="5" stroke-linecap="round"/>';
 else if(k==='mountain')s+='<path d="M4 112L70 20L104 66L130 38L196 112Z" fill="#8E9094" stroke="#000" stroke-width="5" stroke-linejoin="round"/><path d="M70 20L48 52L70 44L90 52Z" fill="#fff" stroke="#000" stroke-width="4" stroke-linejoin="round"/><circle cx="168" cy="20" r="11" fill="#FFE600" stroke="#000" stroke-width="4"/>';
 else if(k==='house')s+='<g transform="translate(40,2) scale(1.9)">'+icG('house')+'</g><rect x="118" y="26" width="9" height="20" fill="#8E9094" stroke="#000" stroke-width="3"/>';
 else if(k==='river')s+='<path d="M-10 40Q50 0 100 40T210 40M-10 90Q50 50 100 90T210 90" fill="none" stroke="#000" stroke-width="30" stroke-linecap="round"/><path d="M-10 40Q50 0 100 40T210 40M-10 90Q50 50 100 90T210 90" fill="none" stroke="#29B0E6" stroke-width="22" stroke-linecap="round"/>';
 else s+='<g transform="translate(6,6) scale(1.6)">'+icG('tree')+'</g><g transform="translate(60,16) scale(1.6)">'+icG('tree')+'</g><g transform="translate(110,0) scale(1.9)">'+icG('tree')+'</g>';
 return s+'</svg>';}
function s43(c){
 var R=c.easy?3:4,ks=shuf(['lake','mountain','house','river','tree']).slice(0,R),r=0;
 c.play.innerHTML='<div class="tq-ask" id="ask" style="display:none">Which map symbol is this place?</div><div id="sc" style="width:min(300px,46vw);max-height:34vh;border:4px solid #000;border-radius:16px;background:#fff;padding:4px"></div><div class="tq-opts" id="opts" data-kind="choice"></div>';
 var sc=c.play.querySelector('#sc'),opts=c.play.querySelector('#opts');sc.firstChild;
 function round(){var k=ks[r],o=pickN(['lake','mountain','house','river','tree'].filter(function(x){return x!==k;}),3).concat([k]);
  sc.innerHTML=sceneSvg(k);sc.querySelector('svg').style.cssText='width:100%;height:100%;max-height:30vh';
  opts.innerHTML=shuf(o).map(function(x){return optBtn(ic(x),x===k,'data-k="'+x+'"');}).join('');c.say('Which map symbol is this place?');}
 opts.addEventListener('click',function(e){var b=e.target.closest('.tq-opt');if(!b)return;c.idle();
  if(b.hasAttribute('data-ok')){b.classList.add('good');snd('ok');r++;opts.style.pointerEvents='none';c.later(function(){opts.style.pointerEvents='';if(r>=R)c.win();else round();},800);}
  else{b.classList.add('shk');snd('no');c.miss();c.later(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){flash(opts.querySelector('[data-ok]'));};
 round();
}
/* 4-4 finish the path: drop in the missing path pieces */
function tileSvg(t){var s='<svg viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" fill="#F7F1DF"/>',C={N:[30,0],E:[60,30],S:[30,60],W:[0,30]},i,seg='';
 for(i=0;i<t.length;i++)seg+='M30 30L'+C[t[i]][0]+' '+C[t[i]][1];
 return s+'<path d="'+seg+'" stroke="#000" stroke-width="26" stroke-linecap="square" fill="none"/><path d="'+seg+'" stroke="#EBD3A0" stroke-width="18" stroke-linecap="square" fill="none"/><circle cx="30" cy="30" r="9" fill="#EBD3A0"/></svg>';}
function s44(c){
 var ng=c.easy?2:3,path,types=[],OP={N:'S',S:'N',E:'W',W:'E'},DD={N:[0,-1],S:[0,1],E:[1,0],W:[-1,0]};
 (function gen(){for(var t=0;t<300;t++){var seen={'0,0':1},p=[[0,0]],cx=0,cy=0,guard=0;
   while(!(cx===2&&cy===2)&&guard++<40){var ds=shuf('NESW'.split('')).filter(function(d){var nx=cx+DD[d][0],ny=cy+DD[d][1];return nx>=0&&ny>=0&&nx<3&&ny<3&&!seen[nx+','+ny];});if(!ds.length)break;var d=ds[0];cx+=DD[d][0];cy+=DD[d][1];seen[cx+','+cy]=1;p.push([cx,cy]);}
   if(cx===2&&cy===2&&p.length>=5){path=p;return;}}
  path=[[0,0],[1,0],[2,0],[2,1],[2,2]];})();
 path.forEach(function(q,i){var a=i===0?'W':null,b=i===path.length-1?'E':null,j;
  if(i>0){var pq=path[i-1];for(j in DD)if(pq[0]-q[0]===DD[j][0]&&pq[1]-q[1]===DD[j][1])a=j;}
  if(i<path.length-1){var nq=path[i+1];for(j in DD)if(nq[0]-q[0]===DD[j][0]&&nq[1]-q[1]===DD[j][1])b=j;}
  types.push(('NESW'.split('').filter(function(d){return d===a||d===b;})).join(''));});
 var gaps=shuf(ids(path.length-2).map(function(i){return i+1;})).slice(0,ng),gp={},left=ng;gaps.forEach(function(i){gp[i]=1;});
 var CW=70,OX=95,OY=10,s='<svg class="tq-sv" viewBox="0 0 400 230" data-kind="tiles">',x,y;
 for(y=0;y<3;y++)for(x=0;x<3;x++)s+='<rect x="'+(OX+x*CW)+'" y="'+(OY+y*CW)+'" width="'+CW+'" height="'+CW+'" fill="#fff" stroke="#000" stroke-width="3"/>';
 path.forEach(function(q,i){var px=OX+q[0]*CW,py=OY+q[1]*CW;
  if(gp[i])s+='<g class="tq-slot" data-n="'+types[i]+'" data-i="'+i+'"><rect x="'+(px+4)+'" y="'+(py+4)+'" width="'+(CW-8)+'" height="'+(CW-8)+'" rx="6" fill="#fff" stroke="#EE1A8C" stroke-width="4" stroke-dasharray="7 5"/><text x="'+(px+CW/2)+'" y="'+(py+CW/2+11)+'" text-anchor="middle" font-size="32" font-weight="700" fill="#EE1A8C">?</text><g class="ft" transform="translate('+px+','+py+') scale('+(CW/60)+')"></g></g>';
  else s+='<g transform="translate('+px+','+py+') scale('+(CW/60)+')">'+tileSvg(types[i]).replace(/<svg[^>]*>/,'').replace('</svg>','')+'</g>';});
 s+='<image href="'+IMG.twig+'" x="'+(OX-52)+'" y="'+(OY+14)+'" width="40" height="51"/><g transform="translate('+(OX+3*CW+6)+','+(OY+2*CW+6)+') scale(1.0)">'+icG('wtree')+'</g></svg>';
 var chips=gaps.map(function(i){return types[i];});var dec=shuf(['NS','EW','NE','NW','SE','SW'].filter(function(t){return chips.indexOf(t)<0;}));chips=shuf(chips.concat(dec.slice(0,(c.easy?4:5)-chips.length)));
 c.play.innerHTML=s+'<div class="tq-row" id="tray">'+chips.map(function(t){return '<div class="tq-chip" data-k="'+t+'" style="padding:2px"><div style="width:clamp(46px,12vh,68px);height:clamp(46px,12vh,68px)">'+tileSvg(t)+'</div></div>';}).join('')+'</div>';
 c.play.querySelector('svg').style.flex='1 1 auto';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.querySelector('.ft').innerHTML=tileSvg(ch.dataset.k).replace(/<svg[^>]*>/,'').replace('</svg>','');var tx=sl.querySelector('text'),rc=sl.querySelector('rect');if(tx)tx.parentNode.removeChild(tx);if(rc)rc.parentNode.removeChild(rc);snd('ok');left--;c.idle();if(!left)c.later(c.win,800);},bad:function(){c.miss();c.say('Does that piece connect the path on both sides?');}});
 c.hint=function(){var sl=c.play.querySelector('.tq-slot:not(.full)');if(!sl)return;var ch=c.play.querySelector('.tq-chip:not(.used)[data-k="'+sl.dataset.n+'"]');flash(ch);ringAt({getAttribute:function(a){return {cx:(+sl.querySelector('rect').getAttribute('x'))+31,cy:(+sl.querySelector('rect').getAttribute('y'))+31,r:28}[a];},parentNode:sl});};
}
function s45(c){mazeStage(c,c.easy?4:5,3,false);}

/* =================== LEVEL 5: THE LOST FOREST CLUES =================== */
/* a plain meadow with a few big bushes and rocks; small things peek out from behind them */
function hideScene(keys,decoyN){
 var cellsA=shuf(ids(8)),h=svgOpen('0 0 400 240','data-kind="find"'),over='',n=keys.length,i,cw=100,rh=110;
 function cxy(ci){return [18+(ci%4)*cw+rnd(26)+30,10+Math.floor(ci/4)*rh+rnd(18)+50];}
 for(i=0;i<n;i++){var p=cxy(cellsA[i]),cv=i%2?'rock':'bush';
  h+='<g class="tq-t" data-t="1" data-k="'+keys[i]+'" transform="translate('+(p[0]-30)+','+(p[1]-38)+')"><g transform="scale(1.0)">'+icG(keys[i])+'</g>'+hitC(30,24,30)+'</g>';
  over+='<g transform="translate('+(p[0]-40)+','+(p[1]-14)+') scale(1.4)" pointer-events="none">'+icG(cv)+'</g>';}
 for(i=0;i<decoyN;i++){var q=cxy(cellsA[n+i]),dk=i%2?'rock':'bush';over+='<g class="tq-d" transform="translate('+(q[0]-40)+','+(q[1]-34)+')"><g transform="scale(1.4)">'+icG(dk)+'</g>'+hitC(42,40,36)+'</g>';}
 return h+over+'</svg>';
}
function iconRow(keys){return '<div class="tq-row" style="gap:6px;flex:none">'+keys.map(function(k){return '<div class="tq-opt" data-k="'+k+'" style="min-width:0;min-height:0;padding:2px;opacity:.4;cursor:default;border-width:3px">'+ic(k)+'</div>';}).join('')+'</div>';}
function markFound(root,k){var e=root.querySelector('.tq-opt[data-k="'+k+'"]');if(e){e.style.opacity=1;e.classList.add('good');}}
/* 5-1 find the hidden objects */
function s51(c){
 var n=c.easy?3:5,keys=pickN(['acorn','key','feather','mushroom','star','leaf'],n);
 c.play.innerHTML=iconRow(keys)+hideScene(keys,c.easy?3:2);
 finder(c,c.play,n,{found:function(t){markFound(c.play,t.dataset.k);}});
 c.hint=function(){hintFind(c.play);};
}
/* 5-2 match each clue to what left it */
function s52(c){
 var PR=[['paw','dog'],['feather','bird'],['leaf','tree'],['carrot','bunny']],n=c.easy?3:4,pr=pickN(PR,n),left=n,h='<div class="tq-row" data-kind="drag">';
 pr.forEach(function(p){h+='<div class="tq-slot" data-n="'+p[0]+'" style="width:clamp(78px,19vw,116px);height:clamp(78px,19vw,116px);align-items:center;position:relative">'+ic(p[1])+'<span class="cl" style="position:absolute;right:2px;bottom:2px;width:36%"></span></div>';});
 h+='</div><div class="tq-row">';shuf(pr).forEach(function(p){h+='<div class="tq-chip" data-k="'+p[0]+'">'+ic(p[0])+'</div>';});
 c.play.innerHTML=h+'</div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.querySelector('.cl').innerHTML=ic(ch.dataset.k);snd('ok');left--;c.idle();if(!left)c.later(c.win,700);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}
/* 5-3 remember the order of the clues */
function s53(c){
 var LN=c.easy?[2,3]:[3,4],r=0,seq,pos,busy,pool=['acorn','key','feather','mushroom','star','leaf'];
 c.play.innerHTML='<div class="tq-ask" id="ask" style="display:none"></div><div class="tq-row" id="cards" data-kind="memorder"></div><div class="tq-opts" id="opts"></div>';
 var ask=c.play.querySelector('#ask'),cards=c.play.querySelector('#cards'),opts=c.play.querySelector('#opts');
 function card(i){return cards.children[i];}
 function show(){busy=true;pos=0;opts.style.visibility='hidden';ask.textContent='Remember the order!';c.say('Remember the order!');
  cards.innerHTML=seq.map(function(){return '<div class="tq-card down" style="aspect-ratio:1;cursor:default">?</div>';}).join('');
  seq.forEach(function(k,i){c.later(function(){var e=card(i);e.classList.remove('down');e.innerHTML=ic(k);snd('tap');},700+i*1000);});
  c.later(function(){seq.forEach(function(k,i){var e=card(i);e.classList.add('down');e.textContent='?';});busy=false;opts.style.visibility='';ask.textContent='Tap the clues in the same order!';c.say('Now tap them in the same order!');},700+seq.length*1000+1200);}
 function round(){var L=LN[r],set=pickN(pool,L+(c.easy?0:1));seq=set.slice(0,L);opts.innerHTML=shuf(set).map(function(k){return optBtn(ic(k),false,'data-k="'+k+'"');}).join('');show();}
 opts.addEventListener('click',function(e){var b=e.target.closest('.tq-opt');if(!b||busy)return;c.idle();var k=b.dataset.k;
  if(k===seq[pos]){var e2=card(pos);e2.classList.remove('down');e2.classList.add('done');e2.innerHTML=ic(k);b.classList.add('good');b.style.pointerEvents='none';snd('ok');pos++;
   if(pos>=seq.length){busy=true;r++;c.later(function(){if(r>=LN.length)c.win();else round();},900);}}
  else{b.classList.add('shk');snd('no');c.miss();c.later(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){if(!busy){[].forEach.call(opts.children,function(b){b.classList.remove('good');b.style.pointerEvents='';});show();}};
 round();
}
/* 5-4 finish the clue pattern (two missing) */
function s54(c){
 var PT=[{p:[0,1,0,1,-1,-1],a:[0,1]},{p:[0,0,1,0,-1,-1],a:[0,1]},{p:[0,1,2,0,-1,-1],a:[1,2]}].slice(0,c.easy?2:3),r=0,pool=['star','heart','sun','moon','flower','leaf'],ks,gi,cur;
 c.play.innerHTML='<div class="tq-ask" id="ask" style="display:none">What comes next?</div><div class="tq-row" id="row" data-kind="choice"></div><div class="tq-opts" id="opts"></div>';
 var row=c.play.querySelector('#row'),opts=c.play.querySelector('#opts');
 function cell(i){return row.children[i];}
 function round(){cur=PT[r];ks=pickN(pool,3);gi=0;
  row.innerHTML=cur.p.map(function(v,i){return v>=0?'<div class="tq-opt" style="cursor:default;border-width:3px">'+ic(ks[v])+'</div>':'<div class="tq-opt gap" data-g="'+(i-4)+'" style="border-style:dashed;min-width:72px;cursor:default">?</div>';}).join('');
  hl();var types=cur.a.concat([[0,1,2].filter(function(x){return cur.a.indexOf(x)<0&&cur.p.indexOf(x)<0;})[0]]).filter(function(x){return x!==undefined;});
  var set=[0,1,2];opts.innerHTML=shuf(set).map(function(v){return optBtn(ic(ks[v]),false,'data-v="'+v+'"');}).join('');c.say('What comes next?');}
 function hl(){[].forEach.call(row.querySelectorAll('[data-g]'),function(e){e.style.outline=(+e.getAttribute('data-g')===gi)?'5px solid #EE1A8C':'none';e.style.outlineOffset='2px';});}
 opts.addEventListener('click',function(e){var b=e.target.closest('.tq-opt');if(!b)return;c.idle();var v=+b.dataset.v;
  if(v===cur.a[gi]){var g=row.querySelector('[data-g="'+gi+'"]');g.innerHTML=ic(ks[v]);g.classList.remove('gap');g.style.borderStyle='solid';g.style.outline='none';snd('ok');gi++;
   if(gi>=cur.a.length){r++;opts.style.pointerEvents='none';c.later(function(){opts.style.pointerEvents='';if(r>=PT.length)c.win();else round();},900);}else hl();}
  else{b.classList.add('shk');snd('no');c.miss();c.later(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){flash(opts.querySelector('[data-v="'+cur.a[gi]+'"]'));};
 round();
}
/* 5-5 the combined clue puzzle: find 3 clues, then open the lock in order */
function s55(c){
 var keys=pickN(['acorn','key','feather','mushroom','star','leaf'],3),seq=shuf(keys),found=[],left=3;
 function phaseB(){
  var h='<div class="tq-ask"><span>Hush’s note: use the clues in this order</span></div><div class="tq-row">'+seq.map(function(k,i){return '<div class="tq-opt" style="cursor:default;border-width:3px;position:relative"><small style="position:absolute;top:-2px;left:6px;font-size:16px">'+(i+1)+'</small>'+ic(k)+'</div>';}).join('')+'</div>'+
   '<div class="tq-row" data-kind="drag">'+seq.map(function(k,i){return '<div class="tq-slot" data-n="'+k+'" style="width:clamp(70px,15vw,96px);height:clamp(70px,15vw,96px);align-items:center;font-size:30px;justify-content:center">'+(i+1)+'</div>';}).join('')+'</div>'+
   '<div class="tq-row">'+shuf(found).map(function(k){return '<div class="tq-chip" data-k="'+k+'">'+ic(k)+'</div>';}).join('')+'</div>';
  c.play.innerHTML=h;c.say('Put the clues in the lock, in the same order as the note.');
  var prev=null;
  dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.innerHTML=ic(ch.dataset.k);snd('ok');left--;c.idle();if(!left)c.later(c.win,800);},bad:function(){c.miss();}});
  c.hint=function(){var sl=c.play.querySelector('.tq-slot:not(.full)');if(!sl)return;flash(c.play.querySelector('.tq-chip:not(.used)[data-k="'+sl.dataset.n+'"]'));flash(sl);};
 }
 c.play.innerHTML=iconRow(keys)+hideScene(keys,2);
 finder(c,c.play,3,{found:function(t){markFound(c.play,t.dataset.k);found.push(t.dataset.k);},done:phaseB});
 c.hint=function(){hintFind(c.play);};
 c.say('First, find the three clues!');
}

/* =================== LEVEL 6: THE WISHING TREE ADVENTURE =================== */
/* 6-1 find the final hidden clues: pale stars around the Wishing Tree */
function s61(c){
 var n=c.easy?4:5,P=[[44,60],[352,96],[96,196],[322,204],[272,28],[160,40]].slice(0,n),h=svgOpen('0 0 400 240','data-kind="find"');
 h+='<image href="'+IMG.tree+'" x="113" y="4" width="174" height="234"/>';
 P.forEach(function(p,i){h+='<g class="tq-t" data-t="1" transform="translate('+(p[0]-17)+','+(p[1]-19)+')"><g class="st"><g transform="scale(.58)"><path d="'+(function(){var q='',j,a,r;for(j=0;j<10;j++){a=-Math.PI/2+j*Math.PI/5;r=j%2?11:26;q+=(j?'L':'M')+(30+Math.cos(a)*r).toFixed(1)+' '+(32+Math.sin(a)*r).toFixed(1);}return q;})()+'Z" fill="#CFE0FF" stroke="#5a78c2" stroke-width="3.4" stroke-linejoin="round"/></g></g>'+hitC(17,19,30)+'</g>';});
 c.play.innerHTML='<div class="tq-cnt"></div>'+h+'</svg>';c.cnt(n);
 finder(c,c.play,n,{found:function(t){var p=t.querySelector('path');p.setAttribute('fill','#FFE600');p.setAttribute('stroke','#000');}});
 c.hint=function(){hintFind(c.play);};
}
/* 6-2 complete the symbol grid: every row and column has each symbol once */
function s62(c){
 var sy=shuf(['sun','star','heart']),base=[[0,1,2],[1,2,0],[2,0,1]],rp=shuf(ids(3)),cpm=shuf(ids(3)),sol=[],r,k,left;
 for(r=0;r<3;r++){sol.push([]);for(k=0;k<3;k++)sol[r].push(base[rp[r]][cpm[k]]);}
 var gaps=shuf(ids(3)),ng=c.easy?2:3,gset={};left=ng;for(r=0;r<ng;r++)gset[r+','+gaps[r]]=1;
 var h='<div class="tq-latin" data-kind="drag">';
 for(r=0;r<3;r++)for(k=0;k<3;k++)h+=gset[r+','+k]?'<div class="tq-slot" data-n="'+sy[sol[r][k]]+'"></div>':'<div>'+ic(sy[sol[r][k]])+'</div>';
 h+='</div><div class="tq-row">'+sy.map(function(s){return '<div class="tq-chip" data-k="'+s+'" data-reuse="1">'+ic(s)+'</div>';}).join('')+'</div>';
 c.play.innerHTML=h;
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){sl.classList.add('full');sl.innerHTML=ic(ch.dataset.k);snd('ok');left--;c.idle();if(!left)c.later(c.win,800);},bad:function(){c.miss();c.say('That symbol is already in this row or column.');}});
 c.hint=function(){var sl=c.play.querySelector('.tq-slot:not(.full)');if(sl){flash(sl);flash(c.play.querySelector('.tq-chip[data-k="'+sl.dataset.n+'"]'));}};
}
/* 6-3 final map pieces: drop each piece in its place, using the whole map as a guide */
function s63(c){
 var cols=2,rows=2,N=4,left=N,ar=(200/rows)/(300/cols);
 var bd='',tr='',i;
 for(i=0;i<N;i++)bd+='<div class="tq-slot" data-n="'+i+'"></div>';
 shuf(ids(N)).forEach(function(i){tr+='<div class="tq-chip tq-jt" data-k="'+i+'">'+mapTile(i%cols,Math.floor(i/cols),cols,rows)+'</div>';});
 c.play.innerHTML='<div class="tq-jg" style="--ar:'+ar+';--tw:clamp(80px,24vh,140px)" data-kind="drag"><div class="tq-sm" style="width:clamp(110px,24vw,180px);border:4px solid #000;border-radius:10px;overflow:hidden;background:#fff">'+mapSvg()+'</div><div class="tq-jb" style="grid-template-columns:repeat(2,auto)">'+bd+'</div><div class="tq-tray" style="grid-template-columns:repeat(2,auto)">'+tr+'</div></div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.innerHTML=ch.innerHTML;snd('ok');left--;c.idle();if(!left)c.later(c.win,800);},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}
/* 6-4 put the story in order */
function s64(c){
 var CD=[{t:'Hide and seek',a:function(){return '<svg viewBox="0 0 120 70"><g transform="translate(4,4) scale(1.0)">'+icG('tree')+'</g><g transform="translate(52,0) scale(.68)">'+cpG('pink',{head:1})+'</g></svg>';}},
  {t:'Hush’s map',a:function(){return '<svg viewBox="0 0 120 70"><g transform="translate(-4,0) scale(.68)">'+cpG('#3B2FA0',{head:1})+'</g><g transform="translate(58,12) scale(.17)">'+mapG()+'</g></svg>';}},
  {t:'The forest path',a:function(){return '<svg viewBox="0 0 120 70"><path d="M8 60C30 10 60 70 112 14" fill="none" stroke="#000" stroke-width="16" stroke-linecap="round"/><path d="M8 60C30 10 60 70 112 14" fill="none" stroke="#EBD3A0" stroke-width="9" stroke-linecap="round"/></svg>';}},
  {t:'The Wishing Tree',a:function(){return '<svg viewBox="0 0 120 70"><g transform="translate(32,-4) scale(1.2)">'+icG('wtree')+'</g></svg>';}}];
 var pos=0,order=shuf(ids(4));
 c.play.innerHTML='<div class="tq-story" data-kind="order">'+CD.map(function(d,i){return '<div class="tq-sl" data-s="'+i+'">'+(i+1)+'</div>';}).join('')+'</div><div class="tq-row" id="cds">'+order.map(function(i){return '<button class="tq-sc" data-s="'+i+'">'+CD[i].a()+'<span>'+CD[i].t+'</span></button>';}).join('')+'</div>';
 var cds=c.play.querySelector('#cds');
 cds.addEventListener('click',function(e){var b=e.target.closest('.tq-sc');if(!b)return;c.idle();var i=+b.dataset.s;
  if(i===pos){var sl=c.play.querySelector('.tq-sl[data-s="'+pos+'"]');sl.classList.add('on');sl.innerHTML=CD[i].a()+'<small>'+CD[i].t+'</small>';b.style.visibility='hidden';b.style.pointerEvents='none';snd('ok');pos++;if(pos>=4)c.later(c.win,800);}
  else{b.classList.add('shk');snd('no');c.miss();setTimeout(function(){b.classList.remove('shk');},500);}});
 c.hint=function(){flash(cds.querySelector('[data-s="'+pos+'"]'));};
}
/* 6-5 reveal the Wishing Tree: put the picture back together */
function s65(c){
 var cols=2,rows=3,N=6,left=N,ar=(566/rows)/(421/cols),bd='',tr='',i;
 for(i=0;i<N;i++)bd+='<div class="tq-slot" data-n="'+i+'"></div>';
 function bg(i){return 'background-image:url('+IMG.tree+');background-size:200% 300%;background-position:'+((i%cols)*100)+'% '+(Math.floor(i/cols)*50)+'%;background-repeat:no-repeat;';}
 shuf(ids(N)).forEach(function(i){tr+='<div class="tq-chip tq-jt" data-k="'+i+'" style="'+bg(i)+'"></div>';});
 c.play.innerHTML='<div class="tq-jg" style="--ar:'+ar+';--tw:clamp(54px,13.4vh,96px)" data-kind="drag"><div class="tq-jb" style="grid-template-columns:repeat(2,auto);gap:0">'+bd+'</div><div class="tq-tray" style="grid-template-columns:repeat(2,auto)">'+tr+'</div></div>';
 dnd(c.play,{accept:function(ch,sl){return ch.dataset.k===sl.dataset.n;},ok:function(ch,sl){ch.classList.add('used');sl.classList.add('full');sl.style.cssText+=bg(+ch.dataset.k);sl.style.borderColor='transparent';snd('ok');left--;c.idle();if(!left){c.play.querySelector('.tq-jb').style.border='4px solid #000';c.later(c.win,900);}},bad:function(){c.miss();}});
 c.hint=function(){var ch=c.play.querySelector('.tq-chip:not(.used)');if(ch){flash(ch);flash(c.play.querySelector('.tq-slot:not(.full)[data-n="'+ch.dataset.k+'"]'));}};
}

/* =================== the shell: levels, menu, controls =================== */
var LV=[
 {t:'The Hidden Clever People',bg:'#E8F5EA',story:'Twiggles is in the Land of Clever. “Hello! Is anybody here?” she shouts. Not a sound. The Clever People like to hide behind the trees!',st:[
  ['Find the Hidden Clever People','Tap the hair peeking out from behind the trees!',s11],
  ['Hiding Places','Drag each person to the tree with their hair color.',s12],
  ['Spot the Differences','Find what is different in the second picture.',s13],
  ['Remember and Find','Remember who hides where. Then tap the right tree!',s14],
  ['Forest Observation','Look at the forest, then answer.',s15]]},
 {t:'The Colorful Hair Mystery',bg:'#FDEEF4',story:'One by one, the bushy-haired Clever People come out from behind the trees. Look at all that colorful hair!',st:[
  ['Match the Hair','Drag the hair to the person with the same color bubble.',s21],
  ['Color Patterns','What color comes next in the pattern?',s22],
  ['Sort the Colors','Drag each person into the basket with their color.',s23],
  ['Color Memory','Watch the hair glow. Then tap the same order!',s24],
  ['Color Twins','Flip the cards. Find the twins!',s25]]},
 {t:'Hush’s Magical Map',bg:'#FFF7DC',story:'“My name is Hush,” says the tiny person with bushy blue hair. “Here is a detailed map I drew. With it, you will easily find the Wishing Tree!”',st:[
  ['Missing Map Pieces','Find the torn map pieces in the forest!',s31],
  ['Map Symbols','Drag each symbol to its shadow.',s32],
  ['Fix the Map','Tap two pieces to swap them. Make the whole map!',s33],
  ['Follow the Arrows','Tap the arrows in the same order as Hush drew them.',s34],
  ['Hush’s Map','Copy Hush’s map. Drag each picture to its place.',s35]]},
 {t:'The Enchanted Forest Path',bg:'#E6F3FB',story:'Twiggles and her friends follow the map carefully through the forest and the trees, the lakes and the rivers.',st:[
  ['Choose the Path','Hush’s map shows where to go. Tap the right path!',s41],
  ['Avoid Wrong Turns','Tap to walk. Stay away from the puddles!',s42],
  ['Landmarks','Which map symbol matches this place?',s43],
  ['Missing Path','Drag the path pieces into the gaps.',s44],
  ['The Forest Maze','Find the way to the Wishing Tree!',s45]]},
 {t:'The Lost Forest Clues',bg:'#F1ECFA',story:'Twiggles finds little clues in the forest. They will lead her closer to the Wishing Tree!',st:[
  ['Hidden Objects','Find the hidden things from the top row.',s51],
  ['Match the Clues','Who left each clue? Drag it to its owner.',s52],
  ['Clue Order','Watch the clues. Then tap them in the same order.',s53],
  ['Clue Patterns','Fill the two empty places to finish the pattern.',s54],
  ['The Clue Lock','Find three clues. Then open the lock in order.',s55]]},
 {t:'The Wishing Tree Adventure',bg:'#E3F1FF',story:'At last! The Wishing Tree is very close. Solve the final puzzles to find it!',st:[
  ['Final Clues','Find the pale stars hiding around the tree.',s61],
  ['Missing Symbols','Fill the grid. No symbol repeats in a row or column.',s62],
  ['Final Map Pieces','Put the pieces of the final map in place.',s63],
  ['Story Order','Tap the pictures in the order of the story.',s64],
  ['The Wishing Tree','Put the picture back together to reveal the tree!',s65]]}];
function dk(l,s){return l+'-'+s;}
function isDone(l,s){return !!P.done[dk(l,s)];}
function unlocked(l,s){if(l===1&&s===1)return true;var pl=s===1?l-1:l,ps=s===1?5:s-1;return isDone(pl,ps);}
function total(){var n=0,l,s;for(l=1;l<=6;l++)for(s=1;s<=5;s++)if(isDone(l,s))n++;return n;}
function nextTodo(){var l,s;for(l=1;l<=6;l++)for(s=1;s<=5;s++)if(!isDone(l,s))return [l,s];return null;}
var CHECK='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#FFE600" stroke="#000" stroke-width="2.5"/><path d="M6.5 12.5l4 4 7-8" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function chooser(){
 return '<div class="mm-panel tq-menu"><div class="tq-hd"><div>'+tw()+'</div><div><h1>TWIGGLES</h1><p>Pick a game to play!</p></div></div>'+
 '<div class="tq-ch"><button class="tq-big" data-a="tqpick" data-v="mm"><svg viewBox="0 0 100 100" width="90" height="90" aria-hidden="true"><rect x="6" y="14" width="40" height="52" rx="8" fill="#EE1A8C" stroke="#4a3b5c" stroke-width="4"/><rect x="54" y="30" width="40" height="52" rx="8" fill="#FFE600" stroke="#4a3b5c" stroke-width="4"/><path d="M26 30l4 10 11 1-8 7 3 11-10-6-10 6 3-11-8-7 11-1z" fill="#fff"/></svg>Memory Match<small>Flip cards and find the pairs</small></button>'+
 '<button class="tq-big q" data-a="tqpick" data-v="quest">'+tw(110)+'Twiggles’ Quest<small>30 puzzles to find the Wishing Tree</small></button></div></div>';
}
function menu(){
 var t=total(),nx=nextTodo(),h='<div class="mm-panel tq-menu"><div class="tq-hd"><div>'+tw()+'</div><div><h1>TWIGGLES’ QUEST</h1><p>Help Twiggles find the Wishing Tree!</p></div></div><div class="tq-bar" role="img" aria-label="'+t+' of 30 stages done"><i style="width:'+(t/30*100)+'%"></i></div><p style="text-align:center;margin:0;font-size:15px;color:#6d5c80">'+t+' of 30 stars</p>';
 LV.forEach(function(L,li){var l=li+1,lk=!unlocked(l,1),n5=0,s;for(s=1;s<=5;s++)if(isDone(l,s))n5++;
  h+='<div class="tq-lv'+(lk?' lock':'')+'"><div class="tq-ln">'+l+'</div><div class="tq-lt"><b>'+L.t+'</b><small>'+n5+' of 5 stars</small></div><div class="tq-sbs">';
  for(s=1;s<=5;s++){var d=isDone(l,s),u=unlocked(l,s),isn=nx&&nx[0]===l&&nx[1]===s;
   h+='<button class="tq-sb'+(d?' done':u?(isn?' next':''):' lock')+'" data-a="tqgo" data-l="'+l+'" data-s="'+s+'"'+(u?'':' disabled')+' aria-label="Level '+l+', stage '+s+(d?', done':u?'':', locked')+'">'+(u?s:'<svg viewBox="0 0 24 24" style="position:static;width:22px;height:22px"><rect x="5" y="11" width="14" height="10" rx="2" fill="#999"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#999" stroke-width="3"/></svg>')+(d?CHECK:'')+'</button>';}
  h+='</div></div>';});
 return h+'</div>';
}

var root=null,cur=null,tmo=[],paused=false,idleT=0,won=false,misses=0,lvl=1,stg=1,starting=0;
function clearT(){tmo.forEach(clearTimeout);tmo=[];clearTimeout(idleT);idleT=0;}
function stop(){clearT();root=null;cur=null;paused=false;[].forEach.call(document.querySelectorAll('.tq-ghost'),function(e){e.parentNode.removeChild(e);});}
function mount(el,l,s){stop();root=el;if(!root)return;start(l||1,s||1,false);}
function start(l,s,skipIntro){
 clearT();won=false;misses=0;paused=false;lvl=l;stg=s;
 var L=LV[l-1],S0=L.st[s-1];
 root.innerHTML='<div class="tq-g" style="--bg:'+L.bg+'"><div class="tq-top"><div class="tq-tt"><small>Level '+l+' · '+L.t+'</small><b>Stage '+s+': '+S0[0]+'</b></div><div class="tq-dots">'+[1,2,3,4,5].map(function(i){return '<i class="'+(isDone(l,i)?'on':(i===s?'cur':''))+'"></i>';}).join('')+'</div>'+
  '<button class="tq-c hint" id="tqh" aria-label="Hint"><svg viewBox="0 0 24 24"><path d="M12 3a6 6 0 0 0-3.5 10.9V17h7v-3.1A6 6 0 0 0 12 3z" fill="#fff" stroke="#000" stroke-width="2"/><path d="M9.5 20h5" stroke="#000" stroke-width="2.4" stroke-linecap="round"/></svg>Hint</button>'+
  '<button class="tq-c" id="tqp2" aria-label="Pause"><svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="#000"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="#000"/></svg></button>'+
  '<button class="tq-c" id="tqr" aria-label="Start this stage again"><svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 0 2.2-5.1" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round"/><path d="M4 4v5h5" fill="none" stroke="#000" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button></div>'+
  '<div class="tq-bubble" id="tqs">'+S0[1]+'</div><div class="tq-play" id="tqpl"></div>'+
  '<div class="tq-veil" id="tqv" hidden></div></div>';
 var play=root.querySelector('#tqpl'),bub=root.querySelector('#tqs'),veil=root.querySelector('#tqv');
 var c={easy:S.age==='3-5',play:play,hint:null,
  say:function(t){bub.textContent=t;say(t);},
  later:function(f,ms){var id=setTimeout(function g(){if(!root)return;if(paused){tmo.push(setTimeout(g,300));}else f();},ms);tmo.push(id);},
  idle:function(){clearTimeout(idleT);idleT=setTimeout(function(){doHint();},20000);},
  miss:function(){misses++;if(misses%3===0)doHint();},
  cnt:function(n,cols){var e=play.querySelector('.tq-cnt');if(!e)return;var h='',i;for(i=0;i<n;i++)h+='<i></i>';e.innerHTML=h;c.cols=cols;},
  prog:function(k){var e=play.querySelector('.tq-cnt');if(!e)return;[].forEach.call(e.children,function(d,i){if(i<k){d.classList.add('on');if(c.cols)d.style.background=HC[c.cols[i]]||'';}});},
  win:function(){if(won)return;won=true;P.done[dk(l,s)]=1;save();clearTimeout(idleT);snd('win');showWin();}};
 function doHint(){if(paused||won||veil.hidden===false)return;if(c.hint){try{c.hint();}catch(e){}}c.idle();}
 function modal(h){veil.innerHTML='<div class="tq-modal" role="dialog">'+h+'</div>';veil.hidden=false;}
 function go(nl,ns,intro){veil.hidden=true;start(nl,ns,!intro);}
 function showWin(){
  var last=(l===6&&s===5),nl=s<5?l:l+1,ns=s<5?s+1:1;
  if(last){modal('<img class="wide" src="'+IMG.tree+'" alt="The Wishing Tree" style="max-height:30vh">'+tw(80)+'<h2>You found the Wishing Tree!</h2><p>Twiggles made it! “I’m a tree that is different from any other tree,” says the Wishing Tree. “I’m very lucky to be just who I am.” And so are you!</p><button class="tq-bt" id="tqa">Play again</button><button class="tq-bt alt" id="tqm">All stages</button>');
   veil.querySelector('#tqa').onclick=function(){go(1,1,true);};}
  else{var done=(s===5);
   modal(tw(80)+'<div class="tq-sbtn">'+starSvg(true)+'</div><h2>'+(done?'Level '+l+' complete!':'Great job!')+'</h2><p>'+(done?'You solved all 5 puzzles. On to the next place!':'You solved it! Twiggles is one step closer.')+'</p><button class="tq-bt" id="tqn">'+(done?'Next level':'Next stage')+'</button><button class="tq-bt alt" id="tqa">Play again</button><button class="tq-bt alt" id="tqm">All stages</button>');
   veil.querySelector('#tqn').onclick=function(){S.tql=nl;S.tqs=ns;go(nl,ns,ns===1);};
   veil.querySelector('#tqa').onclick=function(){go(l,s,false);};}
  veil.querySelector('#tqm').onclick=function(){stopGame();S.gm='lv';render();};
  say(last?'You found the Wishing Tree!':'Great job!');}
 function begin(){veil.hidden=true;try{S0[2](c);}catch(e){play.innerHTML='<p>Oops, something went wrong. Tap the restart button.</p>';}c.idle();say(S0[1]);}
 root.querySelector('#tqh').onclick=function(){if(!paused)doHint();};
 root.querySelector('#tqr').onclick=function(){if(starting)return;go(l,s,false);};
 root.querySelector('#tqp2').onclick=function(){setPause(true);};
 function setPause(on){if(on===paused||won)return;paused=on;if(on){modal('<h2>Paused</h2><p>Take a break. Twiggles will wait!</p><button class="tq-bt" id="tqx">Keep playing</button>');veil.querySelector('#tqx').onclick=function(){setPause(false);};}else veil.hidden=true;}
 cur={pause:function(){setPause(true);}};
 if(s===1&&!skipIntro){modal(tw(90)+'<h2>Level '+l+'</h2><b>'+L.t+'</b><p>'+L.story+'</p><button class="tq-bt" id="tqg">Let’s go!</button>');veil.querySelector('#tqg').onclick=begin;say(L.story);}
 else begin();
}
function pause(){if(cur)cur.pause();}
function reset(){P.done={};save();}
return {menu:menu,chooser:chooser,mount:mount,stop:stop,pause:pause,reset:reset,total:total,count:30};
})();

/* ===================== WAGS: SKY JUMP =====================
   Replaces the old Sky Hop endless hopper. Same Wags card, same navigation, same star rules.
   Wags hops from pine branch to pine branch up the forest, 30 levels in 6 worlds.
   Progress: localStorage "stickSkyHop" (st = 0..3 rating per level, 3 = all 10 stars found; bs = best stars found, 0..10). Levels 1-5 also feed S.prog.wags for the grown-ups page.
   A level is finished only when Wags reaches the goal branch with all 10 stars. A level opens when the one before it has at least 1 star (the same rule the other mini-games use). */
var SH=(function(){
var H=640,TAU=6.2832,KEY='stickSkyHop',NL=30,PER=5,NSTAR=10;
var WN=['Forest Beginnings','Higher Branches','Deep Forest','Sky High','Forest Expert','Master Jumper'];
/* physics, per 1/60 s frame: floaty and forgiving. Jump height = VJ*VJ/(2*GRAV) = 196 px, the biggest gap is 146 px. */
var GRAV=.32,VJ=11.2,MAXV=4.6,ACC=.5,FRIC=.88;
var hintDone=false,root=null,cv=null,c=null,W=400,raf=0,last=0,st=null,hs=[],paused=false,dpr=1,keys={l:0,r:0},ptr={},sc=1,selN=0,lvl=1,msgTxt='',cache={},tms=[],deco=null,ending=false;
var P={st:{},bs:{},tut:0};
var STAR='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="#FFE600" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
var STAR0='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="#ddd" stroke="#000" stroke-width="2" stroke-linejoin="round" opacity=".55"/></svg>';
var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="#777" stroke="#000" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2.5"/></svg>';
/* ---------- progress ---------- */
(function(){var raw=null,i;try{raw=localStorage.getItem(KEY);}catch(e){}
 if(raw&&raw.charAt(0)==='{'){try{var v=JSON.parse(raw),a=v.st||{};for(i=1;i<=NL;i++){var n=a[i]|0;if(n>0)P.st[i]=Math.min(3,n);var bb=(v.bs||{})[i]|0;if(bb>0)P.bs[i]=Math.min(NSTAR,bb);}P.tut=v.tut?1:0;}catch(e){}}
 /* stars already earned in the old Sky Hop (levels 1-5 in the grown-ups page) are kept */
 try{var pg=S.prog&&S.prog.wags;if(pg)for(i=1;i<=5;i++){var m=pg[i]|0;if(m>0&&!(P.st[i]>=m))P.st[i]=Math.min(3,m);}}catch(e){}
})();
function save(){try{localStorage.setItem(KEY,JSON.stringify({v:3,st:P.st,bs:P.bs,tut:P.tut}));}catch(e){}
 try{var pg=S.prog.wags=S.prog.wags||{},i;for(i=1;i<=5;i++)if((P.st[i]|0)>(pg[i]||0))pg[i]=P.st[i];saveP();}catch(e){}}
function stars(n){return P.st[n]|0;}
/* best number of stars found in a level (0..10). Levels finished before the 10-star rule keep their progress and count as complete. */
function best(n){var b=P.bs[n]|0;return b>0?b:(stars(n)>0?NSTAR:0);}
function totalBest(){var t=0,i;for(i=1;i<=NL;i++)t+=best(i);return t;}
function total(){var t=0,i;for(i=1;i<=NL;i++)t+=stars(i);return t;}
function doneCount(){var t=0,i;for(i=1;i<=NL;i++)if(stars(i)>0)t++;return t;}
function isOpen(n){return n>=1&&n<=NL&&(n===1||stars(n-1)>0);}
function worldOf(n){return Math.floor((n-1)/PER);}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rnd(a,b){return a+Math.random()*(b-a);}
function easy(){return S.age==='3-5';}
/* ---------- sound (follows the app's sound settings) ---------- */
function tone(f,d,type,vol,to,delay){if(!S.sfx||S.sv<=0)return;try{var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state==='suspended'&&A.resume)A.resume();var t0=A.currentTime+(delay||0),o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.001,(vol||.2)*S.sv),t0+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+d+.03);}catch(e){}}
var SFX={
 jump:function(){tone(380,.12,'sine',.14,640);},
 land:function(){tone(170,.1,'sine',.18,95);},
 star:function(){tone(880,.1,'triangle',.18);tone(1320,.15,'triangle',.18,0,.08);},
 fall:function(){tone(460,.5,'sine',.16,170);},
 win:function(){[523,659,784,1047].forEach(function(n,i){tone(n,.28,'triangle',.18,0,i*.15);});},
 tap:function(){tone(520,.05,'sine',.12);}
};
/* ---------- the 30 levels ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
/* furthest sideways Wags can travel while rising dy and landing on a branch dy above (in 400-px-wide level units, with a safety factor) */
function reachX(dy,vj){vj=vj||VJ;var q=vj*vj-2*GRAV*dy,T=(vj+Math.sqrt(Math.max(0,q)))/GRAV;return MAXV*T*.7;}
var SPRING=1.35,GONE=300;
var PATS=[0,1,2,3,4,5];
function genLevel(n,ez){
 var key=n+(ez?'e':'n');if(cache[key])return cache[key];
 var r=rng(7000+n*131),w=worldOf(n),i5=(n-1)%PER,d=(n-1)/(NL-1);
 function R(a,b){return a+(b-a)*r();}
 /* a long course: 24 branches in level 1, about 70 in level 30. Every bounce takes a little over a second. */
 var cnt=Math.round((24+d*46+(n%3)*2)*(ez?.72:1)),gmin=(84+d*44)*(ez?.88:1),gmax=(100+d*46)*(ez?.88:1),wBase=(150-d*70)*(ez?1.2:1);
 var dxMax=(88+d*58),m=10,x=200,y=0,dirn=r()<.5?-1:1,run=2,plats=[],k;
 /* what each world may build its sections from, and how the branches may be laid out. Later worlds mix more of both. */
 var FEAT=[['plain','cone','plain'],['move','cone','plain','move'],['crumble','move','cone','gate'],['spring','cross','crumble','move'],['cross','gate','spring','crumble','move'],['cross','gate','spring','crumble','move','cross']][w];
 var PW=[[0,0,2],[0,1,2],[1,2,3],[2,3,1],[0,1,2,3],[1,2,3,4]][w];
 var q=(ez?.3:.42)+d*.3,sec=-1,left=0,feat='plain',pat=0;
 plats.push({x:200,y:0,w:Math.min(230,wBase+60),t:'n',main:1});
 for(k=1;k<=cnt;k++){
  if(left--<=0){left=Math.floor(R(4,7))-1;sec++;feat=(n===1||k<4)?'plain':FEAT[(sec+i5+Math.floor(r()*2))%FEAT.length];pat=PW[Math.floor(r()*PW.length)];}
  var prev=plats[plats.length-1],spr=prev.t==='s';
  var dy=spr?R(215,245):R(gmin,gmax),cap=Math.min(dxMax,reachX(dy,spr?VJ*SPRING:VJ)/1.15*.85),dx;
  if(spr)cap=Math.min(cap,70);
  if(pat===0){dirn=-dirn;dx=R(.25,.8)*cap*dirn;}
  else if(pat===1){dirn=-dirn;dx=R(.6,1)*cap*dirn;}
  else if(pat===2){if(run--<=0){dirn=-dirn;run=Math.floor(R(2,5));}dx=R(.5,.9)*cap*dirn;}
  else if(pat===3){if(r()<.6)dirn=-dirn;dx=(k%2?R(.8,1):R(.1,.4))*cap*dirn;}
  else{dirn=r()<.5?-1:1;dx=R(.3,1)*cap*dirn;}
  var wd=Math.max(56,wBase+R(-8,8)),nx=x+dx;
  if(nx<wd/2+m||nx>400-wd/2-m){nx=x-dx;dirn=-dirn;}
  nx=clamp(nx,wd/2+m,400-wd/2-m);
  y-=dy;x=nx;
  var p={x:x,y:y,w:wd,t:'n',main:1};
  if(k>=3&&k<cnt-1&&r()<q){
   if(feat==='move'&&!spr){p.t='m';p.rg=24+d*16;p.sp=.016+d*.006;p.ph=R(0,TAU);p.cx=clamp(x,wd/2+m+p.rg,400-wd/2-m-p.rg);p.x=p.cx;x=p.cx;}
   else if(feat==='crumble'&&!spr&&prev.t!=='c')p.t='c';
   else if(feat==='spring'&&prev.t==='n'&&k<cnt-3){p.t='s';p.w=Math.max(p.w,92);}
   else if(feat==='cone'||feat==='gate'||feat==='cross')p.hz=feat;
  }
  plats.push(p);
 }
 /* the goal: a wide branch at the top beside the Wishing Tree */
 var gy=y-(gmin+gmax)/2,gx=clamp(x+R(-1,1)*Math.min(dxMax,90),135,265);
 plats.push({x:gx,y:gy,w:250,t:'g',main:1});
 /* prickly pine cones. They sit beside a landing branch, or sway across the gap below it, so there is always a clear way past. */
 var haz=[];
 plats.forEach(function(p,i){if(!p.hz)return;var a=plats[i-1];
  if(p.hz==='cross'){if(a.t==='s'||ez&&w<5)p.hz='cone';else{if(a.t==='c')a.t='n';var mid=(a.x+p.x)/2,amp=Math.max(Math.abs(p.x-a.x)/2+50,90);mid=clamp(mid,amp+18,400-amp-18);if(mid!==mid||amp>180)p.hz='cone';else{haz.push({x:mid,y:a.y-R(88,118),t:'x',amp:amp,sp:.02+d*.012,ph:R(0,TAU)});return;}}}
  var sides=p.hz==='gate'?[-1,1]:[r()<.5?-1:1];
  sides.forEach(function(sd,j){var off=p.w/2+(p.t==='m'?p.rg:0)+R(50,66),hx=p.x+sd*off;if(hx<16||hx>384){if(j||sides.length>1)return;hx=p.x-sd*off;if(hx<16||hx>384)return;}haz.push({x:hx,y:p.y-R(34,58),t:'k'});});});
 /* a side branch next to route branch i: reachable, and never a dead end */
 function sideOf(i,wide){var p=plats[i],nx=plats[i+1];if(!nx||p.t==='g')return null;var s=r()<.5?-1:1,ew=Math.max(60,wBase*(wide||.8)),ex=p.x+s*(p.w*.5+R(55,95)),ey=p.y+R(-22,22);
  if(ex<ew/2+m||ex>400-ew/2-m)ex=p.x-s*(p.w*.5+R(55,95));if(ex<ew/2+m||ex>400-ew/2-m)return null;
  var ddy=ey-nx.y;if(ddy<40||ddy>135)return null;if(Math.abs(nx.x-ex)>Math.min(dxMax,reachX(ddy)/1.15*.8))return null;
  var bad=haz.some(function(h){return Math.abs(h.x-ex)<ew/2+44+(h.amp||0)&&Math.abs(h.y-ey)<80;});if(bad)return null;
  return {x:ex,y:ey,w:ew,t:'n',main:0};}
 /* a few extra branches so early levels feel roomy (they never block the route) */
 var extra=[],pc=[.34,.26,.18,.1,.06,0][w];
 plats.forEach(function(p,i){if(i<1||p.t==='g'||r()>pc)return;var e=sideOf(i);if(e)extra.push(e);});
 /* ten stars spread along the whole course: some above a branch, some out on a side branch, some hanging in the air beside the way up */
 var sts=[],i,prevI=0,ids=[],last=cnt-4;
 for(i=0;i<NSTAR;i++){var idx=2+Math.round((last-2)*(i+.5)/NSTAR);if(idx<=prevI)idx=prevI+1;ids.push(idx);prevI=idx;}
 var pAir=ez?[0,.1,.15,.2,.25,.3][w]:[.1,.25,.32,.4,.45,.5][w],pSide=[.15,.2,.22,.25,.28,.3][w];
 for(i=0;i<NSTAR;i++){var b=plats[ids[i]],u=r(),st=null;
  if(n>1&&u<pSide){var e2=sideOf(ids[i],1);if(e2){extra.push(e2);st={x:e2.x,y:e2.y-46,pi:ids[i]};}}
  else if(n>1&&u<pSide+pAir&&b.t==='n'&&!plats[ids[i]+1].hz){var sd2=r()<.5?-1:1,ax=b.x+sd2*R(46,92);if(ax<24||ax>376)ax=b.x-sd2*R(46,92);var ay=b.y-R(104,150);
   if(ax>=24&&ax<=376&&!haz.some(function(h){return Math.abs(h.x-ax)<70+(h.amp||0)&&Math.abs(h.y-ay)<70;}))st={x:ax,y:ay,pi:ids[i],air:1};}
  if(!st){st={x:b.t==='m'?b.cx:b.x,y:b.y-46,pi:ids[i]};b.star=1;}
  sts.push(st);}
 var L={n:n,w:w,plats:plats.concat(extra),path:plats,stars:sts,haz:haz,goalY:gy,top:Math.round(-gy)};
 cache[key]=L;return L;
}
/* ---------- the world look (the book's blue skies, white clouds, green pines with brown trunks) ---------- */
var TH=[{sky:['#00AEEF','#CDEFFB'],far:'#a9dcc8',farT:'#d8c3a3',near:'#006B3F',trunk:'#96603A',cloud:'#fff'},
 {sky:['#0072BC','#8AD3F2'],far:'#9ad3bd',farT:'#cfb994',near:'#006B3F',trunk:'#96603A',cloud:'#fff'},
 {sky:['#0057A8','#66BAE8'],far:'#8cc9b3',farT:'#c9b08c',near:'#00603a',trunk:'#8a5532',cloud:'#fff'},
 {sky:['#00AEEF','#ffffff'],far:'#b5e3d1',farT:'#dcc7a8',near:'#006B3F',trunk:'#96603A',cloud:'#fff'},
 {sky:['#9ED8F5','#E8F7FF'],far:'#a9dcc8',farT:'#d8c3a3',near:'#006B3F',trunk:'#96603A',cloud:'#fff'},
 {sky:['#F58220','#FFE600'],far:'#c3cf8a',farT:'#c9a272',near:'#0b5a35',trunk:'#7a4a28',cloud:'#FFF3C4'}];
/* ---------- simulation (no drawing in here) ---------- */
function build(n,ez,Wd){
 var L=genLevel(n,ez),y0=H-70,f=Wd/400,pl=[],i;
 L.plats.forEach(function(p){var o={x:p.x*f,y:y0+p.y,w:p.w,t:p.t,main:p.main,sq:0,gone:0,star:p.star?1:0};if(p.t==='m'){o.cx=p.cx*f;o.rg=p.rg;o.sp=p.sp;o.ph=p.ph;}pl.push(o);});
 var sts=L.stars.map(function(s){return {x:s.x*f,y:y0+s.y,got:0,ph:Math.random()*TAU,pi:s.pi};});
 var haz=L.haz.map(function(h){var x=h.x*f,o={x:x,y:y0+h.y,t:h.t,cx:x};if(h.t==='x'){o.amp=Math.min(h.amp,x-18,Wd-18-x);o.sp=h.sp;o.ph=h.ph;}return o;});
 var path=pl.filter(function(p){return p.main;});
 var goalY=y0+L.goalY,lives=ez?0:3;
 return {n:n,ez:ez,W:Wd,L:L,plats:pl,path:path,stars:sts,haz:haz,goal:path[path.length-1],cam:0,minCam:goalY-H*.52,wx:path[0].x,wy:y0,vx:0,vy:0,face:1,faceS:1,state:'ready',rt:0,t:0,got:0,sqT:0,tilt:0,evs:[],fx:[],winT:0,lostT:0,hint:0,hintT:0,msgT:0,blinkT:0,last:0,flash:0,lives:lives,maxL:lives,safe:0,stun:0,y0:y0};
}
function step(s,k,want){
 var i,p,oy;s.t+=k;
 if(s.state==='ready'){s.rt+=k;if(s.rt>=38){s.state='play';s.vy=-VJ;s.evs.push('jump');}return;}
 if(s.state==='win'||s.state==='short'){s.winT+=k;s.vx*=Math.pow(.8,k);return;}
 if(s.state==='lost'){s.lostT+=k;s.vy+=GRAV*k;s.wy+=s.vy*k;return;}
 for(i=0;i<s.plats.length;i++){p=s.plats[i];if(p.t==='m')p.x=p.cx+Math.sin(s.t*p.sp+p.ph)*p.rg;if(p.sq>0)p.sq-=k;if(p.gone>0)p.gone-=k;}
 for(i=0;i<s.haz.length;i++){p=s.haz[i];if(p.t==='x')p.x=p.cx+Math.sin(s.t*p.sp+p.ph)*p.amp;}
 if(s.stun>0)s.stun-=k;
 if(want&&s.stun<=22){s.vx+=want*ACC*k;s.vx=clamp(s.vx,-MAXV,MAXV);s.face=want;}else s.vx*=Math.pow(FRIC,k);
 s.wx+=s.vx*k;if(s.wx<-14)s.wx=s.W+14;else if(s.wx>s.W+14)s.wx=-14;
 oy=s.wy;s.vy+=GRAV*k;s.wy+=s.vy*k;
 if(s.vy>0){
  for(i=0;i<s.plats.length;i++){p=s.plats[i];
   if(p.gone<=0&&oy<=p.y+2&&s.wy>=p.y-2&&Math.abs(s.wx-p.x)<p.w/2+12){
    s.wy=p.y;p.sq=10;s.sqT=9;s.last=i;
    if(p.t==='g'){s.vy=0;s.winT=0;if(s.got>=NSTAR){s.state='win';s.evs.push('win');}else{s.state='short';s.evs.push('short');}}
    else{s.vy=p.t==='s'?-VJ*SPRING:-VJ;s.evs.push(p.t==='s'?'spring':'land');s.evs.push('jump');
     if(p.t==='c'){p.gone=GONE;s.evs.push('crack');}else s.safe=i;}
    s.landX=p.x;s.landY=p.y;break;}
  }
 }
 /* a prickly pine cone bumps Wags back down; it never hurts him */
 if(s.stun<=0)for(i=0;i<s.haz.length;i++){p=s.haz[i];if(Math.abs(p.x-s.wx)<32&&Math.abs(p.y-(s.wy-34))<38){s.vy=Math.max(s.vy,3.5);s.vx=(s.wx<p.x?-1:1)*4;s.stun=40;s.evs.push('bump');s.sx=p.x;s.sy=p.y;break;}}
 for(i=0;i<s.stars.length;i++){var t=s.stars[i];if(t.got||t.dead)continue;
  if(Math.abs(t.x-s.wx)<38&&Math.abs(t.y-(s.wy-36))<40){t.got=1;s.got++;s.evs.push('star');s.sx=t.x;s.sy=t.y;}
  /* a star left behind flies up to a branch further on, so the level can always still be finished */
  else if(t.y>s.cam+H+34){var j,tg=null;for(j=1;j<s.path.length-1;j++){p=s.path[j];if(p.y<s.cam-30&&!p.star&&p.t!=='m'){tg=p;break;}}
   if(tg){tg.star=1;t.x=tg.x;t.y=tg.y-46;s.evs.push('moved');}else t.dead=1;}}
 var tgt=s.wy-H*.42;if(tgt<s.cam)s.cam=Math.max(s.minCam,tgt);
 if(s.sqT>0)s.sqT-=k;
 if(s.wy>s.cam+H+70){
  s.evs.push('fall');
  if(s.maxL){s.lives--;if(s.lives<=0){s.state='lost';s.lostT=0;s.vy=0;return;}}
  /* back to the last sturdy branch Wags stood on, with every star he has found */
  p=s.plats[s.safe];for(i=0;i<s.plats.length;i++)s.plats[i].gone=0;
  s.wx=p.x;s.wy=p.y;s.vx=0;s.vy=0;s.stun=0;s.state='ready';s.rt=0;if(p.y>s.cam+H-110)s.cam=p.y-H*.7;s.evs.push('back');
 }
}
/* ---------- drawing helpers (bold black outlines and flat colours, like the book) ---------- */
function rr(x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function text(s,x,y,sz,al,col){c.font='700 '+sz+'px Advert,Trebuchet MS,Verdana,sans-serif';c.textAlign=al||'center';c.textBaseline='alphabetic';c.lineJoin='round';c.lineWidth=Math.max(4,sz*.22);c.strokeStyle='#000';c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y);}
function bough(x,y,w,h,fill,lw,ol){c.beginPath();c.moveTo(x,y-h);c.lineTo(x+w*.2,y-h*.52);c.lineTo(x+w*.1,y-h*.52);c.lineTo(x+w*.5,y);c.lineTo(x+w*.16,y-h*.12);c.lineTo(x-w*.18,y-h*.1);c.lineTo(x-w*.5,y);c.lineTo(x-w*.1,y-h*.52);c.lineTo(x-w*.2,y-h*.52);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=lw||3;c.lineJoin='round';c.strokeStyle=ol||'#000';c.stroke();}
function cloud(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);var l=[[-26,6,13],[-8,-3,18],[14,0,16],[32,7,11]];c.lineWidth=7;c.strokeStyle='#000';l.forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.stroke();});c.fillStyle=col;l.forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill();});c.fillRect(-26,-3,58,16);c.restore();}
function starPath(x,y,r,col){c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=3;c.lineJoin='round';c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*.45:r;c.lineTo(x+Math.cos(a)*rad,y+Math.sin(a)*rad);}c.closePath();c.fill();c.stroke();}
function trunkCol(x,w,fill,lw){c.fillStyle=fill;c.strokeStyle='#000';c.lineWidth=lw;c.lineJoin='round';c.beginPath();c.rect(x-w/2,-10,w,H+20);c.fill();c.stroke();}
/* ---------- Wags: the ORIGINAL book artwork, never recoloured ---------- */
var WIMG=new Image();WIMG.src=IMG.wagsgame;
var TIMG=new Image();TIMG.src=IMG.tree;
function drawWags(x,y,s){
 if(!(WIMG.complete&&WIMG.naturalWidth))return;
 var w=104,h=w*WIMG.naturalHeight/WIMG.naturalWidth,sx=1,sy=1,tilt=0,yo=0;
 if(s.state==='ready'){var b=Math.sin(s.t*.07);sy=1+b*.022;sx=1-b*.014;tilt=Math.sin(s.t*.045)*.025;}   /* calm idle: breathing and a little sway */
 else if(s.state==='win'){yo=-Math.abs(Math.sin(s.winT*.1))*16;tilt=Math.sin(s.winT*.12)*.12;var q=Math.abs(Math.sin(s.winT*.1));sy=1+q*.06;sx=1-q*.04;}
 else if(s.state==='short'){tilt=Math.sin(s.winT*.09)*.04;}
  else if(s.state==='lost'){tilt=s.lostT*.03*s.face;}
 else{
  if(s.vy<0){var u=clamp(-s.vy/VJ,0,1);sx=1-.06*u;sy=1+.1*u;}        /* stretch going up */
  else{var f=clamp(s.vy/9,0,1);sx=1-.03*f;sy=1+.07*f;}               /* long and reaching on the way down */
  tilt=clamp(s.vx*.04,-.2,.2)+(s.vy>1?.05*s.face:-.04*s.face);
  if(s.sqT>0){var z=s.sqT/9;sx=1+.2*z;sy=1-.2*z;}                    /* soft squash when landing */
 }
 if(s.stun>0){tilt+=Math.sin(s.t*.9)*.18;}
 c.save();c.translate(x,y+yo);c.rotate(tilt);c.scale(s.faceS*sx,sy);c.drawImage(WIMG,-w/2,-h+6,w,h);c.restore();
}
/* ---------- scenery ---------- */
function drawBG(){
 var T=TH[st.L.w],g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);c.fillStyle=g;c.fillRect(0,0,W,H);
 /* plain and calm: just a sky, one small sun and two slow clouds */
 var sx=W-52,sy=150;c.fillStyle='#FFE600';c.strokeStyle='#000';c.lineWidth=3;c.beginPath();c.arc(sx,sy,22,0,TAU);c.fill();c.stroke();
 var nc=easy()?1:2,i;for(i=0;i<nc;i++){var cx=((i*211+st.t*.04)%(W+200))-100,cy=((((i*257)%(H+160))+st.cam*-.06)%(H+160)+(H+160))%(H+160)-80;cloud(cx,cy,.8+(i%2)*.2,T.cloud);}
 /* the forest floor at the start of the level */
 var gy=H-32-st.cam;if(gy<H+10){c.fillStyle='#7CC242';c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.rect(-6,gy,W+12,H-gy+20);c.fill();c.stroke();}
}
function drawPlat(p){
 var y=p.y-st.cam,x=p.x,w=p.w;if(y<-70||y>H+60)return;
 var T=TH[st.L.w],sq=p.sq>0?Math.sin(p.sq/10*3.14)*3:0,left=x<W/2;
 c.lineWidth=4;c.strokeStyle='#000';
 if(p.gone>0){var gr=1-p.gone/GONE;c.save();c.globalAlpha=.25+.35*gr;c.setLineDash([7,7]);rr(x-w/2,y-8,w,17,8);c.stroke();c.restore();return;}
 c.save();c.translate(0,sq);
 /* the branch itself: the platform */
 rr(x-w/2,y-8,w,17,8);c.fillStyle=p.t==='c'?'#E2C28F':'#B47A4A';c.fill();c.stroke();
 if(p.t==='c'){c.lineWidth=2.5;c.beginPath();[-.25,.05,.3].forEach(function(u){var bx=x+u*w;c.moveTo(bx-4,y-8);c.lineTo(bx+3,y-2);c.lineTo(bx-3,y+3);c.lineTo(bx+2,y+9);});c.stroke();}
 if(p.t==='s'){var sy2=p.sq>0?4:0;c.lineWidth=3.5;c.fillStyle='#fff';c.fillRect(x-7,y-20+sy2,14,13-sy2);c.strokeRect(x-7,y-20+sy2,14,13-sy2);c.fillStyle='#EE1160';c.beginPath();c.moveTo(x-30,y-18+sy2);c.quadraticCurveTo(x,y-50+sy2*2,x+30,y-18+sy2);c.closePath();c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x-12,y-27+sy2,3.5,0,TAU);c.arc(x+2,y-33+sy2,4,0,TAU);c.arc(x+14,y-25+sy2,3,0,TAU);c.fill();}
 c.lineWidth=4;
 c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;c.beginPath();c.moveTo(x-w/2+14,y-1);c.lineTo(x-w/2+14+w*.2,y-1);c.stroke();
 if(p.t==='m'){c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=2;[x-w/2+5,x+w/2-5].forEach(function(ax,j){c.beginPath();c.moveTo(ax+(j?-9:9),y+14);c.lineTo(ax+(j?-3:3),y+10);c.lineTo(ax+(j?-3:3),y+18);c.closePath();c.fill();c.stroke();});}
 c.restore();
}
function drawCone(h){
 var y=h.y-st.cam;if(y<-40||y>H+40)return;
 c.save();c.translate(h.x,y);c.rotate(Math.sin(st.t*.05+h.cx)*.12);c.fillStyle='#9A6A3A';c.strokeStyle='#000';c.lineWidth=3;c.lineJoin='round';c.beginPath();
 for(var i=0;i<16;i++){var a=i*TAU/16,q2=i%2?14:22;c.lineTo(Math.cos(a)*q2*.86,Math.sin(a)*q2);}c.closePath();c.fill();c.stroke();
 c.fillStyle='#fff';c.beginPath();c.arc(-5,-3,4,0,TAU);c.arc(5,-3,4,0,TAU);c.fill();c.fillStyle='#000';c.beginPath();c.arc(-5,-2.5,2,0,TAU);c.arc(5,-2.5,2,0,TAU);c.fill();
 c.lineWidth=2.5;c.beginPath();c.moveTo(-9,-9);c.lineTo(-2,-7);c.moveTo(9,-9);c.lineTo(2,-7);c.stroke();c.beginPath();c.arc(0,9,5,Math.PI+.35,TAU-.35);c.stroke();c.restore();
}
function drawGoal(p){
 var y=p.y-st.cam;if(y<-200||y>H+60)return;
 if(TIMG.complete&&TIMG.naturalWidth){var th=150,tw=th*TIMG.naturalWidth/TIMG.naturalHeight;c.drawImage(TIMG,p.x-tw/2,y-th-2,tw,th);}
 var bob=Math.sin(st.t*.06)*3;starPath(p.x,y-186+bob,17,'#FFE600');
}
/* ---------- gentle particles ---------- */
function fxAdd(x,y,cols,n,up){for(var i=0;i<n;i++){var a=rnd(0,TAU),sp=rnd(.4,1.8);st.fx.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(up||.6),l:rnd(28,44),m:44,c:cols[Math.floor(Math.random()*cols.length)],z:rnd(3,5.5)});}}
function draw(){
 c.setTransform(dpr*sc,0,0,dpr*sc,0,0);
 drawBG();
 var goal=st.goal;
 st.plats.forEach(function(p){if(p!==goal)drawPlat(p);});
 drawGoal(goal);drawPlat(goal);
 st.haz.forEach(drawCone);
 /* how far up the course Wags is */
 var pr=clamp((st.y0-st.wy)/(st.y0-st.goal.y),0,1);c.fillStyle='rgba(255,255,255,.55)';c.strokeStyle='#000';c.lineWidth=2.5;rr(W-13,H*.3,7,H*.5,3.5);c.fill();c.stroke();c.fillStyle='#EE1160';c.beginPath();c.arc(W-9.5,H*.8-pr*H*.5,6.5,0,TAU);c.fill();c.stroke();starPath(W-9.5,H*.3-10,8,'#FFE600');
 st.stars.forEach(function(s){if(s.got||s.dead)return;var y=s.y-st.cam+Math.sin(st.t*.07+s.ph)*3;if(y<-30||y>H+30)return;starPath(s.x,y,13,'#FFE600');});
 var wy=st.wy-st.cam,xs=[st.wx];if(st.wx<60)xs.push(st.wx+W);if(st.wx>W-60)xs.push(st.wx-W);
 xs.forEach(function(x){drawWags(x,wy,st);});
 st.fx.forEach(function(f){c.globalAlpha=clamp(f.l/f.m*1.4,0,1);c.fillStyle=f.c;c.strokeStyle='#000';c.lineWidth=1;c.beginPath();c.arc(f.x,f.y-st.cam,f.z/2,0,TAU);c.fill();});c.globalAlpha=1;
 /* level and world name, fades away on its own */
 if(st.msgT>0){var al=clamp(st.msgT/30,0,1);c.globalAlpha=al;text('Level '+st.n,W/2,H*.2,30,'center','#fff');text(WN[st.L.w],W/2,H*.2+30,20,'center','#FFE600');text('Collect all '+NSTAR+' stars!',W/2,H*.2+58,20,'center','#fff');c.globalAlpha=1;}
 /* the first-level tutorial */
 if(st.hint===1){c.globalAlpha=.7+.3*Math.sin(st.hintT*.1);text('Tap LEFT or RIGHT',W/2,H*.3,26,'center','#fff');text('to steer Wags!',W/2,H*.3+30,26,'center','#fff');
  c.fillStyle='rgba(255,255,255,.3)';rr(10,H*.52,W/2-16,H*.2,18);c.fill();rr(W/2+6,H*.52,W/2-16,H*.2,18);c.fill();
  text('\u25C0',W*.25,H*.52+H*.12,40,'center','#FFE600');text('\u25B6',W*.75,H*.52+H*.12,40,'center','#FFE600');c.globalAlpha=1;}
 else if(st.hint===2){c.globalAlpha=clamp(st.hintT/20,0,1)*clamp((300-st.hintT)/30,0,1);text('Land on the branches!',W/2,H*.3,24,'center','#fff');text('Collect all '+NSTAR+' stars and climb up!',W/2,H*.3+28,24,'center','#fff');c.globalAlpha=1;}
 if(st.stun>0&&st.state==='play'){c.globalAlpha=clamp(st.stun/20,0,1);text('Watch out!',W/2,H*.3,26,'center','#FFE600');c.globalAlpha=1;}
 if(st.state==='lost'){c.globalAlpha=clamp(st.lostT/15,0,1);text('Oops! Let\u2019s try again',W/2,H*.45,28,'center','#fff');c.globalAlpha=1;}
}
/* ---------- DOM: HUD, pause, level complete ---------- */
function q(s){return root.querySelector(s);}
function hudUpdate(){var a=q('#sh-lv'),b=q('#sh-sc');if(!a||!st)return;a.textContent=st.n;var v=st.got+'/'+NSTAR;if(b.getAttribute('data-v')!==v){b.setAttribute('data-v',v);b.textContent=v;}}
var SHH='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 13z" fill="#EE1160" stroke="#000" stroke-width="2"/></svg>';
function hudHearts(){var e=q('#sh-hp');if(!e||!st)return;if(!st.maxL){e.hidden=true;return;}e.hidden=false;var h='',i;for(i=0;i<st.maxL;i++)h+=i<st.lives?SHH:SHH.replace('#EE1160','#ddd');e.innerHTML=h;e.setAttribute('aria-label',Math.max(0,st.lives)+' hearts left');}
function sndLabel(){return S.sfx?'Sound: On':'Sound: Off';}
function setPause(on){if(!root||!st||st.state==='win'||st.state==='short'||st.state==='lost'||ending)return;paused=on;q('#sh-pv').hidden=!on;if(on){var b=q('#sh-resume');if(b)setTimeout(function(){try{b.focus({preventScroll:true});}catch(e){}},50);}else last=0;}
function starRow(g){var h='',i;for(i=1;i<=NSTAR;i++)h+=i<=g?STAR:STAR0;return h;}
function showWin(){
 var o=q('#sh-go');if(!o||!st)return;ending=true;
 var n=st.n,g=Math.min(st.got,NSTAR);
 if(g>=NSTAR&&!(P.st[n]>=3))P.st[n]=3;
 if(g>(P.bs[n]|0))P.bs[n]=g;save();
 q('#sh-go').setAttribute('aria-label','Level complete');
 q('#sh-gt').textContent=n===NL?'You did it, Master Jumper!':'Level '+n+' complete!';
 q('#sh-gstars').innerHTML=starRow(g);q('#sh-gc').textContent='Stars found: '+g+' of '+NSTAR;
 q('#sh-again').textContent='Play again';
 var nx=q('#sh-next');nx.hidden=n>=NL;
 o.hidden=false;var b=n>=NL?q('#sh-again'):nx;if(b)setTimeout(function(){try{b.focus({preventScroll:true});}catch(e){}},50);
 try{speak(n===NL?'Ruff ruff! You are a Master Jumper!':'Ruff ruff! You did it!');}catch(e){}
}
/* reached the top without all 10 stars: the level is not finished yet, so Wags tries again */
function showShort(){
 var o=q('#sh-go');if(!o||!st)return;ending=true;
 var n=st.n,g=Math.min(st.got,NSTAR);
 if(g>(P.bs[n]|0)){P.bs[n]=g;save();}
 q('#sh-go').setAttribute('aria-label','Collect all the stars');
 q('#sh-gt').textContent='So close!';
 q('#sh-gstars').innerHTML=starRow(g);q('#sh-gc').textContent='Stars found: '+g+' of '+NSTAR+'. Find all '+NSTAR+' stars to finish the level!';
 q('#sh-next').hidden=true;q('#sh-again').textContent='Try again';
 o.hidden=false;var b=q('#sh-again');if(b)setTimeout(function(){try{b.focus({preventScroll:true});}catch(e){}},50);
 try{speak('Ruff! Let us find all the stars!');}catch(e){}
}
function startLevel(n){
 if(!root)return;lvl=clamp(n|0||1,1,NL);if(!isOpen(lvl))lvl=1;selN=lvl;
 tms.forEach(clearTimeout);tms=[];ending=false;paused=false;
 q('#sh-go').hidden=true;q('#sh-pv').hidden=true;ptr={};keys.l=keys.r=0;
 st=build(lvl,easy(),W);st.msgT=110;
 if(lvl===1&&!P.tut)st.hint=1;
 var T=TH[st.L.w];q('.sh-wrap').style.background=T.sky[0];
 q('#sh-cv').setAttribute('aria-label','Wags: Sky Jump, level '+lvl+'. Tap the left side of the screen to move Wags left, and the right side to move right.');
 last=0;hudUpdate();hudHearts();
}
function restart(){SFX.tap();startLevel(lvl);}
function goLevels(){SFX.tap();stopGame();S.gm='lv';render();}
function goMini(){SFX.tap();stopGame();S.gm='pick';render();}
/* ---------- sizing ---------- */
function resize(fresh){if(!root||!cv)return;var vw=root.clientWidth||innerWidth,vh=root.clientHeight||innerHeight;if(fresh===true||!st){W=Math.round(clamp(H*vw/vh,330,460));}dpr=Math.min(2.5,window.devicePixelRatio||1);var scale=Math.min(vw/W,vh/H),cw=Math.floor(W*scale),ch=Math.floor(H*scale);cv.style.width=cw+'px';cv.style.height=ch+'px';cv.width=Math.round(W*dpr*(cw/W));cv.height=Math.round(H*dpr*(ch/H));sc=cw/W;}
/* ---------- loop ---------- */
function handleEvents(){
 var e=st.evs,i;st.evs=[];
 for(i=0;i<e.length;i++){var v=e[i];
  if(v==='jump')SFX.jump();
  else if(v==='land'){SFX.land();fxAdd(st.landX,st.landY,['#006B3F','#7CC242'],4,.2);}
  else if(v==='star'){SFX.star();fxAdd(st.sx,st.sy,['#FFE600','#fff'],7,.8);var b=q('#sh-sp');if(b){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');}hudUpdate();}
  else if(v==='fall'){SFX.fall();hudHearts();}
  else if(v==='back'){hudHearts();try{speak('Oops! Let us try again!');}catch(x){}}
  else if(v==='bump'){SFX.fall();fxAdd(st.sx,st.sy,['#9A6A3A','#fff'],6,.3);if(st.t-(st.bumpV||-999)>260){st.bumpV=st.t;try{speak('Watch out for the prickly pine cones!');}catch(x){}}}
  else if(v==='crack'){SFX.land();fxAdd(st.landX,st.landY,['#E2C28F','#B47A4A'],8,.1);}
  else if(v==='spring'){SFX.star();fxAdd(st.landX,st.landY-20,['#EE1160','#fff'],6,.9);}
  else if(v==='moved'){SFX.tap();}
  else if(v==='win'){SFX.win();fxAdd(st.wx,st.wy-60,['#FFE600','#EE1160','#29B0E6','#fff'],14,1.2);tms.push(setTimeout(showWin,1500));}
  else if(v==='short'){SFX.land();tms.push(setTimeout(showShort,900));}
 }
}
function update(k){
 var want=keys.r-keys.l;if(!want){var pd=0,id;for(id in ptr)pd+=ptr[id];want=pd>0?1:(pd<0?-1:0);}
 if(want&&st.hint===1){st.hint=2;st.hintT=0;P.tut=1;save();}
 if(want&&st.state==='ready')st.rt=Math.max(st.rt,30);
 step(st,k,want);handleEvents();
 st.faceS+=(st.face-st.faceS)*clamp(.28*k,0,1);
 if(st.hint)st.hintT+=k;if(st.hint===2&&st.hintT>300)st.hint=0;
 if(st.msgT>0)st.msgT-=k;
 var i;for(i=st.fx.length-1;i>=0;i--){var f=st.fx[i];f.x+=f.vx*k;f.y+=f.vy*k;f.vy+=.06*k;f.l-=k;if(f.l<=0)st.fx.splice(i,1);}
 if(st.state==='win'&&st.winT>0&&st.winT<70&&((st.winT|0)%24===0)&&Math.random()<.3)fxAdd(st.wx+rnd(-40,40),st.wy-90,['#FFE600','#EE1160','#29B0E6'],3,.4);
 if(st.state==='lost'&&st.lostT>80&&!ending){ending=true;startLevel(lvl);}
}
function frame(ts){raf=requestAnimationFrame(frame);if(!st)return;var dt=last?ts-last:16.7;last=ts;var k=Math.min(2.2,dt/16.667);if(!paused)update(k);if(!st)return;draw();}
function sideOf(e){var r=root.getBoundingClientRect();return (e.clientX-r.left)<r.width/2?-1:1;}
function isUI(e){return !!(e.target&&e.target.closest&&e.target.closest('button,.sh-veil'));}
function on(t,tg,f,o){tg.addEventListener(t,f,o||false);hs.push([tg,t,f,o||false]);}
function stop(){if(raf){cancelAnimationFrame(raf);raf=0;}tms.forEach(clearTimeout);tms=[];hs.forEach(function(h){try{h[0].removeEventListener(h[1],h[2],h[3]);}catch(e){}});hs=[];if(root){try{root.innerHTML='';}catch(e){}}root=cv=c=null;st=null;ptr={};keys.l=keys.r=0;ending=false;}
function mount(el){
 stop();root=el;if(!root)return;
 root.innerHTML='<div class="sh-wrap"><canvas id="sh-cv" role="img" aria-label="Wags: Sky Jump"></canvas>'+
 '<div class="sh-hud"><div class="sh-pill"><span>Level</span><b id="sh-lv">1</b></div><div class="sh-pill sh-bestp" id="sh-sp"><span>Stars</span><b id="sh-sc" data-v="">0/'+NSTAR+'</b></div><div class="sh-pill sh-hp" id="sh-hp" hidden></div><button class="sh-pause" id="sh-pause" aria-label="Pause"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1.5" fill="#000"/><rect x="14" y="5" width="4" height="14" rx="1.5" fill="#000"/></svg></button></div>'+
 '<div class="sh-veil" id="sh-pv" hidden><div class="sh-modal" role="dialog" aria-label="Paused"><h2>Paused</h2><p class="sh-sub">Wags is taking a breather!</p><button class="sh-btn" id="sh-resume">Keep jumping</button><div class="sh-two"><button class="sh-btn alt" id="sh-rs2">Restart</button><button class="sh-btn alt" id="sh-snd">'+sndLabel()+'</button></div><div class="sh-two"><button class="sh-btn alt" id="sh-lvls">Levels</button><button class="sh-btn alt" id="sh-mini">Mini Games</button></div></div></div>'+
 '<div class="sh-veil" id="sh-go" hidden><div class="sh-modal" role="dialog" aria-label="Level complete"><div class="sh-wm">'+ART.wags(S.wag)+'</div><h2 id="sh-gt">Level complete!</h2><div class="sh-gstars" id="sh-gstars"></div><p id="sh-gc"></p><button class="sh-btn" id="sh-next">Next level</button><div class="sh-two"><button class="sh-btn alt" id="sh-again">Play again</button><button class="sh-btn alt" id="sh-golv">Levels</button></div></div></div></div>';
 cv=q('#sh-cv');c=cv.getContext('2d');
 resize(true);startLevel(cur());
 var wrap=q('.sh-wrap');
 on('pointerdown',wrap,function(e){if(isUI(e))return;e.preventDefault();try{wrap.setPointerCapture(e.pointerId);}catch(x){}if(paused||!st)return;ptr[e.pointerId]=sideOf(e);});
 on('pointermove',wrap,function(e){if(ptr[e.pointerId]!==undefined)ptr[e.pointerId]=sideOf(e);});
 ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){on(t,wrap,function(e){delete ptr[e.pointerId];});});
 on('contextmenu',wrap,function(e){e.preventDefault();});
 on('touchmove',wrap,function(e){e.preventDefault();},{passive:false});
 on('keydown',window,function(e){var k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A'){keys.l=1;e.preventDefault();}else if(k==='ArrowRight'||k==='d'||k==='D'){keys.r=1;e.preventDefault();}else if(k==='p'||k==='P'||k==='Escape'){setPause(!paused);}});
 on('keyup',window,function(e){var k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A')keys.l=0;else if(k==='ArrowRight'||k==='d'||k==='D')keys.r=0;});
 on('resize',window,function(){resize(false);});on('orientationchange',window,function(){setTimeout(function(){resize(false);},250);});
 q('#sh-pause').onclick=function(){SFX.tap();setPause(true);};
 q('#sh-resume').onclick=function(){SFX.tap();setPause(false);};
 q('#sh-rs2').onclick=restart;q('#sh-again').onclick=restart;
 q('#sh-snd').onclick=function(){S.sfx=!S.sfx;try{saveS();}catch(e){}this.textContent=sndLabel();SFX.tap();};
 q('#sh-lvls').onclick=goLevels;q('#sh-golv').onclick=goLevels;q('#sh-mini').onclick=goMini;
 q('#sh-next').onclick=function(){SFX.tap();if(lvl<NL)startLevel(lvl+1);};
 last=0;raf=requestAnimationFrame(frame);
}
function pause(){if(root&&st)setPause(true);}
/* ---------- level picker (shown when the Wags card is opened) ---------- */
function cur(){if(selN&&isOpen(selN))return selN;var i;for(i=1;i<=NL;i++)if(isOpen(i)&&!stars(i))return i;return NL;}
function select(n){if(n<1||n>NL)return;if(isOpen(n)){selN=n;msgTxt='';}else msgTxt='Finish Level '+(n-1)+' to open Level '+n+'. You can do it!';}
function menu(){
 var tot=total(),sel=cur(),h='<div class="sb-menu pop"><div class="sb-head"><div class="sh-mwags">'+ART.wags(S.wag)+'</div><div class="sb-hcol"><h2>Wags: Sky Jump</h2><div class="sb-totp">'+STAR+'<b>'+totalBest()+'</b> stars collected</div><p class="sb-sm">'+doneCount()+' of '+NL+' levels finished</p></div></div>';
 h+='<p class="sb-sm">Wags jumps all by himself. Steer him left and right to land on the branches, and collect all '+NSTAR+' stars to finish a level!</p>';
 if(msgTxt)h+='<div class="bubble pop">'+esc(msgTxt)+'</div>';
 var w,i;
 for(w=0;w<NL/PER;w++){
  h+='<h3 class="wn">World '+(w+1)+': '+WN[w]+'</h3><div class="sb-grid">';
  for(i=w*PER+1;i<=w*PER+PER;i++){
   var ok=isOpen(i),s=stars(i),bq=best(i);
   h+='<button class="card sb-t'+(ok?'':' lock')+(i===sel?' sel':'')+(s?' fin':'')+'" data-a="shsel" data-lv="'+i+'"'+(i===sel?' aria-pressed="true"':' aria-pressed="false"')+' aria-label="Level '+i+(ok?', '+bq+' of '+NSTAR+' stars'+(i===sel?', selected':''):', locked, finish level '+(i-1)+' first')+'"><b>'+i+'</b>'+
    (ok?'<span class="sb-ts">'+STAR+bq+'/'+NSTAR+'</span>':'<span class="sb-ts">'+LOCK+'</span>')+(s?'<i class="sb-ck" aria-hidden="true"></i>':'')+'</button>';
  }
  h+='</div>';
 }
 h+='<div class="sb-bar"><div class="sb-sel"><b>Level '+sel+'</b><span>'+WN[worldOf(sel)]+'</span></div><button class="pink sb-play" data-a="shplay">Play</button></div></div>';
 return h;
}
function reset(){P={st:{},bs:{},tut:0};selN=0;msgTxt='';cache={};}
return {mount:mount,stop:stop,pause:pause,menu:menu,select:select,cur:cur,open:isOpen,total:total,done:doneCount,levels:NL,reset:reset,stars:stars,best:total,
 _t:{genLevel:genLevel,build:build,step:step,NL:NL,VJ:VJ,GRAV:GRAV}};
})();
/* ===== STICK'S SKATEBOARD ADVENTURE: free gameplay, 6 worlds x 5 levels =====
   Self-contained module. It uses the app's S (state), G (audio context holder), IMG, render() and stopGame().
   Progress is saved in localStorage key "stickSkate". No accounts, payments or ads. */
var SB=(function(){
var KEY='stickSkate',NL=30,PER=5,SPW=10,PERSTAR=3;
var WNAMES=['Forest Beginnings','Higher Ground','Forest Trails','Longer Rides','Skateboard Expert','Stick\u2019s Final Ride'];
var SPRITE='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABRkAAAELCAYAAABd14EFAACRqElEQVR42u29e5wdVZnv/Y1jQhKIppPo0EEgEAIzagPDpbnNAeTo2DAcHbmcwYmX97xzAigYj6Ct8X1f6fieQ9BRHJ2OYBzfOTpg8EBwRA6E0cEOY7gGJR3FgdxIYroZTNLhkgs0k37/WKtmV+/sXbWqdt337/v51Gd37127qvaqtZ561rOeCwghhBBCCCGEEEIIIcLoAwbVDEIIIYQQQgghhBBCCBeWA2MYo+ICu435ti41kRBCCCGEEEIIIYQQxaQXY8TbCHRH/G4n0G+P0SpjDlvSyHAphBBCCCGEEEIIIUQC1BvyNrbw3YEEryMLQ6N3zA51AyGEEEIIIYQQQggh3OmnZgz0vBjjGvOafXd+wHd6mrw/gpuRcSShdugiXS9JIYQQQgghhBBCWDpLeM0KfxQiHFevwa4WjjPQYP8Vvs/76z5bEOG6+hzkwEjdeQdCrr8/5DcKIYQQQgghhBAiJt3AUIPJ9hDFNEAO+K6xU7dPiEBcDXrddfv3NBlzjbYDdedc3WCfnhjX5GoAXWOvv9H1dDY45rS6Y/QQL4xcCCGEEEIIIYQQTYwCgw0m5P0RjtOd8nV2Nbi+JA2NnpdVj7qEqAg9uBv0BmgeTu3yfW/cNAvP9mTJQqIZGoMI87DsI9wo2l/3+QJ1GyGEEEIIIdKnX5NvIUrNapobAlstxHCA8d5ArRocezChkGswYZBdNDaCJhni6P8NCskWZXo29wf02RVEM+o18ibsdNx3ITAp4PPVjvLGvw0G/PYwmdXMyNpd135pV7gWQgghhBCirekLUOQHC3q9MoAKASutUaG+kmoH44sq9DQYQ64hlTQwaDQLo4xrbIxihDiQUNu5Fp6Yq24mMsTvndftMFYWtjiemnkpznXc9x7GG+wbGQ17Y5w/qpxYHrJPkOzTIoMQQgiRAnOaKCpCiOrT41PCe1Oc1CeBf4LQp1sn2pj6yfKKus/rJ/5DMQwRfXX7DlnDx0DAd5rld2wWltgRwwiSxNivP2ZHg308Q8tKdTfRAt322RpmsO5v0t89795mz+gx+37U8R20rbDjeCiBYx0g2BDp6rEcdowgD8yg8O4BdVEhhBCidRYGKCPKTyJE+zFA6yGUC4FTErymDox3wsKAiVOvbp1oI3p8hooDAcYBAibcnT7Dh2v4YlwjRSPjSV+D3xXn+K3mZ3QxNPSjwjOiNRpVWF5et08UQ15PwNg/4JMPPbRuHPQWDFYkcKyo25oGbbmR8MWHgYDfEiT3hBAJKir9agYh2pJe3wN3oYMClKUy1s/4anBDMiYIkRhraO613EpS9nto7AWRpBGg2cSqW7dVtKmxIiy3WjPPKG8xMa4BMWroY2fANYBb+LarPHKROz2Ox/MbV+TNKOIQZKBbGWNcRzHw9yZ0vK4Ej9VK2PSAw3f6HeSF9AghEqSb2uphfcW2vojH6rMT/4EEBqVWBoXIh7CwA9cQSb8XQKt5Teq9J/qIX/lSiHZ91jd7NneEPPtdJvr+3GUrfZOA5bh7I7gQNYRSiCrQR/N8ZHGMEatDJuNkZCxYQWOD5saQiX+csGn/+8tpnHOxmZFxft1+I5IzokV6yN445/e+HUjoWAtz+i1RdZSghZMFAbJGiwhCtMCg3YaIVs3JxTgRx9h4oIGi0OtTCGSAFCJdWk2wvjDGdzoD3s8qF5MQ7TCmGxViaBRu1BXyfG8UVlg/2RgJ+U5vgNFkeUz51KiKZRLIo0EU4Xk82KAvJj2B7yc5D6WNRM+75uJhFHWBYblvXrKGxjkpu3CrbKvFDJHU/DsvQ+OKFsZlI/17QcbXv7yBztBKbkjQYqUQieMyia83APRzsHdSs0EetXBEowpV9e+pqpsQzenxPTh7AibxA02+vzyCEt/F+MTvYPKvha0YNhv3vS0YFToTbkMhisopTZ7DfoOYV72x2Xge8T1Lm+Uj6g353DV0Oew7/rG7JkRmDJBMRco4esl8dT2RMWMOz9P5KUzihwhfJIhitByI+d2OCPInKJdiUBv1OrR30D1RzmqRxvgu07aC+OkNxlqQDcSUD43mD81yYKrKtGhrBmktdNBlNaW7zqhwgIM9DaJ4K7RyLUmvLPhz0QlRVLpxK6BwgOYhUI3Gal8Lik9/A0VjGsEJq1eHnG8wpkxISi74jbRClGFi0u8gA4LyPwWNM08+JFFNMkyWQOMFS79MmEsyOdritncz2ZyUQVOIqM/irCf3ccd3f8zvLsB98bPZwmMXrXlN9gTso5BKkfYYL8M2QLbemUMJtmEfzfNkKiWTqCS99uHaGWJ4aOQZ4DfsDfgGyiTHYzQzFvYGPHxPwz2c0S+UOhtM8F3yKyQt4AfU5URBaWTM66yTFS6eRCvqZIJ/m+M73ikJTCiiTPyDVim7iKYoBDGf8FVJv6JxT4DcVeoGkQdzHAx1cYwOAw7HzWLi0O0gMzYSz4BZz/I648Fch0lgb5PjKLRKpMF8qmOE6GvBIDpAdE/pkQjGnAUh+wwGHEcLkqJVDlRkjI9kfL75CekmBwJkk8a3qBxDIUqya76UBQ0m6Ssczhc1HKq3iTHE9SHdH+NakgpRSCvkUoi05IF/THUS3ctowMFIF8dzoH6VMWyfOSHniqOAuRhr/WN/dYCRcSxEZiiMQuRBEkb+OAsHSeRdOkBrXpEdMScVYfKgu8m+3Q7HGkShkyI90hjPeRoaV2R4vu4IcjNs/hF0HCFaZbBC4zzrIjAbEzjOStKNkhKi0JMIf+6igYiT/UZJXv3KcFcCA/QeB0F5IMBI6uVv7IswWUm6rVeo64k2n2SsiaCUJ7H1EOw52WyiH5RovhkLfAaTPhovchwIkQk9aIVT5Esf+SjzKxKaCA21+Bu6Yhg8G8mFHt/v8k8wBkPaOqjwhmSCqNKYT2PrJTvPrQMR9JkFIQbQroDjyEFBJMFyZDTM0kPaNae0UqGISjEUougntRLYn7Aho7fJRL1+gtFJMtXkgnIldPs+X05jL4P5jsqCcjKIvMljdTCJ8x7AeAu2UjCiI+KkpCfEyNiKl0JfiMFBiCzYSD4KfVLGgSFaCwVdGONaepoYGYM8oHoJX+CU14OISw/BRZz8rKA6hoEsF057Iugy/Q7zjQNET9Ui2osFuHu1d9rnWXcTHVObm+0h7QVWISqleGQ1OP2r9kl4Kbg80A8QvOoYRZkKa8ONARONPgfDpWcgGVG3FDnSST6GxqRCJFudVPQRz0jqamQMklv+CcRy0ssPK0QUyj4xONCirjNE/MUTcCsG0cyLujPgPsjrQbjQSM9d08TgWDUPpwNkm4cODq5c38zjOU5opvQAEfRcXk5zb9e0FvLaaRsgO8cLISpBL9k+8D0BmISA68EUmYkrLDoi7h/VUBuk5PU1MEp4bdKrbily5BSyf3h3k1xl2QUZKlD9EWXqYICC6PdcGpTyIWRoTLRC5IIMz+f3LgnTM4LCI/16R71MU7VZEUbYgv4BxnvJK19b63pMEnOqZvMG6QECR125Xjcd0fgsTe5HISpF1gmfFwDTEjpWF/G9rwYJTsLqEuK8wGGi0c/BK6v+Fcn6a9ioLilyppvsH65JyqEsvbSjGBnHrOwbCpExG6V8iALRRzW8EPpzkgsu+dxUCELkNWY3OvZVbeEyJgndqSvg/gkRdZ7bQT5RStriR2lmzhs0rkRKXAsszvB8y4Drgc8mcKxBYD9wYYzvdgEnRtj/gRi/E+BZ33sT7NblMyjsqfveseqSImcejzmmWuGaBJXo+zK8/vo8KlND9l8C7Gjy2f/VRCZArWiVEK2yHPdcTgeAGyrwm8/zTdCywLV9J1jDxKomn3dnfN2iGkQZs8dSi6L5pJquJRkzI4HjXAjsDZi3CBFlnrvLPvNXqTkKz5lqAlEGujF5/gZws4yfQvZJ3pOqIul5AGUR6jG3rt3CPKbm0zyk23Nnb+RNuUBdWCRInx1vUVfJuijviuAg2aWD8NPreG1BxxqgccinEK1OOIKKqTWiap4CWRW2iFJxdoDmXpbeIkYjmaGCUCLpcTtENrnHqrolIV8GAvQIpVMSCn2u7qZIRlF4FtA8+XkjeskvEWyS58wixHMkopFxKMDI6E1C+lGVKZHtZGMjzQ3Zfb6+3ku5QyVXkFyux6DNnx9tYQJGRuVjEnkYHgaBOXXfqVK12bxCn1pNF9HsPvSpS4uQ57i2cs5rmhkZ71HXFhpjyssoRB6E5Rw60MC4sKBCgzOLnEs3+drOJc9Fb4DSEWQUFqJVBhzHjJ+qVZ3LKpm9l/6g1XyQC1A+JpE8UfIg1y9KqhJla96MrVaxponRQd7NIoghjcHKzWU0NxAyNMrIKEQuuE4GDjDe7b5KSn0WruQdEdpuKOC+dNHcA7NT3VlkqIR4xsZu9JCPG2YGrSfYXk1zLwalURBZT0oWaELTsq4wQOteTT2akIgYyBO5vEVkZIQQYfRrrFRum5tHR1LhF+HCI477TQC+hAmb7Cbbwi9pMgGYnsF5flg3cQui015XI84EtjX57HJ1Z5GAUcEVr/DK+ShBdBw6MaGmwy0e5+yAz+armUUL3B3jO8swi2RL1Xyx+H+BX7V4jIswyfuFiMqlwBlqhtJxrppAOHCtnV8Oqykqw5+qCURRiRuqp0Sy8fMtDbRwjD6a52wcUHcWLdKncZpL0uZWj9Psvik8UrSKxmk5i0H0hOghQoQhryd5Oonq0qmxURl9IXPkyShcWAk8EON709V0kbnPZ2SMyyXAa00+O09NLBIwMorsOBbjGb67xeO8J0CJFKIVJiTQP0U0Tk7gGGc2ef9iNa9wxPN6WqemKDUXqAlEA4bt+P6smqLt9YXIyMgoXOlB4Y5ZTdZ6gL9v4Riz7GuzSZ+MCiKJfqo8PtnxTWBti8c4S80oUqSD6qRIKQPHJnCMribvX6jmFRE5EThOekFpOUlNIAL4stX771BTtK2+EBkZGUUUzide/iURXZjvbeH7nXbCty/gcyGSeH7IqJANpwIzWjzGhIDPutXEIgH6gNnI0FAWTi7ShESUno1WL5CRunwcpyYQDnzQ6pIPqCmEyyRRiChcahUITSLSowu4qsVjzAv47N1qYpEQfRgPBpGNXEiLi9S8IiGG0QJEWZAxUaTBSowhQjKgPMxTE4gI9KA0CSIEGRlFXAVCk4h0uaHF719Ec0/GqWpekSDrrLKhSrHl5T1qApEwfVYuPKmmKCWKeBBJyQCFWBYfLTiIOJyIHA30TG+CjIyiVQVitpqhkHw4QGk4Qc0jUsBLAD+spigdZ6sJREqcBpyhZigdytEmksILsZTXkxDVw3M0UJoEPdPHISOjaBWv8pRyNRaLoFXJSWoekSKzUSU6IUSNx62e8Ek1RWk4U00gEsYrDiOEqB5emgTp/8WVv5kiI6NIikttB1auxuIzU00gUsarRLdJTSGEsHzDyoVVaorCIyOjSIONaMFBiHbQ/5VCqVhkHlEiI6NIknW2T8mrsdgcpiYQGTEXuFLNUAo61AQiI85HeZw0IRHtjLfg8LCaojB0qQlEgngplGQTKAaZOxjJyCjSwPNqVG62YqI8miJLvi1FoxSouqTIEi+PkxYhisl0NYHIgHOsTqooqPyZoiYQKdkEFMGQPzOyPqGMjCLNCcRsTSAKyeFqApGTonGMJhOFRYUeRB54ixA/VlMI0ZYM2/noh9QU0gFEZTkfFYDKk1lZn1BGRpHVBEJCpThMUBOInHjOPncWqykKxxFqApEj78MsQggh2pPbkceTEFXnRFTDIQ8ydzCSkVFkKVSUBFYIAdCHFh+Kxiw1gciZ56xc0CKEEO3L+SgnaB5ooVFkhVfD4UI1RWZk7mAkI6PIkmsxIdQyLAghwCw+SMkoBu9UE4iC0IcWIYrAsWoCkROPWxlwh5oiM05QE4iMWYkWFrMic89RGRlF1gxjDAsSKPmiKnKiaEqGQqTyZYaaQBQMLULki1KriLz5oGSAEJWnzz5vnlRTVOd5LiOjyFOgKP9SfigsQhSN81GIVJ4oXFoUES1C5IcqzosiyYC71RRCVJrT0KJCZZCRUeTJc1ZxeEBNkTnHqwlEAfFCpJS/NXs61QSiwJyvyYcQbc2laCEyTSapCUQBWKl5QDWQkVEUgR5UaSprJqsJRIG51ioZw2oKIUTd5ONhNUUmHKkmEAXDW4jUfEGI6s8DZqsZyouMjKIoeJWmlKsxG6aqCUQJmA18Vs0ghPBxDvJqzIIpagJR4PmrwqeT5TU1gSgYw6gwTKmFtBBFok+Th0xQ4RdRFr5slYxNagohhGWl5ELqqBiUKDIKn04WhUuLItsGJgC71RTlQUZGUeTJg0Il0+NoNYEoGXORV6MQ4mC5IC8HIdqTx5ExXIh2oUPP+/IgI6MoMrMlTFIV1EKUDc+rUQghPPqQR1Ma7FUTiBIwYvWCH6sphGiL573yspYAGRmFJg9CiLIxAZPHVQghoFYQQgjRnrwPRTu0gqLHRJl4A6pAXfgbJEQZJg+HqBmEED5OlIIhhKhDqVaEaF++jPK6C9EuXKvx7kzmepGMjKIsvGYnD6vUFEIIn4IhT2chhJ/ZaAFCiHZlpfSCWOxQE4iSjvfZaoZQhrI+oYyMomycD1ypZhBCWLwwSXkvCSE85OEgRHvrBTI8REM5WEVZGUbpUsLIfBFBRkZRRr6NCZVU0tf47FETiIoxG3k6t8JuNYGoGPJoao1BNYEoMTI8RGNATSBKjvK1F2jeLyOjKCvrbP+VMInHejWBqCDno8TvcdmmJhAVRB5NQrQ3qkQrHUCIdidze4mMjKLsnIiMCnFQaKmoKkr8Ho+X1QSiws87eTQJ0b68ARkaNS8QVabXjvEuNUVDtmd9wjeqzUUF+DIwAixTUzijBM+iynhhko+pKZyRkVFUHXk0ReMFNYGoEG+wc4XpagohKsUBtJAYxqN5CFwhqsC3UUGYKOxSE4iK8zjKxxYF5WkV7cAElH/UlV+oCUTF6FUTCFEZFmAWDmVgDOe3WZ9QnoyiSnwbY6lXsvJwnlUTiDbAy8c2pKYIRfltRbvQYWVCp5pCiLagC3hAY74p8vAWZWM5cEWrB7n+ajjzFDh0Krx1FvzBcTBpIkycGP7d0VHzOvwC7NkLv34G1m+Gzy8pZHuNZH1CWX5FVZUJGRqDOVFGBSElWvg4A2OUFaJdUIiV5gii+mhBIZx1dl4gRBnYCBwb54s3LoLzzoK3zoSj3+ZmTIzL1u3w88dhy28LYXicUPkTCpERc4ENaoamzCCHVQ0hcqQb5WgMYjZK/C7aDy0+NGY3xuNTiLLSC3xJzeDE3cClagZRAtYAp0b90tIlcPG74agj8rnoPXvhkTWwcgC+emvmp9+EsYtkinIyiqqyEa3KBSEDo2g3HkdVp4OQgVG0G13IyNiMbWoCUWKGkIExCqvUBKIErCSigfHGRfDKBvj4R/MzMIIJx373ufCVL8BrW+CWmzI9/f15/GblZBRVZh1wCPCqmkIIgRYehBCG2OFWbcKv1QSihHSSUA7m66+GY4+GY46EWTOg483m/bfNht0vwWuvwaRJ5nXPXnhlD+zYZf4ucF62ZvxMXUcUnAXAe6N84elV8IfzivdDJk6Eqz9itlu/Bx/7XOqnXJvH71S4tKgy3cCXgfPUFOMYxoRGCtEu9JDTSl6JkD4g2oEVwCVqhlCuxBTTE6IstJSP/cZFcPpJcNZpxusoKbZuh9/thCeegg3P5RIqqee/qALOUQe33GQMeGVhdBS+szxVY2Mu41tCRVSRbuAfUKLnZqwCzlcziDagE3gamK6mCFXelD5FVBktNERDxeFEmegAdsX54u1L4fKL0y0AUY9XEGL+NYVpP9kDRJFxLtJ2+1L4iw+U80c+OQin9VRnfGtSIapElxVEjyEDYxA71QSiDViBCZuarqYI5YdqAlFhBpGBMSoyMIoyEdnAePtSGBsyBoksDYxgcsP9xQfM+bc8kXl+No11USb6aAMDI8CpJxqZkLA8uDuv36OVC1EVBlBYtCufxYSRC1FF5LEkmSAEJJyfbWYHvPlNJkcbwJTJsG+/yde2YxeMvAiTJsK//Rts2go7RwobGqn5gagSkYo33bgIFv5lsiHRSfHwGrj7vszlxmKMIUeIouHsoXzHLfDn76/OD394DZzzvkQOdQam8KWUCCEiMgkVdomKwqBEVVkIfD0po8KxR5u/PaPCyIsw+/dh6F/N/7tfghdfMn+X3KAgmSCqRksGxhsXwdFvgz/ubr0i5ego7NwN27abcKgC52XzUN5mURYGiOBgsPoeOPu0tjIwFNoIIUQIg5goxdDn9aJPVO/Hb90OR5/e8mFys/XJyCjKzlgrX75xERx7FJx+svl/9uHGcDBzem2ffztQMyiM7IbntsFLL5tJw4svwejrcMNflarNNO5FFekDbmhFFpz8Djj3zNY9HPa/Co8+Cf+ywRgmS1BlUjJBSDcg2/xsW7fDr5+Bp35dOBmxFLhWXUgUnEhRC1ueaH3BIGu+/8NM8jbq+S+KiPNC4SsbwvX2u+41Vd/BVIq/6D+WQx6MjsKko2N/PVcvZQkWUWYOxOnDd9wCl1yU/CRidBSeWGsmDJu2FNpTQeNeVI0+YhoYs/Js2Lod7vunwnoxSSaIKhHZwHjnMnj/e7PPzebXH1Y9AisHCiEfLgRWqhuJqozzMhoYPfa/ClOOSe3w8loWRWUEh5zqP7kD3n1uvPFTFs9mgAnxRmmuur0mFqKsDBGxuEvW+Rr2vwo/Ww3/9PNCGRXWYUIjhagKsXIwPn5fzYO5zQ0KkgmiSmwEjnXduYj52bZuh3t/Ctcs0txAiCYM4BgmvX41HHdM+X9wSl6NyscoSq3Xj4X4Ol6/GG7+VvPPX9uS3+Ji5AdzNENj7rnWpUiISisXUIxksPtfhR+thMefChZ2GaAwKFElpgEvRflC0VYu9+yFe38CV3wst0vQJENUhQXAMtedwzwgiiAbvvGdXEKpNTcQRaYbeMxlx7JXm60nhVyNGuuiiLwIvClspzAPZZechrfcBFd/pByNEjF0Ovex/Qb1Y1EyVuBoYLy5z6xwFKHa1ORDzHV89QZ4epW5tpy4V11IVEwRcWbf5uKFRhw61ciGsSETspmTTBWi7HQSwcD49KpiGxg92bDoEybf1I3ZeTX+WF1JFBwnA+ONi8INjHv2wpK/MR5C3nZXgbXks08z8iAhxtSVRAE5BQcD49IlyaRA2Lc/nx+5dTv89CG4/0HjpfzTh4wRMYiJE41ndll0e61giDLRh2PetbKsTNz/IFz0IY15IWLQDzgFD113lTHwl4Uf/ChTz0bJBFEFnCfMLkni21hfUKVZUWQWAl93Mh5sNgv8zXjiKei+qPFn118NX/lCsRtiQuuZFK8Evq0uJQqGU0Vp1+d42DjJw9v51u/Bxz7X+LM7l8FlFwd//zfr4e1u8ZwnYlIi5SOj1JdFSXAOjyhCeHSBjQoa86IKOOdrWfwZ+MKnyvcDIygRraCk76IK9OG4AFn2/Gx79sINX0k1l6t0BFFknBYTXNKihBkfip5OweU3aKyLKo7xKPP8MF0665yMP30I3nNF8D4uOeO/tgyu63Nqy9yilhUuLcrCoy47ldHACOaah9emfpoH1I1ERai0gRHgD+eZEOql6eZjW6auJCqAk4Fx9T3lLwBx6FTjYZWSXBhWVxIFptdlpxsXhRsYw8ISwRRmKzqvbYn91cXqTqKALHedM0fRpZ9edfD7119tcjpmXfTlCYe5/k//OXyfT13pdLoJGCetXJCRUZSBPhxW3BZ/ppwGRo/D32KMCtdfndoplHtNVEUeOFFWA6Ofj3/UGEdS4lvqTqLkDLnsdHOfm+Hh1u+VIz9bSnLhr9WdRIH5kstOn3bQoctSTdbld2x5Il09SogMuSJsh9uXRj+ot2j/2haTRmHLE2axLomcjlHZsSt8H9dib42Mpw14NK+bKSOjKANOXgpVMCiAEXwpFYBQ7hXRNvLAxTP4pw+NNyhMmA0bNhfvB599WqRkz66MIc8lUW7mYwq+hOKy6j/p6IPzJF1+JXzzu8X88WefBmtWJnrIL6tLiYKywGWn+25zNyDeclPw52eeUo6GOeqIyAsOn1R3EgWkx2Wn9783/gkmTjR5WvMwLnq8zUFjcXU2+sN5TkXhJmCK6WSOjIyi6AwmZVB4/nemitynv2i2CbNNLsQictnFJidDgjypriQqgJPX0i03Gc/gIAYebpwXZd45JodL0TjumJZCoxrxOXUnUXJuc9nJ5Vl66/eaf3bNInh4TTEb4NQTnb0Zwrhb3UkUGKel9wsvcD/gX37QFIVrxI2LwosvpMHW7bX5ibd9+ovh8ufs08KNpj7uVHcSBeT/Cdvh+qvLWbTNz7X/xU02ubLoE067/c88fquSvooi41Ts5ea+cC+FTVtg7lmNPyty3rag647Ih4Db1aVEiXEu9jLmYIoMS5iedTJoV0ZHjceVnv+izenFIXzyxkVuSvinvxheTGVsqLiN8eQgnNbT0iFUVVoUlQU4GBnXrDRG96g88RT8/HH4rfXrv/RPw1MrpMGGzWaRsxm33ARXf6Q1vcZyN3CpupUoGKEFX55eZbz3ys7Da+Cc98Uf5/UEVavOU+fXJEMUmSEcQqFcFP+wAeg6EcmD/a/ClGM01oUUEJedhteGezG6jKk7l+XjyeA8oFurKrkOOFFdSlRdHrgaBl0qNRbZyAjGWNJ9UayvbgLmqkuJgjICTA/a4fqrTaqhMnP9Yrg5JEvylieCQz337IXDjtOcQJQOp4WEvBf/9+yFR9aYolD1i5I3LoI/OS/aQsfDa2DvXtjwHMyaAe84Ib4R1WFOsBS4Nsv2Uri0KLLACTUwuuYpmzUj+PPPLyluQ0w+BF7Z0NIhvqTuJCogD0K545ZwA6M3psJwSc6cJy2GTr9XXUqUmH6XnaKkHLn0T4M/d8h7lDunnxy7GMxp6lKioHQTYmAE+OCflf+H3uxQhu3ZjcGfHzrV6EFJyVAhMiLUD++Wm7I3MI6OmvRJ3/yuMeIddpxJs9Qo6uHzS0w0wYTZbtXrwXhMv/tc47l42cWteWkuDbdjXJP1TZWRURSV0MftjYtMnjIXLn5PuScQh041FbHSEt5CFBynfExRqsuHFVc676xiN8jEibEXH5aigi+i3Dgpy6ef7H7Ao44Irlr56avz+7GuExZv0nJ9tGt9AOMpJkQRcSpGdGqb+OXvfikxPegadS1RII4N2yErnXx0FO661xgLJx0Nbz/P5GWOwqSjTWHJLPno5U67dWd5TTIyiiLSg4Mrv0u1SI/JhwQnRX73fyh+o4T9hiaoipwoO85VJaNw2cXNk77fuawceV8OnRrLc+ladSlRYpw8cOJUY/+LD5hwxKVLarLh9qUmTDqPEC3/RMcrAvG1ZaY4RBARw0Z71KVEgTkvbIegxYEy4aLfT3+T27F+cofGvigNToavLHTyb37XPG8vv7L1Y73niuCCcmnMBxz4cpY3VjkZRBEJzcXoUuylEUv+5uDQ6KVL4OMfLU/juCSo1xgXFeKASz+Omy/tiafgp/9cC4/+2EfcPaSTZHQU+v9ufF64GxfB5ReHX88PfgRXfMzpNJ/NWskQImFCczEWOceyK0GJ4T0jwrvPbf55WBEJ6QiiBDgVe3tlQ3Eqzvq9juMsTITlVYui5zjkaBsGZqubiZzpJ8SzNu1n+l33JmNYTNJekYbekPUzX8qFKBpOyV/3bXbLq9ZMCdi5G/5lvfn//LPz+aEDD8Mvf2WKUIy+DtMOhfe/F449Ovz6HavLyqAg2mKSsfqefKpBJvowDlD1XRZCHAvBqIKsqLx+sH51PgsFWckDV4NDo0VV6QmiRAwQ4smY94LChs3w3LbGhSDAeESfeqJZLHQ1OjZzJIhqTL3/QbjoQ6G7zUbpU0S+hDoSpKnjOz4nWyLLwlQOusMMMkqRIiOjKBqhXoz33QYXXlDuHxnkeeSiNA08DO+6LPQ0VwLfVpcSVZYHVagqeev34GMhmVOfXhUcLvL876DzpHC7BEqTIiosD6rgxeg4UQiVCa7H0VxAFJRQr+XH74uWe7UVRkfhqV/Dk4Phz+tGRDWUeA4Rr70WXFG6xfF/N3Cpupoo8jgPq6oeF5eK7on+0KH0z+EQ7ZiZbUCTDVEkenCoKF12A+PoKDyzqbkM+vwSY0QMwtH7cpm6lCgxc13kwV9+sPw/dL1DUaeVPwv+3KWqtjUmdKpriRLS4dJ3/6wCWcZcC728sid8H8c8zsrNJopGl8tObz8+/QvZsNl4O006GrovimdgBBPGGCVH28SJ5rneinHFIV/lJepqIkdOcdkpDQPjhNnZGhi9c6bNseGRjv9HVr9XRkZRJEILPNxZEbPZiy8FGgF45MnwYzy9yulU3epWoqQ4hfCVoUBLGG9zMPv91iGgacsTTqdbrq4lSsj/G7bDdVdVQx5MnGg8MsP4fYeFhas/4nTK/0/dSxSMq8J2uP7qdHMxbt1ujIvzzkkunPJjnzPHzIrLL9Y8QRSaPw7b4cZFyZ80yzF40CQ/ZUPjxe8O3SWzJHFvVP8WBeIDYTtcdnH5f+TEiTAhJDhp9PXw4zhOpr4MnK+uJUpI6Ap71IrSReUMh7VcF0Ok42rveepaooRcE7bDu/9D/he5YbPxTN7yWxh5EXaOmNClm/ug6w+Ci7X4WfiXwYaNpUvcvTvuXBaa1L7TbsrNJkoz3v/jH6d3csd8hrH4/BIjF7JI8+KYB/KzKGRa5EOoPnr025I94dbt8RcNli6Bt86EY46CN0+DF1827y//h0gFWZkwO73Q6c63Ou3WQQZ5GZWHRRSFXuBLQTtUJdeSiwLzs7vcQqI3bYG5Z2mci8rRDTwWtlMW+U2CGB2FDc/Bzx42Y9FTMq6/Gk4/CS5+j7unRVjy6de2uE0Y9uyFw44L15WAa9XNREnoxORjDCTrKrP7X4WfPwa7X4JHf+E+yXDNI9eo4jzA4s/AFz4VUdlXbjZRLnLL05ZFIQhPT8jC0PjTh+A9V2ieIApJaJ7lNStN8aSkcMhZeNA4vfrD4cXkfrMe3h5hCT/N+hIOz/tMikBKqIiiEFpdanitc96x1Bh4GB56DG74q4OV/g9d4pQLIVQIRJ1AOCSuXQz0qYuJErESeG/QDlkvOux/FYaeh1+sgxd2wjWOIRy33OQcsti0AIxLgQc/X/zawTJKz39RYvoJ8WzKasK+dTus+N8HG/6iEkUuePJn90vxi0AEFZuTTBAFI7dFxqgGiFbJQm6Njpp8khr7ooBkupjgOBb+nTiGwCgyJC1HCQcj4yeBb6R9cyVURBHoAgaDdrjuKvjqDdle1KYtZkKxb7+pKOeysnnjIvj01c4hCgw8DP/6Oxj6VzOJmHwIfOrKaNe5YbPJGRPAMDBb3UxUSfHIatHh/gfhn37e+sQjipfV1u3w+usmpOrkd7jLE//3jz49dLdMVjKFSIDQRcif3OEeihyHDZvh1r9P1gCR5UKJ4+RKMkEUgT4gUOO/uS+6rhxGVh6MecxviuLZJERUXd81iseFKN6GrXhQuhoao1acT/D8mUQzqfCLKAKhITrdJ2dzIZu2GC+gCbNNGPK7LjNhza6Kx+eXGEV+0xa3/c8/G/78/UZZWvSJeErTcceY1dAAOlH1SFEenKofp21gvPV7Rg5c9KFkDAuHHWeMfy4cdYTxij795HjKleOq70fU1URJCF0QP+u09E7+tWVmIS9pD6fPL8kuAb1jMZkvq6uJAnB+2A5/cFyyJ3x4TT4GRjCRSGnLAYexL31AVJ5Vj7jtd+ey1kK0Xb2TXa8nKg5Rledm0d4yMooiEGpau+SidC/gBz+qGRYdwgxDmXuW8VLMCof2+Zy6mSgJoVUlb7kpvZM//zsjCz6Wwog5+nRz/CxYfU/oLteoq4kS4LRAllYuxgmzWw+NDiJLQ+OfhHtwqCiUKAKhE+C3zkr2hOe8L9737lxmwjlf22JCH/3b7UujyYG77k2vQTveHLrLhep2ImOcHAqS8mIEU4zNhSSKzK5Z6Tbuc2JWFieRkVEUXtBcd1WyQsbP/ldNTkOHXEWReddl2U0eHNytNXkQZSF00SGtKrI/+BF0npSysDvJhF4WQCY4K3lC5Eioun/HLcmfdHTUKcQwET6/xHhLpk2SyfOFSJFQz+UT/zC5k7lGGPjZ8oQxJF52sYkcaDRH+YsPGOOjK5dfmV6DHjcndJdj1e1ExoQuDYZE6cV61oZxc1/5n7fT3xS6y5QsrkNGRpE3XXkZFAYehinHhBZNKcXkAWBpuPBcoO4mSkCo4evotyV/0q8tS2exoRHzzjFVoNPGQUG7WN1NFJxLwnY4MoUKs1GSwyfBdX0mRUMBUGoVUXiSdDy475/c9719qTEuuhaimDjR7H/dVW77f/+H6bTX8XPVZ4RwIclUDDcuKuzPfHMWJ5GRUeRNaD7GWTOSP+kPfmQ8DbOaPGTh0XjGH4XucpK6myg4mYdPeIr9dX3Z/tDDjkv/HGeeIoOCqL5MOOntyZ7wm9/N54d+7HPpGRk8HEI4P6ouJ3KkO2yHpL2bXFOj3L7UeCfGwbWwy/yUkph0vtVptw51P5Eh/5b1CbM2+p38jnwadvdLobu8mMV1yMgo8uY9YTucfnKyJ9y0JTuPJY/PLzGGzTRxcM2er+4mCk6oIXxpwjlMtm5PT7EPI+1wzAsvCN3lEnU5UWCc/G+SzMe4dTtcE2MicuMiY4RYfQ+sX13btjwRTWbNv8ZUtE+LPw414fDn6nYiR+aF7TAzJ1NYXAOjx5Yn3GVQ0jguzM5Q9xOVFi7HhO8zkqD57c3hYcuMjib/O98woRjtLSOjyJuzgz50DTGIwm13x/uetwJy46J4qyFXfCz9YjAh7TVd3U0UnNCQ/mOOTPaE3/hOvO/97C5jRBhea/IuvbLBbC7Jnv2kaWhMqxiGEBkRGumQtGdClNBJ7/yvbIBFnzBGiLNPg+OOqW1HHQEf/6i7gQFMRfs0Jh6uIkndTuRI6FNr8iHJncx1nN2ZQNqjo45wk1eP/zK3tp+p7ieqzDtOCN9ny2+TO9+L4R6FqdScODBWjPaWkVHkTeBQcFkFiMLzv4tWPfrGRbDxEZNTZdEnaq/e32NDxtDgyrsuS3fy4BBaPkldThSYk8N2+KOu5E62/1X46q3RvjO81oz78882RoTD32KUhEOnmu3UE83nUSpg55yLTdmaRGkNDscelewJo1SV3/iI0QVcjPlHHWHkgiuLUqo6edQR6lSi0IT6KR6SoJHRdYLvEBXgxHyH2IHXRtUJRFvwatgOUfXzMP5wXvg+SVZ8vuhD+TSsg3FzXxbXISOjKDQnJFzv7O/ucN/38fvMBOLYkATwxx1jJg+LP+N23K/cml57OUy4TlavEgUmdMTPnJ7cye79ifu+t9xkxvnhb3Hb/+qPwH23ue37sc+lEyIFTvmrLlC3EwUldEnhTdOSO1mUBcBXNoTrBo1wNTR+9db0ZIIDWngQeRFqsp/+puzHfFJRAQU38itcWmTJcFEv7OE12ciWpPPLeuwcCd1lRxbtKCOjyJNJhITm/P5bkj2h6wrFKxui54L8wqfcryGtsGmHKpvnq9uJMpNkaMH6zW773XebMRpG5cIL3D0ao4ZpuuKQv0oFoURRCTXjueRYcp7xvOC23+p7WjM6uIZOK2xSiPLoE0nx0su5nXqXeoQoGklH/7mkPjjnfa2fZ5LDIuTpKWnfDh6gv87i3snIKPLk5LAdkjQybtriqNjfF38C4eql8OOfpNOgh4QHQ5+hbieEwWXR4fqrWwuVcjVORgnTjIJDyonJ6gmioITWR+/8/eRO9uxGt/3OPq218xx1BNxxS/h+l1+ZW7tr4UEIHzl6FSfCqEKwRUlJOn2Aqz7fSr707//QbT+Hgq1cv9hci7ddvzgRT8tnsrh3MjKKPDk/bIdjEsy35KIk3Lio9WrWLobGm7+VzkP/1ddCd5mnbicKSmhoZBqFoML4yw+2foxXNuQ3EXAILTtUXU8UlNAiJEkWN3LJAZ1UoZk/f3+h232Kup7Iib1Zn9Al2uDXz2R3PUmmgIjIPnU/kTG7w3YY/tdkT3joVPfneBxD45ODMP8at32PC4nE+P4Pjb2g3n5wzvua53J3XBBZn8XNlZFR5EmoCTHJKnI7HAIBPp1QfoR9mwvb5i+r24mCEhrsPyuHjEF/mIBZ3lWpcQ3XTJgOdT0hYI+DeePkdyR3vqQrYyeIvJtFXuzP+oTnnRW+zz/9PJlzuRgATkghI6pjxdwd6n4iYx4L28E1rdHW7bDkb2oef19b1ny8uRRg8pgwG+66180J4Ps/hNN63I4bFra9Z2+wsbJZLnfHiIzBLG6ujIwiTzLN+/Nv/xa+T1L5WSYfEj6B2DaUS5sraEKUlqSrzWfJpxxCH/fszeXSZqlnCZF9UYYkDZYJM1W9QeREqDedo8HMGZeFxKQKMX3jO+H7/MFxKSj+rzvtNqzuJzLmwbAd/sUxEujo08enQLquz7z3m/WNn/U397lf5OVXmhyL1y82HoQ/fch4LG7YbI5/173GGOnqwQhw2cXBn3/hr8KP0SiX+xNrnU6/LoubKyOjyJNJWZ5s5MXgz5P2Kjj2qOwb1KFsvRBF5cgq/zgXr+wwGRWH3ZIJQjjxxjdme74CL5rsVW8QORE6RXaonBoZF/3fxUAYxMNrnAoyJJoCwuOXv1LHEoXk/rAdrusLP8hd9zb/7O3nNX7/UzFyHt/8LeNB+J4rjMfivHPM8aPmTw7zYnx4zcFh0o3Y18Dv2yHX/FhWN1dGRpEnmdZ163hz9opL1qRhpBCiKMycXu3f97bO5I+phQdRZZL0/nXxZEwqbBJg4hsL26z71bNETmwL28HFUOfx/R+asMnv/zC4WIJL+ORXb4VPfzHejxoddatYu3RJOo2qxUZRUJw86sKe82Eh1c3yF65fnc+PDvNidK1uPaUusYmjt/W9Wf1OGRlFngSu419/dbInC6tUHUVxSYI0jJovKeOiKC+h5oJNW5M9oYtCv//V7Bqg8625yJlX1PVEWfm938v2fEnqCT/95+DPC5yzUYi0cArZdVlcWPI3Jnzxuj7zes77TEhjo9xqRx3hNuf46q3mGL+JUDZhdNSEWrrwJ+eG73Pr98ZXmw3KPedxTbgsGVPXE0Vl7dPBn4d5733sc41lxnHHhHsVJs3Tq4I//+Z33Y9Vn0/28V86fe3nWf1WGRlFYUna6BdmZATYtCW584UZRLr+MPk2e2Fn6C4KmhBFZWfWJzzGIUD70SeTOZfLpGRiCr7dDnJUXkuiqGQ+8XXJ0zTwcOvnGR0NnxilEU7tWMH+WXU9UWTCFheeeKr5+Gpm8Lv6w+7nf/t5xsD38Jpgg+dPH3I3MIJbtdmPfW78e9f1mdxz3/9hS036Q/UqkROrQnd4JPjz664KP0mzdAeXXQxrVmbzQ+9cFpwDdut2pwWBf6f+WI5h2/8rqxsrI6MoLEl7Mrokd/7BPcmd7/NLsm8zh9BIVY8TRWVX1ic898zwfd51WTLn+tvvF7bdN6jriYISmgAk6TDA//SebGTCVxwWUd91dvIN6lg0Y5e6nsiR0MWFdb8J/vznjwd/3sggd9wx0b2Hz3kfHHZczavw0180HpSf/qL5/z1XuB8rzMMprNrs/GsaLyI88ZTT6Vep24mcuMllPh20QHbhu9zm5M1SJpx6IowNpRs9cOey8DDpo093P97qOnvFqHtZ1+eyurEyMoo8CfRcyjp82UWQueLi6eBSCCIqDoliH1W3E+1C2Fh2TbB+V4sZTFySOKeh3DjKMi08iKLydNgOI7vdDuSFGF6/2BgBmk02wjyJPJb8Tfwf9f0fui1CuiyMRuW5bU67Pa6uJ3Ik1KvuycHgz38bEnTdzFi36BOtXfhXbzVjO+r85cZF4eP9MIeq0408vhyrzf5M3U7khJMf4VO/bv7Zu891O9E57zMVoZux6BPwyobk9XEXA+OE2e7Hu/5qOPu08e/96AGnr2a6mCAjo8iTx5I60A9+ZLawFbthh4ftkv7WDI37X4Uf/yR4nztuya3N16rbiYISOv119Q7+wY/MA3vS0TXvgmbhyj+5I/x4l18ZP0Ry63a3JM4uieejMvyC025aeBBFJTTDkIvR7JvfrYUY3vwtI0fOeZ/JZdaI25eGH/PzS4xsiVp45snBYG8kj1tucjteVF1lw3PqVAVjLrAA6AfWYLz4graBNmiTL4XtUB8yHIefPtT4/S1PZP+Dw57/9z8Yf3w7hl+u01DMjS6gG5hvZYF/6wUW2r97rLyoIptC9fqQSEPXcTvvnODn5qFTjbFxbMgUhnF9Fjdj/epwA2PUglIL/7LxPMWBb2d5UydobIsc6SbE0PjalvA8ZQMPwyNPjjdALP4MfOFTjff/4tfghr8Kv7jH74PTT44xqBxWI/ZtTt6Tcf+rMOUYjXlRasZaHTtbtzcPOWg2pl1XEG/ug09d6f5joiR8HxtyNyi45m78zXqTO0oyoTDGhAuAI4ATgHl2cjHJYUz80CqHK9uszXrDDA633ARXfyT+M/m+2+DCC+KPWzAFpD56ebhn9E8fcg+ffGVD+PE+/cXxHlMubbHkb0IXa8aQA0KaxoR3ARcB721xQj634m011soYcR1rzZ67GzYbY0QW/OSOYE+sIJ2mnjtugT9/f+TvtkN/ymu8TwHOBI4HjrPP/WMS0rtWAedXpK0WAKElWNasNKHNzbjrXmdjG1ueMAWfoujzT6yFwaeNMT/IW3npEjj5HQd7G8Z8Jo/jxkUHe1w/OQin9biZKLK8qZpciLwFcGDQw8ZH4Nij4w/QRgYJR2McYIyVV34IDn+L2/4uBswgA+i4p74tQnPkbDejgqNSpTFv6LSvhwDT7N9TgBn27yOBDvv3VGCW7zsAh/r+nmxfZ/jemwXss8fcYf/f4fveHvv6GjVPsq3AiP2/XVeVWzYyfvO7wSv3jRYuBh6Olmft9qXwx93BCsoTT0H3RfEmBo342jKT4N3j+qvNambQNTgqL5IJyTIH+M/AUcAldXKjVa4k45XonAldiLzuKvjqDa1N0BsZGqJMVuonF8ccCXOOhIlvhMMOg1+uM5WkHdKZNJ1ERJFzQZMnhwWVu4FLNYwToQe4GDjX6rtJMsPqC1VlKEx2/uwuOP/s5gYBl4WCpUvg4x9tfozP3eg+buPQ6iJJPfWG1zB9yJuWAH0arpHnEEdiDIgzMAuHncBJwPQMr+NJ4LSKtGmo/h/2vIeDF9+CWH2PmyEwLaJca5C+4qjrrwNO1NBtnUl2sHvbHPuA9/72fzaJcE8Cka5Qabr97C7Gxoaab8Nrg7+/+DONv7f4M6EhKeO2O24x52p2HRsfcT/WxkeCf1Oj61v8mfDv3dwXeu6NFe9LHVap7wdWYAzYI1Huc4G2A5iwqAVtJg8Gw9rm8fuCx0HY95cuife9INlw322MPb2KsfWrzd9RjxEmD4KOed9t8dui4pPULOiyMmeFnRRnIRvaiY5Wx89P7gj/frMxlJf8f2VD8G9avzpemzy9yun8CzWsYzMH4307KDnQMr1hbXD91cHj5M5lbm25+p7g4zx+Xzr38Oa+8Gf/9Ve7H6/RfMfxu6do6DY1JPZYA+zKDJ/x7SoLlrv83vWrw8dN0uMwjS3K2A6SVa9scP5+T9Y3tAoeDN3AR4ALSc4FuVUL/PMYryV/hb6XgFFg2H62l5oX34MYj6Z2ZCNwbLMPw8ITXbwNGnkubdoCc8+KfrGLPwPnnlELuXx5Dyy7zS38OmgVws/zv4POkxp/FuThcP3i0BXXpcC1FVVGv1ThMTIMzG4TedAHBK5T3r4U/uIDAQ+12fHGYFyZ0CqNwjWj/qZGMs4xTKqqMiEtg9dlVlG7JMfraDfP09BJ1PDa5tEGLuO6mXdElDDFpAiTb64yrpE3Y703dBOOIcPqkxUwQnwY+BDJeyo2GgebMbmLrwN+0Qbydlecfh51rEB4GCaYEOpb/z6ZopQuHoyOXoj/Tr0X48Nr3PJBo2iGbkzY8R8B78hgLEsnaOF57zKPjvPsztKrcUKMGd31V8NXvnDw+xHCrTPvJ28seWecZAXDDvvg3QO807EhxxK+GRPqFI/OBuebEGJIeMQaS9qpst9TBBgZX94T/OX1m8NPcPd9B4ciHnu0yc/mGs7oEcWY2IiNj4Tv83cBhSg+vwT+yxUHT6hGR51COu6taB/6MsbrbwYm78lkTKjiO+3nx9vXw0v6MO7EeDS2Q5jkCkKMjEkULnh4zcHKxLFHm7DlKz6W3Y+9/upwA+P1ix2UoycODht7/JdOl3AvoggGBFc+2Yb34Q4gMBHIL9c1H0dHOijzN38L3v0fDj7GUUfA06uc8pomRpiB0bWq9euvH/zedX1OX31OQz+QHuC/A6cmfNxNwHqM08EgsB34Le3rbT4C7CYk9HTF/w52RHhlg1tV5tN6wg2Nxx1jJvlf+YLJd7zyZ85jahxPrwqvJH3XvdEMjLfcdHB+SkcD49I261deAZWTg+aeGTOGcU7aZ/v9qxinJA//EvI0ammXpoTpyyVkFRD6xL3/wWDd+agjjNHQcQyMGy9RczVGIWq+Zz+LP33we1u3OxsYF+dxM6u8euHlS5iBiUE/CpiJMUzOw+RIOzyBdvAbK1+0r/ua7DvFvr455B6sw+RYaAfvxtBkr0ErFj/4kZtRIOgYroVgWp4pOeRdc8njdueygytVOeaUU+61xnJilm98BuVkHKdv2tfJ9juvWdlypB3fSbf1HcAH2+SejLUynl1zqTU7xv0PwkUfyuaHhhW2cpVvjTy+HVdKJRNqdGMKMlxJsnkU640IGzALo9sxi6OPobD1MKPO/UE7NFvh93D04GsqE/bshS/8Vbq52VzkQQTPpIMMGUEREv5TAOeoy41jLmaxISm5sA74Ncap4H9T/TQ2qc4PXMbN93/oVtEd4nkzjY7C8Avw7EZY9y+w/fmDvR2XLoGL3+1mvIhyvc1kVwRPrhOpdg5wL9rxmhSOPVY37x+yz/id9j3/c367/X+/nvetzwHArThanLEEJmrw8ovNwkJSRCn85iqXIuR0zEXX1wTDGBImYyo+XozxWDiUWnhiXGPkWIN2HmtynEYD6nnaI0Sy0wrmpoQVf3GZTAcliIbohR+i4lLsxbUgTSODgoO79G5qRjNRHLkzy8oebyHknRijZVebKYLjhiMhK5lhEwEXmRAUluhYlbklwn5DlHCP+tArR1nS7jLBC3+ej8PKucPz/nlrOFiHKd60XgaE7CYdQRMOV++BsBDGKMWcohLmPRE1/Kve8OIYUtVuhYWCDBNfpLUK0FhZcLeVBY9KHqQz9l1Cj6MUWHA5Xlrc+j342OeifWf96oONIY7jveqV5Pto7Om3GxOKv8fOP0eAZ+xnu4BnfX/vxKQ3k3EwO1bgmJImLGwa3BcZm/GTO+C8s9wKsDai1TQLzYpTRVh0zC0tkoyM8fE8oPzeTzPt61QrlI6wf0OtOu1MxwlNO+VhC1QiwiotuhoIXYRRGl6NLtWwXA0jLRgUlHtNlIWWPZdcjQFhE/u0vBofv6+W17VVedBokuHoAdmOFSW7gKuAj8fUf3YDazGG8Eft38MasqkzEKY3hUUKuI5lF0+mKB6FLuzbDJMPSU4eNNKZ5Nns9Nz5HPEXHFb55MLKAs5XTqK2mEmJ9EEng0MjQ1srY8hFP0iaqDkYG80HIFJI5mcx6YaEKJVdwHUu4NGqodGvZ5x1mptcSGJRMuj3RZBnuT3XZWTMn0nACcCZ1Cr/vEb7hEaCyT8TmPMqzEDoMthcvAnBJIq/7e7kjI0uxs0oyk99kntHI2s7ecKJNlAwgoo9RBlTLuMzSQ+mMK/qOJOh+t/g+P12kQmdwP9FtHCpMUxhhXut0UAhzfkSuvCQlJ4QxbiwZy/86IF44VjeBGLxp8NDvqLKg3qvTkcDa9W9mhrRDXyKkJyfjR4/GKPig1ZG5LXQ0IlxZJhJLSf18fb9eQTnqC+LI0NotBO4LebHKQbhUogpkcl4zDvRSOYVuRCEEI44pUoAd8/jOEb8MG5cBDutZjizw/ydRGEoTz9oZmCM4JmdqzOBBIwoAqHVgcO8FPbsdUvu7JIX0eP538Gqh+MXgnD1YIziPdkoVNqhqrTGuigbQ4Tkv0pKJriOUzAeAj96wC3nY8NZXYhhNKLy0NAg8uSgSWKv5z8LrIIVlkdtN3A7xivxQaoV0tiFiag43hohvk55jaWhCw9hldqjGBlcvI0byYb1m8Mn+FHys0U1PjQyijgeo11CpeMsOqwDbsMYutclPD69aCh/0Tovf/xMaoXr0sgTW5Z7PoCDh6mLfh/XC9nFUzIOGzbDvJhZUBuliHDVe4AHqDm2iGzlz5P27x0Yp6JXMOHYe+z/O+1nYBY5wYRu7/O9H3Vhw0vRdCTGq9mrEfGNArfVRhyL87gaGuPmaMyaIANjxAirXPV8GR5EaSYQYV4KrsqDiydRownEU782Xo7PbGpuFLzuKjjrVHjHCeHV4yB6eHZ9Gzh6MSpUOlumYZJBT7CKwA5MTiYvV9t25FUahtMqZphMiKJQhCWPb8QTTxmj3obnmhsGb+6DS//UzaDguGAwzlhRn6vF0aBQ1VDpTqCf5uF1uzHGxLvtWHw85evxe+CNRdC5GhWUg1pRuX2+SQKYvNGuxz6OchpSncImk5QJreZmGx01sgFg5EXoeLObXgDxvK4a/X4tOox7pnzOYdI6Bvyj7W9JeimGLqbnQJmeA07hk66Vm+MuFMYpDJOGwaOshSAE4BC9lyGvAYeUfdyDu9dxK4b9LGiWg9HTKSJUp76QnFN3SMiI0kwgXMKdXauxRvFoDJpAAGyzSv2Rs6MZKVo1MEYwKBxCe1QqLxJRJhTDjC8Y4VWka/dcb2NJjOMonkBRvZeC5AK4y4MI3geBMiGC8lTFZ3/9qrc3rlbacZWXYX+A1gvLJMndwKUlvL9OYZN3LoPLLk5OJkC8BYhWiFt4qtF1Ov7Wqno1uXgtbgK+ZcdpmosO3Zi0C0WiTCkz+nH0PnUZrxFCipsaNN7/3vBUB41oNadrM2NKhOOuAs6Xmp4rXRgD/yUFuJYiO6JEkpuNov2akVSexiQJi8aIoLs8CZyW9++RkTGdSbHfOPAs8Ctgq1VifgO8rKY6iEnAq6GzyJBK01EG4eLPwKJrs508eEQ1MDYKs9y0BeaeJWWiwHQAP0zAwDBsJ9dbfLJlB6a41AjGo2lf3etkn4Hj8ZK2n5PnUlgIcsSVv8wrSz7/O+g8Kfr3GuWNc5w4VVUm9GM8j4pYjMWbUJxFOmGPUSjz/R8BpoftlHQhFUjWgykNA0Sj64uw6FDF/KzNnh8PAz+xn+fxm08B3mev7Z05zMPGgM2YvO9l0w2cvJpcU6C0amj08IpBdL61+Xxi63a475+iV46uJ6gQZgSZNgPlGC4SPcBH7ev0HM5fdJ0gkhd4WLHY+nEZJ2IgDcJyQUfUWQph35ORMXmiuEEPUzNCrgW+S3t7nIW2nYvyELVIQ1q5VpIyKDRbtXQ0VObuLi3+/SF5FY75RRKmrKGxTp5LLh7OP30I3hMxtX+jfEdFMSg0Wu2M4A15Kqaoich3UnExcC7Zh02VuaKoUwEYF5kQx1vw+qthyaL0FiZv/V48I0Sz/E2Ok5KqFXypT1HwA/Iv0OLyrPNXf+4EJgJvsq+HYBYt6xmhls9tBHjG99l2O68A2EY1IiOcxn8UQ0PcMZcXzdJBRAiTVvqk4tNl524XYAo4pT1vKINOMEAEhw3XqtMeW7fDvT9NvjCM04AMCI+OMb4LNe+XkTE9AfF5jJtvXOEwBjxv/z4cY4jcZV9n1iknM4BZ9v+/LvEEogtjaAzEJUQyas6VJMKnw4iYrDVQUdr/Kkw5RmO8pCwAPpGxcaGs/cBJsXDJxRJnMpGmXHBN7VBPs4UW5WIqPZ6h4UzgBGtUmIWpANuq9+MYJrfj1yl/Lk4nb0aXsRvnmezJmz/udsuz6sLoKCxaEr8qZSPDQ4RcjFVbiOy040Z5j6uJczEIV0Njq+HLWdHMwBgxt6Oe/+Wl2+oIHdQWI+ZZeXd4xPvreTTfRHkKfoUWhKwnaqqT0VG4895sisNcdxV88r+G6xERPRgLlfpEwiYbhScoEX0alNlTwcmo4BI2HdWosPgz0Pvx8DCrOBOIJf3RwqPDlApHL0atWJZDabgIE6qQZt62Mst6pxApl8rNUQureNy5zORfSsKDaXQUvnJr/DCtRjIhQljkJyl2NUERX88Y9r1WXWY65WhyKQLRSl6mGxfBeWe1FkbdShGKoElUhImJ5gGikjqBN5F3CZ0uUthkIznTzFga8boV2STaZux7xE11snU73H53MikV4l5TRANj4Yr4SLnIfiJwlTUonOvQ/mMx79k6TNhFpYWIywpFHKPC4s/Ahy4JN2K6GBPuvi+4GnUQzYwm8mKsPN1WRvwR8A5az9tU9nA454TvY0MOg2J2/Au5cRH8WY97hdh6efCd5a2FZjXLNSeDgmgzlgNOCRBc9ISIoUgNubkPPviB8IUOMKHa/7Cy9cnLmpVwagNNL4Jn05WUx4tFCA/nsGlwNzRC8YpBBBWCiFgwrhCFIITIykZQ/3z+VAuLeRs2wz8+1Ho49U/ugHefG75fzEWPwuVa1YQjXzoxeZlOsgaFY0gmLOpXlNvI6JTk1SUUIoJB7iAWfwZOONZUm41SOXrTFpMXMk4opEdQqJejErQJmKshVim6MEVdZjA+d9NM4Hhq4RIez2Nyvn6Q8ns3jbmO2bBcbFELwQSN0dNPDl+MGHgYHnos3kKDn2a5YyPkm5Rns2i7iUbWRSC8c76tE/7gOGMImDUDduyC9ZuTO0czT4iIkxPNAURZ6QNuiCQwhtz227MXvntnPvnZ/FSxEIQQWT7//UTN0xgkH9Y+DY/9wm1B4pab4N3/wb32Q8w0LsdhUkkUCgmdYjIJk5PpCGs88HIu/hEwjWDPpjGMt2TZV6cHcAgfdcm71Iqh0W+8AGN0/P23mAf/1Kkw/U2w+yXYu9cYFp/ZZPZrxaAQZDyNkKy+kAJHiJg4h0i6LD5E9ABwNizc/C2jyEDrnlF+mnkzRPwdet6LKhHJm8nFwBA3T2rWBIVaRTA8qABU+enA5GSbZ+cLU+1cYSvlTZmU+DwhqhzwGB2Fb38/e2Ojiw4T0cAoj2VRRZzyM9fjkkYlDqOj8Noo7LS+hEHV5hvRQsqGM4DH1R1EWkzybVVizGW7cxljY0Ph23VXuR0v7y3oNzgeo19DQlSQPtcxdOMiN5lw46Liy4P7bktEpnWr+4gK0u86jq67yk0mPL2q2PLg6VWJyLMV6jqlocPK717b39c43uORNmmfwahj6JUNbrLAv913W/pj+/qr3a4t4nEHNITaUmZ0tMlvHYgz1m7uiy4D0tpe28LY0iWx5UZPkW9OmT0bejBVWtdhVu4uxIQSTgHeTK0y8xDwCrCTWsjgVvtg2g48g0mWKYp5j508FVyrwCYZEpUGQfmjHIu9lH1cR8VfOMXz+I2acsBzu38e2AGst7JiB7C3TlnfZl+3Ay8Dz2mYZj6hcKrK7Rom2WrhhTR5/D4Tkt2Ib37X2cNilR0fotiTgsnAkfb/eRivpCN8Mm2mg4xrxxXtxGVCq9We89APIsoxeTUXi0479k+yY/5KTPqTVu9Tu8iDyFVn43ozbd0OK/53snkbr78arv6wWzhljJzSGuvZPsOn2s1LbYTvuY59f7L92/M8BhN9Ntn3nXq8/aLKhXYo9tNHxNQJHnGLwiRBAoVlCn9vyyx8JgEXYHIanmsH8fQWjjfmMzLswhgl11ljwjb73lPIIFnYCYSroXHgYXjXZcX6kWG5IiKEcbVb9bgDBZVjY8CL9u99dXJlGLPQMeKTLf79PIY1/Ju2rRMuYUcJPewzNShEzNmiSUa+eLlUz8fkUX0nJg3KlBZ1Ft3vGDIhShGIrdvhG9/J39gYpttElAeqMJsfnRhD4plWLpxF63nYda8NkQ2Nty+Fv/hA/BP+Zr0p5hZXPty4COZfEpx30SNmipfCFYIoyfP6CGtT8C/yHW3tDrNIZgEgS9pBJ1gALEtj/p00EfKol162V63jdQIfxng2nZvi79vtMwg08np6FOMh+e/zRcntYhkVwORQvONH0atPZz2BiGBgfICCu05noBh4BVGSWHgo6lj4FTWD5ZdoP8+lSLnYosiEDZth3jn5/rigapIxDArKxZQuHRhvoROpVYPPW+6cIZkQTBRDozfB/8Z38lmEaFbwyePJQTjN/akvr+Zs++SZdjuRdI2JjRgGZrdZm0c2NN65DC67uPUT/2Y9rHoERl4MlhPXXw3/8Y/h3DPh0Klux45QLb7dnwNRxmUXJmLgnVTfCNcufaEL45iUylw8LqOjsOE5+IeViekQp2PSZhSedrBuTwJO5mAvApcH0VgKbeYZJD3vpZfsNe7xfQ41j6a99nUA4/XUjt5NHb72CsWlwqyfTVvgRw8kG/7gwvVXw+JPBysaERPRy2MpGM+LAGoFlc63RoEpvn2kQBQfpwr0HlEMjQDP/w7+7o7sjQphBoWIBsYngdM07Ftmrp2MnGjH2lkFlxMnYqIw2o3IngxRikB4k4XvLIePfS79HxO22ACRDYxjwBs0nFOhG/gIZnGzK4fze/OK9Xbsrwdub9N7MUDEYjBpejKNjprXKAUgPFpY9JS3co2FwCVR+0TFmN1mtgPnCMhm84U/64lfHMYzKv7yV7EWByo1z5dRwkzCZlFzjT4TU8H5GNzDmcYatOtYSm09Zq+x3YwKnZhVytQmEN4k/p9+nn54VFCuNY+vLYtk+FQ16WTpAN5mZcBJ9v+jqOVGO57ihEy06+SxH3B+hEf1XgITLnnfP6VvVFizEk49MVw2RTAw6vke31hwPsaYeAHl8oTejclL9I02vn+RZAIEpyUItGSklHbF1bPq4TVwzvsiHVqhk8nKiAuAP0lZzvrTOD0ErKWWYmW97mdTlgORAxLDFvmyYs9eWHZbbMeHT7b5M8BPHzFz9VWEMeAq2jOaJXb4tJ8bF8G8Y2D24XC6dVHx6wujozD4G9i8FdZvTtUxoZRRCJqEuDEH+ANrWDiemjdkFCNDvdHxRUyBGu+1/p6Mhdyzdrx3kUKiono01k/o0zA2/uwuOP/s8P0iGhgX24epyBcvefs8zILFVGohGWnncWlXWb4aONt15ziGxrSMCtddBZf+qVvS6RjFabToEM5c4FJMepWsvRzGgM3WSLAFk1JlpzUmbLf7eEWmdmHSs4CJbPCiG5SztTGZGRrBeD2vejhSxEFLugHECp9U2oR4dACXWd0zDQ/mTRhj4QbgWbutl+xOhEjRDh5Ll8DHP5rPBSdQVEYGRiFamCMUlNJ6JsvImJxx4SRMmNJUjLX5MMYniW21vcfq7lu7hkRFMjTe3AefaqFy7KYtcNvdzlWdGxoSuk+GSy5yn8RErICtHEvlZRpmAQNq+SSnAicAh2JCHE5xkBt3W2NJuzJABCNRq6FRe/bCvT9pzagQpbJlhCrSpVdIUsYLabwQODbB444Bv8AYC/1FndZSy90sg2C2RDY0xq0262fDZnj8KfjFOrcFyjhhWRH1A4ClwLXqEk74jYofSGiOtAlTNHIdcB/tm/ao8PMFPxsfgWOPTv8CR0dNuqbLr2z5UHruC5GwHMiZ0j+7ZWTMlkmYUMtZwCH21StUAcZDcgZuiWhLk/gzBeYDt7nu3IpHo18R2DZkisU8/lRwsZjrrzZu1eedDYe/Jdp5Ik4gNmG8cUR7MQfjWQ3G62mdmoSVwHujfOGVDe6J15ux/1VY9xv46T/Djl3N5cKNi+Dkd0RL9r5nL3zhryIXppJX83gW2OdFXE9Fz4C4HvglNeOhDAXFp4+IoXJRvAld2brdjOXtw7D7JXjHCXDcnOiekzHCo0GLkK4yolWj4hgmnPlXmEWGAVR0oyhETrXkcd1V8F//ovXFh0bP9vsfhEd/kVi0lCIXhAhngHLk5nwA+C9V0DFlZCzPQ/IkTC7GvcCDtK+B0a8YOudbSMLQ2AwvsTPED7mK4TG5G7PqLoQwrMAk+HYmCe+lIJkQVx7c+r1YeSDvAD6obkAP8N+BUx32HcYkCX8UE5b8KDIgVonIIZNRi0Slzdbt8PW/jbzYACr81IwujNfXVcTzaF5HLT/ig8i4UxZaCpu84xaTrzEsd3K9HjD8Avz6GfiXDakUl9Q8QIhoRHJSypilwCLg5ao0toyMouyTyUgu0MNro3sXpsnoKCzphxdfijSJUJVIIRoTOUzStdBCFsQo7uLxgJWH7U69UclvRNxOLYRZ3r/SE5py3VXwxc+07uncCi0YF0EGxkYsxHh6T3fUsX4F/BpjSHxUMqMSJFIMAkzE0rFHw/Q3mf87bGb9p34NO0fSLx6pZ74QLdFHMYoCDdvrqGTOZBkZRdnpBh6L8oU0QqKiMjoKd98Hz2yCl16OrJBo3AqRoPJw/dXw3z8Lkw/J54KfeAq6L9JkQ4ii6AlgvJf+/P3ZXaSX7zUsJYvkQSTCUml4nokKc24POjELTmXWo1XISYhkiOyYkACrgNvbYQzLWCGqQBfGW6WwkwePTVuMQWHoX00+t4gJ3Hej0AghXIiV6DlLufD87+Dv7ogsA+pRUQch3BmL86U05cLoqMnp+tN/bsmwKHnQmD7MgtOwndj586rKmNjeRE6vUgCUEkWI5DlAuvawJ4F7rcxpK494GRlFW08gsjAq7H8VHn0SHnosfpVqVORFiKhEXnzwy4X39yTr2bhnLzz9LPz88cRyM30S+IZusxCR2EjM6uKLPwMXvgtOPzn6d708rU+shW3bzWvCIZXybhIiGrE8nHPgYUzVc+UKFiJZkq48vQmzgPVdzGJWW49ZGRlF1Yjl+nzHLfD7b4FzTo9frME/mXjq18YzoUUvJQ95JwgRn0GMwTEWP7sL/mCeey5Xr+L0+s2w5bep5Wc6A3niCBGXPlrMx+TlZHvrTFMxeu8+mDoFRl6E57aZStIvvpRZfjbJAyHisxy4ooDXdQemEMRzukVCpILLouMwJs2CxzpMvt5f2vnFLj1/GyMjo6gic4ENcb+8+DPm9fKLoWO6Sey8+6Xa67btJuzZzzObWvJSDELeSkIUwKjgNy7M9CUtSGghwRUVfRIiGU7BhDGVmVXA+bqVQrTMHGBzAa5jHaaA2UrdEiFSpRMYCtlHTj5CiIOYZCfkZd0OEDOkSwjRkJ6Sy4R+3UIhEudASeXBAt06IRIlj3E8gsnVpmJNQmTLcofx2almEkJUaQKxXLdNiFToLKE8GNEERIhUWUG5FhtUAE6IcsqANXYM65kuRL6EjdVBNZEQIoxe5KkkhCiXUeEAsFC3SohMKLqn8z3ANN0mIRJnGskvDA5iHAYW0EJOaCFEbs97LQQIIZzoorheSvN1e4SQUUEyQYjcGSmYLNBCgxDpco/DWOyz+87FVKXutn93Is9iIar4nBdCiEgMUQwPpT5M3kghRH4UZfHhAMaTWR4PomwssM+zBVQjf1HeRsUVaJFBiKxw9WIUQrSP3q/CS0KIyAzkMHEYQjlYRDWYayfBA9awML/khoU85IG3DVAdw4xoTwab9O2N9plXtv69WrqBEG2FS+qUPjWTEG1lB9AzWYiMB+MB+38vJlSgbHSTvjfSRkwelj4JKVEx5hKeJLnPjrMy5A7LKlx6yE5kFpZUbgrRiH6iFzzoo7jeumnIg1ft+F9p2+sDyFtZiKLgWghOCFFuOuwzvl9jPjsmqAlEAEO4eSGsA/4G+C7wWoF/z4GQPr8JuB84E9hh39vg+3wm43OvbLD7rQcesd8XoqqEjZ9GPAn8L8zixOMF+z0uioQ3po+t+97zwD7fe9uAncAq4FlgVwF/rxBZj5+w7/8jxgD/qNUj8mQEmB6yz5XAtzGLBTN8779gX3dhDIvD6h6i4vQDl9jn3U7b53cA24G19vm4ruC/YSXw3pB9lgLX6nYLUTp6gIuBj8eYu3j2gO9JlxcieVrx+vN7NBUl76AqSQmRjzyo9+pbjgmzztOjx6Xi/AHddiFSlQeNdAcvfDjLMOuFjrJLCGEiduJG+gxiFhZW2HlCLyatQo+VK10Zjf0Ox+tWURchik+nfY6vtLImad1kuWwE0ZEno2hGH3BDQscaA34B3Ivx+ruT7D0eXbwY5+q2C9GQBcCylI49BjyE8XZ8FJMX7eWUf4+LF9YZaAVTiEZ0A49ldC5PPtxHeh7RLvLgQpQMXoj5wG05nds/Tp+3r0PAK8B+jDfyTvv+Dt++e+3rfoyH5V7gi4yPUGjEZ4Ev65YLUTg8L8ULHcZx0qwD/hZjy1DUghAx6CP9/IVD1DwXeknPs2mlw/UoV5oQwQ/0vCouezlgk/JucEn0PqhbLkTohD/PzYuYaDXX6ULJAyGcGSrA2M9q8yIu5IAgRH7MtfOAlQWVE6utHiGvZyEcWZDzoB2iVsF2AfENkC6JneWdIEQwHRTngV5fSKUzYXkwpkmFEKH0Uzxl/wCmwEyUytYux1WxFiHcx0vVN0/GxNFBhBDBdNu5fxkXNIbstWsOgcKlRTD+pMhjBekvuzFJpX9l/1+LCcNu5rK8Bjg15JgzMGEWQojm9AJfKui1DWMS0A8DDwbIhAHgvJBjrQLOL8jv6gAmY8K8Jtv3jvR9flLd/mtRiLfIjj6SS6uStmHEn5JhrZUPLtd/N3BpgtcyDTgMmIopJufpIPjG9xQ73qfa906glt/6UPvZROCQuvenNDjfIPBfUFiXSAaXAkntzG5M7sn1wDPUCuGs1zxDiIPotvr2GcAHqJ5dahVwEya9TNuNfxkZhYth4b9RjpW6YUyV58eAv7cT8PtDvrPYTjSyMBZgJwez7ORglp1QHOHbb69vYoHdx8ObkEzC5LR8EFPpUois6AE+R7ihrkjGhV9ZQ8F23PJKujwXO+3YnOIzEtQbB2b5xm2H/b+jzqiQxmRtHWZxSEYFkRVdmNxIZwBnUS3Pnk9iFjCO9I3fo+y4nmRfJwKH2/E/hWIaYZRTUiRBP3CNmqElNmGMjhswBsi1mFySG9U0ouJ6wruAi4A/oT1tUA8Af90uz2IZGUUU4XCinUCcS3XCh660r1OA4+uMAn5m1b2XppEgCsPWoLBOXVRkTDfGkN9TMcPCJuCYCjwj5aEt8tYZzrTyoYoeCmXkOGTIEK0zpiZIld3UvK09b8hHgd/qmS5K9Px/F8YhQc//5nON+4HvUdEIJN100QodGM+Fi4GPqz/lqvC9Qc0gCsBc4AKM8fESlKsoT4oU9i0EVh5cbOVDlRYrJRNEu7HS6v/T1RS5sA74NTJCivyf6SdhFhTPpzxRTvXsBj6IyeWcl1F0FSbqqjJVq2UUEknj93jsBOZpIpEJCoUSRcVveDwXE3aoiYme8UJ4kxTP8KiFifQnUqqAKdIcy17OYC+FSAcmfcgJ9vMZ1FKNSA9IjzHgH1E+VpHOPP/2As/tn8TkZX/Uzotd8slfycHpx3owRsdLcvodSym5l6MmICIrOjAGxzMxYcnnAu9UH0xUGF2rZhAlwkv4fJSMC3rGC+GjKt4RRWM3MjKK4s8V3obJVX6k7z3PUOkVQ5uBKXY0A3iznnWBnIhSKonk9PbHCnZNTwL/C1hB43QgG4FjW9SVO4EPY/JJ5qGPrMN4Oa7QWBYiGl2YlYYBjKv/mDbn7YB9Xa5uJCrAXMzKYT+mKqrGePxNYVOiihOcXvu8G9IYj7z1qguJNp1jRNGnqzhPECIJDhSgL68EFkbQGcKO2RdTF+nHGDDzaIeVGE9LIUQLE4qFGMu9jI/BW7e6i6j4JMEzPkoWuG1KUyHagU6rbMvwKAOjEHENDYMNvtdhv7vAGiKWU15nCEWKiCzGUdLboB17cQ1q/Q7n6EiobfKyVQzZNircGJd7uSgb/vxuZwKnVvz3jgEvYnLX7MaEhbxoXzcDfw98HXktifbDKzx1JsagdjLhIRFllQHe83oMeN732Q77ugvYD+zBrHB+W91DaELERVY2nFXwSbY3rvfZZ/krwE5qudR2+Pbdbl+3NTjOLuB1YLTue8rJJtqZEcLzP55B/Nxnc4GZdl5yhJU5RwOzCyR3Wvl9QoAxti9L+RwPYIx1D9I49Dmu/tyMTXb8pqF/fIR8iuIWpkaDjIyiCvRYQ8MNKU4ANlMz5L1iJ/R+BWanVeh32YnCNvu3x866iYD/u0KIZB/u5xOe6Dkpdtsx743//XZcP2M/32vfe7Zu/O/zfb5LskCIVOlNSCYMYzwHdtQ9+/fa//3GP88guAMZ+oTIa35wf8g+TwKnZXAtczG56U/E5KJ+J8YwOT2Dcysvo0hCt04yH+MwJs/gvfa4SevALs/8LAxyXnG7HrKrXF2IRQUZGUWVGHPc50U7ERgCNtj319ptp/3sNTWnEKXmgOMzbtgaAYZ8RgNPJniLBfusEWGjmlWIysqDpcBXrAx4IzL8C9EO474oBjivQOYMe01/BLyD1lOf7EYFn0R28+xmffBBYBXws4zGm8vYz8MO1glcDvxX0ktrNIzxpBZCJMACwvMWLFAzCdEW9OGWx0QIIf1grIXJkxCimPQQLxdjUfHniPSK47kU4hAiKVzzMq7EeBJ2Ffg6+wrUpitIPlejECIh1lRIkRBCtIbLA3iumkmItsAlGbsqNQpRLQZpr6KJXhGshRgDj2SaSIMujBFxyG4rMIbvIhUbdDHadRR0DC9wlF0yMorU8Va1vK2zTdtABgUhBLhVk+tXMwnRFvRRLW8mIUQy8wKNeyGqSdjYX1OS39Fj5ysuHsv+bYW6gGjl4TmAwgA9hgh32xaiqvRYeXDAbiP2/zlt2BadaIVPCOE+2RijPRdnhagy7ebFKIQw9OU49jusPtEJnGLP02M3zxksrqdxh/3eRs1xRFoDx9Wa3S6Gxl4NNtGGdOHmsddu4TIuIRLKzSraRUb02cm2F9bUT3sZ1OTVLET74eLFqJzMQlSTMDvJAd++HcCxHGwMXGj1p367rbTbGoyRz8XQ57K1Ulyum4O9HIeKpOOpunR5FOVrYnwvi9LseRNmRLwD+KC6kKiQ8vwPER8iszGVxqpOF27hT3ruiSrTA/x/ITKiHXSDTkdDguSBENVikPD8cGcAjyd83g7gbcAU+/9J9r2p9v9Zdft/zRorhBDJzZEeK9k1r8NUk09C/oyoCwhXXLz02nmFPqxi5AF1IVGhCfOamHKgr03ayGVlUV6MQvqC2aZVvD0GpCMJ0XZ00Xouxg57nG5gvtUb+qh5NK0hPE2T66biLEJkOw8o4qa5icjUoJDEA6zqxoUhDVrRBvShxYYwekg3LEGIorIA6QdxDA1ZpVLp8G1z7bV1qNsKkQoDuBVF6LW60Wrcqs+nuQkhkrGdjJV0G6jiDXmj+mThWA5ckaBxoqr0Eh4y+m11J1Fy48GyBI6zow3a6n6HfdJIm9CJCYWaCcwAjrTvT6nb72eYkAghkqILeID4+XdOqHDbPOCwz+KY4/1I4AhM6KP3epx97bByYLrjNcqLSYjk6ADOc9jvErsVhX7gWt0+IVri4hJf+4wq3hAZGYtDN/AoyeUHWlzhtpoEfClkn6UxJg+zfAYCv8EA32Si0xoUAI4HDrf3zFuNfB5YhfJAitYYcFSWXfhWxduqz2Gf3TTPQecZBubVGRCOs5/Pwngg4Wg8aMaVaOFDJMOKBCbJz1S0bVwWIOs9OTsx+dNOBI4C3gkchslnezjp5G18r5VJMjQKkQx/W9LrvgYZGYVoZx5SE4g0mETyOQSqnovQJZS8B+Pp0UMtLGIQ9+rcrW696toiBgsT7of3VLy9XMMil9u27ccYaPLK2yJEK/Qk2Be7K9pGUfSkIoRJzVW3FiLTsV/ETQjRGh0lHv9KoSISp1edNXJ7HSiJwFD+NxGFaZjcQFJc3VlRQkVChSZEXOV5DXo+BdFf0slFn7q3EIlQVgOD5gtCJMMQmheINicN70VvW1jB9lpAORUHeTOKPPt3FSevXbgldpfHgpB8aI+iaAtKLg82qosLkQhllQFKmSBEMvSRbFTokN022rnHSoyDQ789V6/VQXrs1k2tuJurI4S8GEVipOW96F8RG7Sdv8zhUJMor2dCpatFiURJyxtvdQUNLUMllwcyMoqorEyh/62pSNt0VUQmrFE3FyIRyjj+V+q2CZEY3Y5zc79RsBuTtqTT2h6ylEfyYhSJMZCzwavXKuZFFxB5tpOMjCIL5pB+6P+Q7YN99mHaWbI2mkuyq5IKixJlMqCl0f+qkK+5h/xyqsqLSYjikuY4PUDNm6nfbgt9xoouu00iWu5cIUS2ciALw55rhIW8GEVhJwytbIN2oC0geet9HDrtNVXJoKDJg2hEb4590nP/X26vo5viGR877fWNVXCTTBBhLEx5/K+gtvDQVaJ2mUN1vJmVj1GI7I0L9XrQGmqhj36D4dwW50SucqpLt0yIxBkgf+O+iwxYoVslWqVMk+UD1IyPWYVaz6G4notDmLBTTwmJcp1ygRaNKHKxkhFqq/QLclCAu0mn+E1ahtpB22YyKIiy6wtDjDc+FmnhoaNgcnOjHfsrrazsrTNQKBejaDd67BgdpBaKmAdl8mBSmLQQ+Y3BNOc3ro5lc6t+IyaoL6ZGJ7C9Im08bJWHFcCjwLqE2ueBjAwZY8DzwA7g18Az9t48Cuy1++wiPJSxD7jB4XxPAqdpCIg6hihfyLI3/tcAv7BjZntCMsCvEHwZmJ7T79sNbLP3Z4OVE9vte9uB3wbIhhHH634AeTGK5swF1hdQX6gf+/8CPJfh+fuBazKUA2uBX/lkwFpgXwR553q9Y8Ab1O1FBRhsosfnoQeHeSh9EvhGytdwwFGOa/4tRDp02Dl9EItJb+F/BXBJyD6rgPOrfiMk5NKhF/hSxX/jmFXG11sFfJdVxoOU8knAR4FPkKxx0bsWz4D4qL2OncBrCZ2jG3jMcaKiHAsiTt8pI6swngv+CflzwMsh3+sCPg9ckfL1bbIyyltQ2G7/32cNCcMtHHsAOM/xGuZqGIgm9AD3l+yah4FngfvsmBok2YWHhcDXE9QPngcesde9ltoCQqsyoF6mDTruOwPlZxXlphOzMBfE3cClGc9LgvgsZkEzLVzlVtrXIUS7EyYLhoHZKZzXxcAJcCHyZhYxyLIi8iDVSoDuEs7ZRz7eYK7XKAOjqDcgjGlLdfNCFr0cc1mMwQUosbtond4KjseNmLDvPjtOvBxnHRm1xyD55Jp1vb4F6vaiArgWrivSGOwtgAzQ4oIQ6TPgMBbT0BFcbEBDuj0irU6d1KS6nkmYVbTlVK+AygD5hhq65slSOKTwMx8ZAKsoEzpRoReRjTJa1W3Ibht9W6vHXEl+HsMrHa9xtbq9qABR5hh9GV5XngZ+V3nere4jROq4OAKkseigeYFIhSwSkw/GeEB124G0kvJVZuwviaBSUQcRt98kYWzzihJVrfJqI/lXBC+gA6j4k8hukq4tvEJjnrluo3irK9JBtJtuk2UF1byMjJOkEwhBp+3j3gJif47P5mmO86esZeMBdRORppIZd1ueoBDosUYxzzgxQrEmDUXJUyDFQWShhMfdegPGeLcd4/dEMIoVOfyyKKv/rt4KgxoGoglZPW8HqPbCwwhwSgHup+v1yoNJVIGo43RNga5tfs56gRDtOO/JyzlgY8Zj0mWupXQpIvWHbtQtK9faHmpej3kYHptVqaPAAkrGBOH6oE1qOxBznPiNjyts3y2yAXIjxQor6I5w7ULEVUKTGDfT6s47rW7sD1HexYcDmNQwRcA1TFoLkaIKxInYGijQXCwNI6Nr+pQ+dR/RxvOePBbZXIz/SdkcXOcHQkSij2qHC3daAdKfolGiaMbFKPdVCI9TyCY0MGk8A8RCzCLDcvL1gFpZQHkA8lgSrZHFmIozkfXGfj/G87lokQ1ZFm5IemKlhUhRFbpijtl7CvSMTsPI6GJ4VYikqDJjBR0DLlGmSekUa9BCg0iBNHIrrcCE6haVTqtweGHXA0Q3Pq6huMlPXcOkO9X9RcQHbRk8mv1Ms2M97YWGA+RXOd6FAeStIIqlJ6Rt3K5Pu7CRfPMuTiupvBeinWVYf4HGZNI6lKv3kgo9iKrSV/A5TBbpHFy9mYVIbfLpGlYwqQJtMg04zT6Ae6yBote+nlaC61deBZHmg7bI4UZRH6xdGO+AXjuZWEO0UMyihUQ3wjXn7j0aBiJj2eBVLJ6W8bj3ez+uIV2v5jkl1vtkXBBVoJUojazGQAfZL8S4eKevVPcRFabocxkX/aRVXMKylTJFxCKJqtIrkVdcmSaEK9RMooUHbZStqsbszordW4VDiaxlQxHlgxfh4C06DBIv/HoNxUyZAO6LDsvV9UVFaMUTe05G15i1kdFVDmhuJ6pKnKK3WeOS1qTVhRDJAZHqZLmVXIRa6S7WBEnGBJFGvylC7kURnXsc71eXmko0oI/0iruUUWmdBsylFuUw37f12G1uRfQ9IapAlIJneaYRydrIqIUG0e7EWXzIWld2eWa3Mt9yMbQqL7NoiagVZfupRlh01ZAxQeSlhCvErnj0Ur5iFKJYpJHHcKGaNTdci/fMVVOJirCachR1y9LI2Of4ezvUfUSbz5mLEH0Rlr5pKGWdQMUgRctMonmenhGMpVzGg3JPBpWHUTRiDvlVhhXp4Go41gqlaPW5EiWfkUJu8qMfyXHRXqQRpeHJsqSNjVkZGV0LQ2rxUUhHLsbzcbnDdcVx/JqLoh+FECG4eKIOqJlEAK3kLFJITfFQSKRIgqSKosxXU+aKa5i0Fh1ElUgi53xWhd9cxmgShk3XxQYhqkxvC+P+gNWN+u1x0o4QdAlpjiOHXOSjnJOEkEFBKxGiJeYQL++iwuqKh+skQiEQIoz5qPBTFXANkxaiKkwjXQNjIw+nVvQhF6+iVo0Zrl6Mktui6qxJQQYMYZwueu0Y6ia5lANJ52V0lQVCiDbGxQNNeRiFC10O/WmjVabnqLkKew9VmEckyXKir/JrklocXHNuy9tUVIlWPJVa2dYQz6soCyOjiywfUtcRbUAecsEzQPYQPXXMxoTHrYt87Fc3EUJKlPIriSTpshPTPrt5D8VpappKKE7ybBZpPGtWI0NV0ZiDe445IarECPkYGePmNXRZIGzFyDgXFe4TAtzTh2SxbcQUlOqzY28ujb0fXXSwKIbLA8hBSQjRgpDUiqQQ7YOrx5mKb4i4zLfK8HLMKncfCrsvMq65doWoEnGLOqS1LSc8lNrFyDinhTZxyb+mOYNoB3oKJh+aOQOspub92EdyCwQu8lH5mYVoY1xyLE1SMwmhSRUKfxBCEynlXxPtwUBCk/ykDQeDAYaANI2MrmlUtGAk2oG8UimkvfUnKB8VlSJEm9JHsmEaQohy4zIhGlEzCdE2KExatCNJhUJ2p2yQWFh33WmGS7t4NK9U1xFtQj/VNDK6eCK7FsQSQkiBapobSwghhUlh0kK0HysdZUKHmkpUjL6EJuz1kUA9uKcfiLINYEKpXaIR4lSvdo1ykH4g2oUBqmlkdIlgdJkv9KmLCNGeqKiDEMI/8YnjNSGEqCau1aRV4EFUkSTCnFcEHH8u7vmPk97iGAJdCuAojYpoJ4aorpExzNtZi49CiIa4JG5WThUh2oekQiiEEO0jE9aomUQFmZPQRL3P4VwdJOc1mZSXUj2ui5DyYhTtRKsLEV5qgbl2jPXZ+fkBim1kXIDSJgghGjAfuTgLIWq4LDq0WpFSCFEeBiQTRBvTl9BEPer4WABszMCAkIYxRV6Mot1IIsVBMyZhnH0WWHk0QLbGx6CFCJd0D3JUEqLNcMnDqHLzQrQPLosOKgAlhGSCqkmLdiGJnImteP53454PNW1PRte0CQqNFO1GElXi49CB8TRcgDHuD5Bs6PaKFu0ISrdWxwQ1gWgTgaix4E4X8D+AdwBTgH3A88DLwB67z2tWYXsNeMa+txeTv2ZvyPF3AruA14EX7d+q3CuyYhrwksN+64AT1VxCSCZIJgjpyk4spvWooA7gw/ZY03Oa8x5w2D+J3ypEmZgDbG7xGJuIV4QpiLnAPOBM4AQ7f41STX4MmGzntI3oB64JOcaVwLfVRYRoHwaQZ0Ic/CtFG0nPXX3EHn+NVdaU20akjau3RpeaSgjJBMkE0Qa4VlEO205J4bqy9rB09WIUot3oIl9v5zh0YnI/LsAUnar3fuwn2Mt5kuSBECKO0rQixnH9OSMWWOFV9cnHNEyF3TWkmw9DRTZEmvSSfJj0KYw3yg/afnwPxnC+gORXbYUQxZUJXdQS2q/0yYQBq3P02c+1qCaKQn8C+lua4YIdLV5jlBDNpIrb1OvQ3VaPXm6v54Ddhuz/y62+oMUMUeZ5ddXmeS46wkDMY/vDvz2ZUC9TB6y8Ub5HIQpEEgrRJCsAoqykrsjht/ZYIbXGCnD/toJkvTW9VaFen2FlhGSMjEqiLfKUCWEKUJft93Eq4Q1laFTo9Bk51jSRfYP2cxlAhWRCfF3BP0mIkx8qy2qUnT5dYaiBDBuy17MA5ZprN5LIbZaV/rYgxvPXVQd2XXQIMgR2+J6/9xAvEijLCvaeDFsRoMuvkb4gSMbIWLbchS7jt8ex7TxdIW6hq40Z32tvDtGsDUYwiyMNf7/y0Imqsho4O2SfGRycC7ALuAq4JAGDQFrjq9Ne4w0xv9/odyelqEwE3gocicnnOAOTHwPGu6Ovw+Ru3I/J+bgXeBAYrlAf7LTt4G/3XdRyUioPZfFkAsBs2w+7gfOBM4APJDSed6c0ee8ELgYuBd4b4/sPA+eoi2QqE2bYV8mE/FgOXOGw34n2mdWFyfl0UkI6gsdS4NqUJgnnA/8t5rWmdV3iYJlwku+9bTnIhSTC/c4AHs94Evxl4LyQ/Ybtcz2pdvisPa//Oi4C3gOclaDuf7d9pqfRbhcBX4h5rcPAqRXT14soE84Hpvre92TCevu6MYdr6wHuL6genAZzgQ0x5vtzrDy4wMqnJB0M7gA+mNK9PbMF2wLAh4DbNYSTuyFRPNwGMFZshciki0s+lRW+feN4JWVZhXIS7qurrpuq5qbX96J4BPg9TSUX8pUJXkjVAOmmBEgiFKqT6B7WLpu8FJJnPtFWrUesTOjV/UjdQOHqOdCfskwYS/A39aWgz8irMVm67BiPmr/aC6ftSOF6yuyd1BHQ76NEEPQ5/tZuKxMOlEQudEX4bVG2Hg3lRInznElTLrTy3KyKJ6OLnO7zzTPuKZFc6E5Jt1FEYossJNkcdCo8kiyu7Z62EIg70LrsQyPt61O/K6ZMGLQGBuXlyVYmZLXFyavihV+tLInyIoxxMUk9oR/l5EmSAwWTC3GYQzqLDZIL5eh3g1b36CyArOorSPt6eQ97IxrBJhVMHrQy7ry0LlnIBS1AtE7S872BFI2OPW1kZOwsqEyIIxemke3iyHwN63hkYZxaIQNDoe9PUsaESYzPj1QWBSaOgcT/d9hWNgZSvkcHrEzolkJXepkwBpwWME7mMj5vy0gO16dVyNbJwvNtwD4/JBPyn9SlPema45ML9+R0jX3qNi3RlcE98i9GRJELSSySlt3regXlMiZMs0aQbmtQzEsuKMVH8fXTNSTnuNBOhV/6CyoTDoQYRr3Cc8tznv8oJ2MMY8J5OZ37AeA+4FGyzXnSCpOA1xq8+j934VBgct17U4GZjM9r9eUc708zxgo+zg6puydJMQ2Tl+E/+RSlCQ5t5e23G1iLydno5cPYasdgkfp/P3BNTudeBfzKttNaTG7LHSSfJ6fTsR/9XoMxCiY3J9RyUvpf6zkSk59zqn31H4e64+3zGeca7QcmT+GpenRFRrpBfBYCX8/p3Osw+Zoes7IyS5mwv+7/yU3G5FTfGKZONtBALvjz2u5tcsx6meB/v/46ujD5FIXkQta6YF7n/UerR/l1hefs5y8noMcMN3nONpIJALOsXML3fxyZsM3OA6Y2ua5tdt/6V3y6w1R7/mvURWNzHPnkByw7K3J8FnlzrF8Bz1rbgvcMfRl4tYnekEROxjFM7r9GYx0HPaDRM35/AztBEFNDdArJhNY5QwqDO5PsoBOiUkKAdIx204AlwIXAMQlPThZTDK8K14TAQpSN2Sipe9mMCUKkjeYM8RigeAvgQiTFhZhULsKdOcBmNYOoMJ98o9rAmZvVBKKCzEjpuC8zvirlHEz12nmYilvTMCtFh8eYuJxZkLb7srqPqChHIiNjHPrUBKLCdKDwyDjIwCiqzJnIyBiVb6gJRMU5XkZGdz6uJhAV5MQGykEXZmXyjzHGQS+c+lVgFHgJ49lbP9nYaV93UHO93wW8br+32m7/k1po7VTgCGqu8EdgjI+dwERMKAyYUGmAZ8gvFLEehdyJqjJDTRCLL6gJRIWZrCaIjBLgCyHq+U9qAlFxZsrI6I7CREQVmRrw2Sg1g19ajGFCBkaoGSZ3YHKFPIrJMSaEyJZdagLpCULUIe/m6MxTE4iKs11NIISo4xkZGYVob+5r8N46DjbudWK8DecBZwHvxHg7vbPFifUE4Fj7d33i8E2Uv2KhEGVkvZpACCGEECGsVRMIIep4VKvu7iiZu6giScgAzwB5PqaQzDxaNz56FLkAhWSCkFwQkgmiHVhln/EiGklUYxVC+oJ0BSFKJRey9GTsBb7k+38YExYZFpY1A1NEYhST820Yk59tBNhm9/GO8RS1/HFJsxSVMxfVmzQkwbDdGlWp7mB8HqcjgZPs31Ps+J7V5LhrKXZ41jDphpILkQcXqgliczfK1SqqyQfVBLGQl5eoMkvVBLFYh8l/L0QVeQCyX33oBC6wSvhZvvc8i/7z9vVw+xrn+rwcb9uA24FvJ3j9WnkQVUKrj62xAFimZhAVYhjjPSzi0Q08pmYQFUNejJo7CKF5hOYPQjjLhSIIh06MZ9PxwHnUkiQfCUxP6BwnkkwBiQMSqKLkBgTP8+5CDq4qLTR5EFIMhPQEISQXkkMh06KKHAM8p2bQ/EEIH/9uXyhC4Rcv1HIl8I26z7qAI4Az7f+zMLne9mO8LVxdjScmdK1HAEPqP6KE+MP970AGxqS4Eq1GimpwhpogEU4CBtUMoiLIs7l1pG+JKuq+z6kZNH8Qwsdi//OuKquTnRgD5BSr4Hu53gC+RbJ53fpRbkZRvkF/g/37SeA0NUmiDKLcKqJ87KYWLSDP5mRZDlyhZhAl5wwa51oW8eYpclIQVdAXlgLXqkk0fxDCx4+B9/nfUAhEPFag5O6i+NyNMRx4K2XrMKkDRPIo7EGUhXWMT0ciA2M6DKHCUKI81Bcyk4ExeRQ2LcouG2Rg1PxBiHq50DBv8xvURrG4FFXUEsXms1YAeAbGxcjAmCZasBFlYBVm1Xy6/f84ZGBMi9kkG0UhRFqsY7yBcTYyMKbBSkyIpBBlMSLgkw2fRQZGzR9EuzOG8Wz2LzycX+WO3QNcDPwRtarVE+oaxONFYJ/v/32Y8Oq7gf8RcVLQRy0Mdcwee7r6n8iRpcBaTJoAbwwoOXO2wleIorEJ2MP4sBwZwbJhAFPUTogiGhH2Acdqwpv5nEUejaLIrKvTF+TZnD4qGifKJhfaIhJqwE7uk9ii5kborft+kteiTZvrttwqrv7+p+ID+TBUd2+G1D+15bQNYdJ7+N9boSGaOfX3YER9U1vOcqFeV+3TMM2UUyQTtBVwG2ggK0R2DNa1/wH1SW0FlAtjQEe7Dc451ug32MLEvjfmuetvRp+Eg7YMtgUNjItj9j2RH70NFLU16q/aMlQIVjR4/xQNzdzoaWBUkEzQluW2uolcUO7Q/DjQ4B6pr2rLelvZwNC9QMMzF+Y30BUkF7TlpTMMxV2QbCe33EnAIdYQ2agKNcBe4MstnKOPWvg01ApvXIAqTYrkuAO40f59O+O9bz8JfENNVBjqK8etswL7T1BYhEiW3fZ5M4mDC5N9tsVnm0iO1cDZvv83AeslE0RKjAE/AA4F/pPkQiFZCHy97r1VwPHIACzS42FgK2YBbHqdnqoc7sWbP2wCtqH0KyJdhu3z56g6XXUYk2bJmaIotJPshb+V8Ua/IzGGv6n2f//fHp67pv/9+v2224G5HdhB+nmoNjI+x82P7XYS8HFNJESMScI3ge/Z/8/EFHLxKwUyLhaXbuCxJkK8u05WCBGVVcCvgHM5ON2HKkEWk1OAJxvIhEeAkyUTREJyYbjBRAFkXCwqAw0MCKuAiQ3uoRBxDQiPAIc36FObgP+IcrgXiUb5W3cDDwIfkD1BJGhnuNf+fXGDflXKnKw95JeH5ADp5qDp4OAwiCFMGGUvJmRF4dTagvpnvx0j3bavNhor8yUbS8MCmoe2rkE5mbS5y4aV9hky2GSfPg23SsgE6QjaosiFAd+WZDogkR1dNE73tNHeV+V41hY3B+tgk2fKauQxW3R6A2T+oPq4tpg6wyCNQ6K9MP2WUq8VyQI+B3gPcAQwq8Hn78SEDkzBVMM7PKHfcDdwaYq/qxN4gIM9TLxQ6m32dx2PvBzbkd22HzwD7AKetX1hMsYD4ZoG33nYDvyX1XylNSwsa/D+GPAQsBMT2qbwyfbmJUxF6M3AKMazH/sM7GzSfy6iDSq9VZBm1Wb9MmEmCpMSNdlwAHjayoYZVm9uJBeGgf9TcqF0NJs7gAlnXW//ljeTqH9mbAaeB6YFyAUwEVF9arJS0Qt8qYmcf9bqCvMwNhPJBeGXC89j7GeebGjWR+4G/o8kbAxV6IDTgMOoGSa9PItH+v6e5Xtoz2O8EfOvyS5spJlxwQt328rB4eCz7ORikn2l7jf52WFfX7aKp5+duIWJz7QT20PtK76/69/z2OP7u9n73rXtsr9xL7C/7tz77Ote3z71TI3Q3p5Buv4V33miHHsKxvjn338vxtq/t+4YU3z3apd93YsJ2d/pu5cz7TGPBy4H3tTk3Hdjwh6HEVWhC/ibAMPBJtu3dvjG0jw7xqbQ+srzmH19EXizffBMsX9777nwou879by57nP/fvvqxn79+Kxnj8O1+GXUa773X7WvhzT4jv+zV+0z5TUrc/2vr1q5ehjwSt0xJvq+78nbN1ljwEyH695pX1/ApA2ZCfw+MNfhHl4FfFvDqTKGhb8D3tvkXv/K9sVGMuGYlHS6sQbHHXOQCc1oJBOebzD+9yX4G+qPPSXgHCOYSJQRO/bxyZMwmXBYgHyJKhNGqS00HGr/n2i/+84AXQHM4mWv5ELlDQvevd7okwkzfXOEw9vE0DDWZH475nsN0lvqdZ4X62SVq07jzXE8eePp/2E8b+/V8/a57/GvAfrCC77/O6xseDvwlhDZsBT4H5pLlJ5u4B8C5gHrbN/zdMvD7ZbE3KHKcqOZHGkkH4JkQjM9yFWv2eeTDb/fwO7g2Q92+uSEXy54c6G3WnlwEuNTrDWyMfTZfpMYsnLnN5G4CviCwz3wrM9rMEbIIGbajvUm+8CZ5uts2+zfL/n2nx0y2Q7jnfYcE+omIv4Hu2cJn2b/flOTzxsxrc376lLgKyg/SjvQA3wOd0+l3VaB2MPBiwqewWtS3XcO9U2uvYdY/QLBHmrGuUkRrv/QgMl9Iw6P8Iwa0/NqHA/YZ8fjagrJBN8zd7Mdv8/ZsbvHpxf4Ocx+fqhvjHqyoNE49suEV33P8kbP60PrJsyHUzPa7WkgM/Y0kEt+2RF1waOZjtsOMuRujCFKcqG6zAE+TeMIl2Y6wggmFG6SbyxPqpMNjWQC1JwD6mnkyODXP7yF9NG6/z05UW+wD9Ir6uXSlAh6RiP5UW90dPm/XtbGkSNjDeZKWTCMcaa5BUU/VZUFGGep6Y79we/081LdWK6XCUHj0f9Mf43xi+9+W8Ob6uRDI92hkUzw/13v7BRFJuwLkBFJ8maaL2qEzWmylguejeFbJGxYpM0NN0WkE/gw8N/QCkM7MYZJwLwVk3B1NTIoiprSMB+FR7arXPgF8CiwFlMg5BdqlranF/gQjcMnRfvwpNUX1lsZsVFN0rZEXZwU1WYdJr3GWuAOZFRsV3vCVZhioNPVHIJaoaCVVmdYl9WJZWQsNqcAp2K8ABqFUe8AriSeYfJJTA7IGXXv7/K9t6vu810N9vfcdV+oe6BNa3DcnSHX9CrjQxyLbgiI8503qFuLFiYUZwInAO8gnZwrzR4+jVYRG702wu8Z6a1M+kOIXmK85xWMX9X0CJIfzTwuvLCCERqvbPpDF7YFHL/eG2xqg/PMA26I0ebKiyTiTiYusP3ufEx18bR0ut11Y8c/hvzUex8GhRU2Yh/jPaz93hEv+eRII/bUyYtG8mNmnRzZEXI99aGOO31jv1G6FX/aFE++fCvmffkk8A11cxFDJpxl5UGVFyT86V5c2BfwfrOUSvj0B390VzMvzpccr2UUuCTm7/b0hWYe5ULU0wW8C7MYcQEyPqZlA6gPrQ7Sf/Y1kUXHtiAXvoWJYnuuKI0kI2P5mQ/cpnufCxtjCAQZGkXanIJZRIhK2kWw0sAzOHgpHmZiFmAmhnzvjcDrvr+x/4+GfC9oIQVMpbY4LMXkXBUiS6VYukKx2/5CVLBFpEdQrkf1y+LKhVNRdINIjxHiGSKPwc3A5aVmeB0Tln2I1ac9vf2tvn2nYBbtvIU7MHUM/Av9Xo0KbxHRc7zyOys0clJotMjo1VmgyWf+xcr6V6gtTPrnFy9QW6TYH3B8iG/TKaSuJuWx3AwQL0xC9z1ZI8erugeiIMR9QDUyfvtzoeBTCLBKwVvte2/1PeA96gsg+ZUCzwvb/1r/ff/5mzERk+tlJwd7QPtzQAUpGS5KR72S0awolfe7b4h5734MvE9dWBRoMqvnVP73QAsQIg26gcdifK+oi5H+Rb/DmuzjFX6b0eTzUcxC4kTfMf0RXC/XneetDtf1Qt3/3vF2Af+ZeEZeUASESIeFwNdj6q/fxERb1ev2fv3eH3npH4eH+v736+9vaDDGy6aX+HMw+j2wPYPknjr50Er6i0ItQEiBLC9DRA+TlrJarAmExp9odZLwuu+BEtfAuA44MeJ3/NXup9Yp04c1Uez94T3TfAp7s1caKPaeEfAVasb91wp6b+JM4DRxEEnSR3yj95tQOF7SxJXRV6JK0SI5FgDLYhoS0l4Iqy/+cIhPp5gK/FuAfuDCRGrRC42qP7/e5Hv1BkW//jPFHmuyvdbJ1Co+ewU2veJXh2I8vvxFqX5F/ND2u+28TtWiRav041ZUqsjz7xcZH4rs/7tZcTs/UxzfbxYOPd13Ta3M8de1IBM+BNxehBsjI0c56QHuj/gdGRizE3KuKOREtCID/J5/Z8VUDmTUSo8DMZ+xei6LVmXDclrLu6Q+WCxdQfdERKUTuBz4c+DttJ6HLUqO0CBDIdSMhWCMd/uoGf+a5X2vj3SoD0/0GxSCIhJeCbn2N2LCGTvqXuMwre6632p/30zbBkdgvL0W4Z7PUXM8kQZxUydcicnz2EmtUvVrTcaqH2+MetFBfnY12L8+H3KjHMv+73qyIMoixMsB47j+OI2MkV5kV31U1xTMwoPHft/fk+ve8/4fBLYTPwXTOkxxuC8Bj6t7iyiMWEU16ibSoS/m/RhQ04kYzLcy4EDMfqc+mD7dLdyTHjWfiEm/rx8NtdAHRbF0hTF7b4VwMRYkoRvUb6pqnx5zErpHI1b3EMKVLkyIdNz+JtJjIa3N7fz/9+XxA7QyWk60El68iV0zL7LFBIer6Z6IqArBA8SrKN9MlrRDISLPo2AGtZVGb7VxBo1zx/jpwKzOzsSEOnmrmPUVKQ/H5KV5hPjJm8EU7lkPPAPch1YihftzaB1mIeLzwBXSFUqjK7ig6AcRRF8TfXOTfYbMw+TsikOctCrCjbjh681QZXrRjLmYnKofsvOJTVaHjTunOIRipiyqAnGjoTwZ8CwmR+aZwBmYYrX/d5Y6hBTJfB4mRzT5bC/w1w4DtpmR8bPAUQFKrO53tordGMb1+WbdE5EQncCRGKOWZ0R4AHhvwHceBs4OkCWTraLgVVw+rIki4YUK+EMKfg+Ti9ELMYrKNHu+V6hVmfMMgdjfCuPDDfbXHWOfT3768YcpTAVOAN6BMShOweRQSWP8bQK+QHMj4ypMDqYoxgZN8EQQHZgwoVXAn1gdYiNwbEAfPTbgeDOQl0IaBBkZlwIfD5FJw8BNMiCICHOD3Zj8XN8C/ipEVwiTCxf6/j7S98zdyfiCJvW8jgmj3EGtcNohPh3C/+x+hYMX+qb59ADveHBweLU/T2J9GGZ9yKJfT2g2HwtiP+NDOKf4ZCeMX7j0rm1PAx3mWWsQODbg2T8L5eAX8Rj09cX6PvQAJsfq52nuDLOb4FQLrhWls8afsiFJI2ij0Otmhab8uePxXcekuv+jyHOPJ4FTAvSFD1ELtfZsTmcCHwY+SEaOC2/U+MucbcAnaB568KUWJr5H0dgLR0TjFCt4T/AJg4nA1iYP7e1NjjOBeJWnhQiaZHoJvr+LybcUZgzYSnMj4wTgX4mfr2mMWpW0EWCLvb4dHJwbZa9vMuKfdLzie0j/nu94fkPjPmrGQn+V6k5MImcv4XpYRWrPwLjPnmMPxmg6ahX/Pb723WHH9jbf93fVTXKw1+mvQPmgVR6aGRnPo7XqcULUs9y+3mfHyzaaJzDHKpgzAsb9m2k9H1kR6fD9PblOJjRiRp1RpYPagsVRdoLlN2Lss3Lj14zPFbXD3psgQ0HYosOFdpLwSXtd91CgKpKisOwD7sV4xW+guZFxN8YQ+aWASe2D1AqZeM/CeXbe4S0IHh9wLZPtc3ZyyDW77OMxtcEz3k+n1d/f5BvTh/rGrP91n+/vN9fpSc0KObRa4CGMsDD1dZgQ+SOp5Xj8IysvepDnc7vTqP9sAv7M9h3/WG7E7cA7A3TW92EM5Sf6xu3UJmNxB7DCd15XPL3e0/VnUasAX++QUP+cr5cTs3yy6NCY1zHss7XU54utf+772evTp7Y1OcdMTBTTjJBrCfNI31k3b/Ef7yJkZKwsK0OE/qQWjn2NmjcRfmEF13b70O7C5EzZ2mT/bxMv1OEMNbVogV1WuQ2TGUEhk2NWHp2HCfX1K9V+BdozJj5tx8Ez9vz7qBkPvWt63b6+Si3JeliV2kafPxehLabZMToFOInG3uKzQo6x1SpJ++omHi9gPA+jroYOk0xY+yrgfHV30YRuazhYjImEwPbVZTT3TggLo/bGXlkNjJ3Uikv8XgNF3/N0ajQR8OOfCKz3TVaOwBj8uoCTGW9sfKfdsDLTM17MIv4i8Cqf7ngf8BE7ydiMPE5FjaUN5gH7gIvtMzmo/00nuPDD16xc8WTDEMYbcRvjFwr9f2P3CVpsn1o3Jv1js/5YML5wy2E+40KjgjFT7fie5dh+O0I+93s37me81+JMn9HCa+dRaww5hJpHlVdl+jXf75lI84XgMN5L88rSfcjI2O58tm5c7waewhgFPWPfzhbsCoupGeTDjO1eP53oqFN3+mTEVA6uDA/jjev+IlH18yJvbE623z2ScOeKsbpn+D7f+PYMqpPqxt+OBrKCBvrUkb55il83mGSvdUOL9/0Fn55yAmYxaDa1Bc9MUKhmOVkBXBLxO3dgXGRFce6Jxp9oBa/KfCvGrDPs5HlyndL/b9QqqkHNYPhym7XxKcD/6fv/KDtxGAbW2gnWC4z3MK2/P3EMCsPAL61c2aiuLgJYaScMs+ven0Q8T/rvAP815rV0+hRobyLgX0XfZScBe30T9UYKeN74K8tOrjOGeH/PpLag0WUnTDvrJhreQsw2at4ij8W4ntk++TIJU81zbYBxQbQv/vx+m+wzyG88uyHmcS+k5sk4jdqCnn/MeGMjjPoJ+P4G+/i9Cmmgo0DNo9hbIJ3CeK/EfRiD3i7f2PTGqd8YMMLBi6Uz7LPd443UqmBTZ+zwDJpTqOV4nukzbnh/H9KkPV4hXnRD0AJkL6b4g/I5C+wzqq9unrob+DrGoSZuTtDF9vsd1AxvI3Vj3W/E9KdAehZY7ZtXTMIs0HmRhN572DE+jYMjD9JKexSF3T6ZQ93fexjvMenpQtNTvqb6eeHdGIeoTBcdZORIjl47YffCBqbYQTHBsTM8ax9ez1sldMQqkc0eEGO615GE60SMd+KZNM+1MtJksuFXhCbXTTb+mtpqzFAEY49yXokkJxNxUJ4/N3owK39BMnQM41X0OMbL05u4RLk/mzBJuYWIQr81ADTqO30xjArSC8frDp7hoD7kaBfGeLjTZ2TwT6z2N3nG9xLsMdbIkPAndtLlTa52osUH0ZxuasbspZgw6L22z36TeAWhHmZ8PrJZdZPqoPQMXg7kF5tMxht9119Uzf/aKJzZk1vevOhFxhsZ1zM+DYp/nPr1e78RwJ8HcaadQxTNyCFZLeLIhr9lfBj1buIbvZbW/d8oRLh+fn0ScK61lXhpi/zPXNEau+3rPwM/xqTLyGVBUgIqHSZhVqz+ELPKdBTGOu+tcB0e4X40q/7aRS2pp+6z2z052Qq3DoxBeJ7vfsRto7sxlbr89ysMVYgUSeAZEHZbZTqqN+MMTGjzHMxKolfExSvEEreYSxXpAT5HuLfBMMbYOGoNAetwM/LspnEeGSFcWIlZ8Gr0XBnA3UtmsZUrwjCXmoeSl2+xmfGwk5pn15ENjCx+w8onHCdT3kKQZ+z8De3nTS7iGxP+wfbLMUwaoEeB7wFfJprn3B2YxTPP8OYZ3Q73GQg8b509dd+tz3/YiCmO1+E3LL5Ia95AYyWfI12J8UwSIg6eZ+MF1BYAoo6nVQ3e218nB7ziK4dSW6Q4nOACU0XjNWrGUm/x4nmr59f/7snUvJ3x/eZDgbfZz/zpqLyFl20YR6UNmNRNAxinBf+CkQtnUCDvZRmfisckat6QJxHszdhpO6Xucfr3ohEzmkzqgjwV/GFPQrSCV6l0qZ04rAcuw8177kJMiMMUakVYsA/S+rxIVKjPdvgUAah5H4VVyO6w7XQOJr/VJdQWJ7y8lbuphUXutG32PSu/g9IpyLAjkpIHx9m+dhfj834FVTX2+Kw1PoiDx/4ZPj3gCGpF4WZiFmVmk0z+Vd0PkTTdmET/7wHebg0KP8AsnLkYFRotivuN7164sLdof5ydWPu9/ooQ0pgEu6ktFvjDIV+zc7FfUMvdCuPDr71FijBdykVW+/PpCZHUc+6TxE+nUPZxDbUoUv/YhVoRSOre85hVN7/w5hazMAbDEd98aqeVEbuI5sTh4sBUOPuCDFDVoBdY5FMYxqxSIW85IarLAkwY1IsY49ZDGLd477NGRq0fAz/3PQC9KtCPUkvg7uUaet1OoKtiYPSKQXiGRW+CBM0XEqhTDl7g4IJp9Qnn19M8lLEbs3i0DeVUE8nTA3zU1989b1qvWEijyes6TA7Gx62S3IEJ3W+XiZVX8XbEttlwiAw50hpUjvDJUS/R/ExqSeVhfEJ8z2thHyYKZQPwP+znF9trGZTeJjLo828Dfosxni+nubFxMbU0Adsdno9wcKXVI33nbVZ1thH+iX2jFEd+A16zZzG+a/JXga0vdOH9Rv+x9pGvIW8BMB8TVvo88AjGeUE5FkXaBC2KP2DnC12MzzXoefAdQs3Y5qWNw/ccLDq7OXghAauze3rCHvv3DsZXjH7WypC05EYXcJW9N56ucredBxZy0UFGRiGEqA6eN42MV0KIODLhWKsbRl1pF0KUm7l1434axjD3ezSuTN3MqOd57snbTohy01FSPSBu+iHpPAny/wNdTvsyxCjzDQAAAABJRU5ErkJggg==';
var FW=261,FH=267,NF=5;
/* where Stick's glowing face sits in each sprite frame (fraction of frame width / height) */
var FACE=[[.786,.404],[.785,.401],[.783,.397],[.755,.381],[.717,.364]];
/* physics (units are "world pixels"; the picture is scaled to fit the screen) */
var GRAV=1700,VJ=600,TJ=2*VJ/GRAV,SPD_E=150,SPD_N=185,ACC=520,WH=10,FR=16,STEP=14,COY=.11,BUF=.14;
var TAU=Math.PI*2;
S.sbm=S.sbm||'lv';S.sbl=S.sbl||1;

/* ---------- progress: best stars per level are kept, never removed ---------- */
var P={st:{},done:{}};
(function(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object'){var a=v.st||{},b=v.done||{},i,n;for(i=1;i<=NL;i++){n=a[i]|0;if(n>0)P.st[i]=Math.min(SPW,n);if(b[i])P.done[i]=1;}}}catch(e){}})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function stars(n){return P.st[n]|0;}
function total(){var t=0,i;for(i=1;i<=NL;i++)t+=stars(i);return t;}
function doneCount(){var t=0,i;for(i=1;i<=NL;i++)if(P.done[i])t++;return t;}
/* every level after the first needs 3 more stars than the one before it: 3, 6, 9 ... 87 of the 300 there are */
function need(n){return n<=1?0:(n-1)*PERSTAR;}
function isOpen(n){return n>=1&&n<=NL&&total()>=need(n);}
function worldOf(n){return Math.floor((n-1)/PER);}

/* ---------- deterministic random numbers, so a level is always the same level ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function airT(dE){var q=VJ*VJ-2*GRAV*dE;return q<=0?VJ/GRAV:(VJ+Math.sqrt(q))/GRAV;}

/* ---------- world look ---------- */
function themeOf(n){
 var w=worldOf(n),T={w:w,sky:['#0072BC'],cloud:'#00AEEF',hill:'#FFFFFF',hill2:'#F1F7FB',trees:'pine',sun:1,sunset:0,night:0,pit:'#0c1b36',water:0,bands:0,houses:0,cliffs:0,finTree:0,grass:'#7CC242'};
 if(w===1){T.sky=['#00AEEF'];T.cloud='#0072BC';}
 if(w===2){T.sky=['#0057A8'];T.trees='pop';}
 if(w===3){T.sky=['#0072BC'];T.water=1;T.cliffs=1;T.pit='#00AEEF';}
 if(w===4){T.sky=['#D5EEFF'];T.trees='fant';T.bands=1;T.cloud='#00AEEF';}
 if(w===5){T.sunset=1;T.sky=['#F58220','#FFE600'];T.hill='#8a3a10';T.hill2='#c26a1c';T.trees='sil';T.cloud='#F58220';T.grass='#5DA832';}
 if(w===0)T.houses='start';
 if(n===29)T.houses='end';
 if(n===15){T.sky=['#040816','#0c1634'];T.sun=0;T.night=.93;T.hill='#2a3870';T.hill2='#202c5c';T.cloud='#1d2f6a';T.dark=1;}
 if(n===30){T.sky=['#03060f','#0a1230'];T.sunset=0;T.sun=0;T.night=.93;T.hill='#222e66';T.hill2='#18214e';T.trees='sil';T.cloud='#1a2a64';T.finTree=1;T.grass='#4a8a2c';T.dark=1;}
 /* the six DARK levels (5, 10, 15, 20, 25, 30): night sky, and Stick's glowing face is the only light */
 if(n===5){T.sky=['#050b1e','#101e48'];T.sun=0;T.night=.88;T.lit=340;T.hill='#26357a';T.hill2='#1c2a62';T.cloud='#1b2c68';T.grass='#3f8a2e';T.dark=1;}
 if(n===10){T.sky=['#0a0620','#241250'];T.sun=0;T.night=.9;T.lit=330;T.hill='#33256e';T.hill2='#271c58';T.cloud='#2a2060';T.grass='#3f8a3a';T.dark=1;}
 if(n===20){T.sky=['#021018','#08283a'];T.sun=0;T.night=.92;T.water=0;T.cliffs=0;T.pit='#050d1c';T.hill='#133a52';T.hill2='#0e2e44';T.cloud='#123a56';T.grass='#2f8a4a';T.dark=1;}
 if(n===25){T.sky=['#07091c','#1a1438'];T.sun=0;T.night=.93;T.bands=0;T.pit='#080a1e';T.hill='#2c2a6a';T.hill2='#201e56';T.cloud='#26225e';T.grass='#4a8a3a';T.dark=1;}
 if(T.dark&&!T.lit)T.lit=300;
 return T;
}

/* ---------- level builder ---------- */
var cache={};
function genLevel(n){
 if(cache[n])return cache[n];
 var r=rng(1000+n*97),w=worldOf(n),d=(n-1)/(NL-1);
 var target=Math.round(2500+d*4200),segs=[],obs=[],haz=[],i;
 var x=0,e=0,s0=-600,nextRise=0,pend=null,uid=0,last='',rep=0;
 function R(a,b){return a+(b-a)*r();}
 function RI(a,b){return Math.round(R(a,b));}
 function closeSeg(){if(x>s0){segs.push({x0:s0,x1:x,top:e,rise:nextRise,id:'s'+(uid++)});if(pend){pend.lz1=x;pend=null;}}nextRise=0;}
 function gapSz(maxG){var lo=44+d*10,hi=Math.min(maxG||99,62+d*38);return RI(lo,Math.max(lo+4,hi));}
 function gap(G,dE){closeSeg();var h={k:'gap',x:x,x1:x+G,lz0:x+G,lz1:x+G+120,e0:e,e1:e+dE};x+=G;e+=dE;s0=x;nextRise=0;haz.push(h);pend=h;}
 function step(dE){closeSeg();var h={k:'wall',x:x,x1:x+60,lz0:x,lz1:x+120,e0:e,e1:e+dE};e+=dE;s0=x;nextRise=dE>0?dE:0;if(dE>0)haz.push(h);}
 function obstacle(kind,wd,h){obs.push({kind:kind,x0:x,x1:x+wd,top:e+h,rise:h,base:e,h:h,id:'o'+(uid++)});haz.push({k:'obs',x:x,x1:x+wd,lz0:x+wd,lz1:x+wd+120,e0:e,e1:e});x+=wd;}
 function rock(){obstacle('rock',RI(32,44),RI(22,w>=2?34:29));}
 function stepUp(){var dE=RI(26,48);if(e+dE>110)return false;step(dE);return true;}
 function stepDown(){if(e<24)return false;step(-Math.min(e,RI(26,60)));return true;}
 function gapE(maxG){var dE=0;if(w>=1&&r()<.4){if(e<70&&r()<.6)dE=RI(20,34);else if(e>=24)dE=-Math.min(e,RI(20,40));}gap(dE>0?Math.min(gapSz(maxG),76):gapSz(maxG),dE);}
 x+=RI(470,540);
 var guard=0;
 while(x<target&&guard++<300){
  x+=RI(300-d*130,380-d*170);
  var o=['rock','gap'];
  if(w>=1){o.push('up');if(e>0)o.push('down','down');}
  if(w>=2)o.push('double','gaprock');
  if(w>=3)o.push('log','stump','stump');
  if(w>=4)o.push('island','island');
  if(w>=5)o.push('combo');
  var t=o[Math.floor(r()*o.length)];
  if(t===last&&++rep>=2){t=o[Math.floor(r()*o.length)];rep=0;}else if(t!==last)rep=0;
  last=t;
  if(t==='rock')rock();
  else if(t==='gap')gapE();
  else if(t==='up'){if(!stepUp())rock();}
  else if(t==='down'){if(!stepDown())gapE();}
  else if(t==='double'){rock();x+=RI(135,165);rock();}
  else if(t==='gaprock'){gapE(80);x+=RI(125,150);rock();}
  else if(t==='log')obstacle('log',RI(60,68),RI(22,26));
  else if(t==='stump')obstacle('stump',RI(28,34),RI(40,48));
  else if(t==='island'){gap(gapSz(80),0);x+=RI(66,86);gap(gapSz(80),0);}
  else if(t==='combo'){if(e+30<=110){gap(Math.min(gapSz(76),76),RI(24,36));x+=RI(125,150);rock();}else{stepDown();}}
 }
 x+=330;var fin=x;x+=480;closeSeg();
 var len=x;
 var surf=segs.concat(obs.map(function(q){return {x0:q.x0,x1:q.x1,top:q.top,rise:q.rise,id:q.id};}));
 /* where the stars go: ten of them, spread out; above hazards when one is close, on the path otherwise */
 var stars=[],used={};
 function topAt(px){var b=0,j,q,f=false;for(j=0;j<surf.length;j++){q=surf[j];if(q.x1<px||q.x0>px)continue;if(!f||q.top>b){b=q.top;f=true;}}if(f)return b;var near=1e9,res=0;for(j=0;j<segs.length;j++){q=segs[j];var dd=Math.min(Math.abs(q.x0-px),Math.abs(q.x1-px));if(dd<near){near=dd;res=q.top;}}return res;}
 var a0=720,a1=fin-130;
 for(i=0;i<SPW;i++){
  var sx=a0+(a1-a0)*(i/(SPW-1)),best=-1,bd=1e9,j,h,cx;
  for(j=0;j<haz.length;j++){h=haz[j];if(used[j])continue;cx=(h.x+h.x1)/2;var dd=Math.abs(cx-sx);if(dd<bd){bd=dd;best=j;}}
  if(best>=0&&bd<130){
   h=haz[best];used[best]=1;cx=(h.x+h.x1)/2;
   var tp=h.k==='gap'?Math.max(h.e0,h.e1):(h.k==='obs'?h.e0+(obs.filter(function(q){return q.x0===h.x;})[0]||{h:30}).h:h.e1);
   stars.push({x:Math.round(cx),f:Math.round(tp+(h.k==='obs'?74:84))});
  }else{
   var px=sx;
   for(j=0;j<haz.length;j++){h=haz[j];if(px>h.x-80&&px<h.x1+80)px=h.x1+90;}
   px=Math.min(px,fin-90);
   stars.push({x:Math.round(px),f:Math.round(topAt(px)+44)});
  }
 }
 stars.sort(function(p,q){return p.x-q.x;});
 haz.sort(function(p,q){return p.x-q.x;});
 var L={n:n,len:len,fin:fin,segs:segs,obs:obs,haz:haz,surf:surf,stars:stars,T:themeOf(n)};
 cache[n]=L;return L;
}

/* ---------- the simulation (no drawing in here) ---------- */
function surfUnder(L,x,f,tol){var b=null,a=L.surf,i,q;for(i=0;i<a.length;i++){q=a[i];if(q.x1<x-WH||q.x0>x+WH)continue;if(q.top<=f+tol&&(b===null||q.top>b.top))b=q;}return b;}
function newSim(L,easy){return {L:L,easy:!!easy,x:0,f:0,vf:0,gr:true,v:0,vmax:easy?SPD_E:SPD_N,t:0,coy:0,buf:0,stun:0,bump:0,state:'ready',ft:0,got:0,took:{},help:false,bumps:{},evs:[],sq:0,jt:0,lastTop:0,ap:0,landV:0};}
function press(s){s.buf=BUF;}
/* gentle help (used by the bot in tests, and for little riders who keep bumping or falling): hop at the right moment */
function autoHop(s){
 var L=s.L,i,h,edge,tgt,dist,hopx;
 for(i=0;i<L.haz.length;i++){
  h=L.haz[i];edge=h.k==='gap'?h.x+WH:h.x-FR;
  if(s.x>edge+2)continue;
  if(h.k==='gap'){tgt=h.lz0+Math.min((h.lz1-h.lz0)*.5,50);dist=s.vmax*airT(h.e1-h.e0);}
  else if(h.k==='obs'){tgt=h.x1+50;dist=s.vmax*TJ;}
  else{tgt=h.x+50;dist=s.vmax*airT(h.e1-h.e0);}
  hopx=Math.min(tgt-dist,edge-2);
  if(s.x>=hopx&&s.buf<=0)s.buf=BUF;
  return;
 }
}
function stepSim(s,dt){
 var L=s.L,px=s.x,i,q,c,st=s.state;
 if(st==='done'||st==='dead')return;
 s.t+=dt;
 if(st==='ready'){if(s.t>=.7){s.state=st='run';}}
 if(st==='run'){
  if(s.stun>0){s.stun-=dt;s.v=0;}else s.v=Math.min(s.vmax,s.v+ACC*dt);
  if(s.help&&s.gr&&s.stun<=0)autoHop(s);
 }else if(st==='finish'){s.v=Math.max(0,s.v-s.vmax*dt/1.1);s.ft+=dt;if(s.ft>1.25){s.state='done';s.evs.push('done');return;}}
 else if(st==='fall'){s.v*=Math.pow(.25,dt);s.ft+=dt;}
 s.x+=s.v*dt;s.ap+=s.v*dt;
 /* bumping into the side of something tall */
 if(st==='run'){
  for(i=0;i<L.surf.length;i++){q=L.surf[i];if(q.rise<=0)continue;
   if(px+FR<=q.x0+.5&&s.x+FR>q.x0&&s.x-FR<q.x1&&q.top-s.f>STEP&&s.f>=q.top-q.rise-4){
    s.x=q.x0-FR-9;s.stun=.45;s.bump=.45;s.v=0;s.evs.push('bump');
    c=(s.bumps[q.id]|0)+1;s.bumps[q.id]=c;if(c>=2)s.help=true;
    break;}
  }
 }
 /* jump (with a little grace time before leaving the edge and before landing) */
 if(s.buf>0&&(st==='run'||st==='finish')&&s.stun<=0&&(s.gr||s.coy>0)){s.vf=VJ;s.gr=false;s.coy=0;s.buf=0;s.jt=.14;s.evs.push('jump');}
 if(st==='fall'){
  s.vf-=GRAV*dt;s.f+=s.vf*dt;
  if(s.ft>.95){s.state='dead';s.evs.push('dead');}
  return;
 }
 if(s.gr){
  q=surfUnder(L,s.x,s.f,STEP);
  if(q&&q.top>=s.f-3){s.f=q.top;s.lastTop=q.top;}
  else{s.gr=false;s.vf=0;s.coy=COY;}
 }
 if(!s.gr){
  var pf=s.f;
  s.vf-=GRAV*dt;s.f+=s.vf*dt;
  if(s.coy>0)s.coy-=dt;
  if(s.vf<=0){
   q=surfUnder(L,s.x,pf,.5);
   if(q&&s.f<=q.top){s.f=q.top;s.lastTop=q.top;s.landV=-s.vf;s.vf=0;s.gr=true;s.sq=.18;s.evs.push(s.landV>300?'land':'soft');}
  }
  if(!s.gr&&s.f<-10){s.state=st='fall';s.ft=0;s.evs.push('fall');}
 }
 /* stars */
 for(i=0;i<L.stars.length;i++){if(s.took[i])continue;q=L.stars[i];
  if(Math.abs(q.x-s.x)<34&&Math.abs(q.f-(s.f+46))<44){s.took[i]=1;s.got++;s.evs.push('star');s.lastStar=i;}}
 if(s.state==='run'&&s.x>=L.fin){s.state='finish';s.ft=0;s.evs.push('finish');}
 if(s.sq>0)s.sq=Math.max(0,s.sq-dt);
 if(s.jt>0)s.jt=Math.max(0,s.jt-dt);
 if(s.buf>0)s.buf=Math.max(0,s.buf-dt);
}

/* ---------- view: everything below draws or handles buttons ---------- */
var root=null,cv=null,c=null,raf=0,last=0,hs=[],W=640,H=360,scale=1,dpr=1,gy=259,sim=null,lvl=1,L=null,T=null,paused=false,attempts=0,startTotal=0,camE=0,camX=0;
var parts=[],rings=[],shake=0,sprites={},selN=0,msgTxt='',hintOn=true,needDraw=true,easy=true;
var SPRI=new Image();SPRI.src=SPRITE;
var TREEI=null;
try{document.documentElement.style.setProperty('--sbspr','url('+SPRITE+')');}catch(e){}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}

/* ---------- sound (uses the app's music / sound-effect settings) ---------- */
function actx(){var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state==='suspended'&&A.resume)A.resume();return A;}
function tone(f,d,type,vol,to,delay){if(!S.sfx||S.sv<=0)return;try{var A=actx(),t0=A.currentTime+(delay||0),o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.001,(vol||.2)*S.sv),t0+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+d+.03);}catch(e){}}
var SFX={
 jump:function(){tone(330,.16,'sine',.2,640);},
 land:function(){tone(150,.12,'sine',.26,80);},
 soft:function(){tone(190,.07,'sine',.1,120);},
 star:function(){tone(880,.1,'triangle',.2);tone(1320,.16,'triangle',.2,0,.08);},
 bump:function(){tone(300,.2,'triangle',.22,150);},
 fall:function(){tone(520,.55,'sine',.18,190);},
 win:function(){[523,659,784,1047].forEach(function(n,i){tone(n,.3,'triangle',.2,0,i*.16);});},
 tap:function(){tone(520,.05,'sine',.12);}
};
/* soft skateboard rolling: filtered noise whose volume follows the speed, silent in the air */
var roll=null;
function rollStart(){if(roll)return;try{var A=actx(),len=A.sampleRate,buf=A.createBuffer(1,len,A.sampleRate),d=buf.getChannelData(0),i,lp=0;for(i=0;i<len;i++){lp=(lp+.03*(Math.random()*2-1))/1.03;d[i]=lp*4;}
 var src=A.createBufferSource();src.buffer=buf;src.loop=true;var fl=A.createBiquadFilter();fl.type='lowpass';fl.frequency.value=650;var g=A.createGain();g.gain.value=0;src.connect(fl);fl.connect(g);g.connect(A.destination);src.start();roll={s:src,g:g};}catch(e){roll=null;}}
function rollSet(v){if(!roll)return;try{roll.g.gain.setTargetAtTime(v,G.ac.currentTime,.06);}catch(e){}}
function rollStop(){if(!roll)return;try{roll.g.gain.value=0;roll.s.stop();roll.s.disconnect();roll.g.disconnect();}catch(e){}roll=null;}

/* ---------- drawing helpers: bold black outlines, flat colours, like the book ---------- */
function sprite(key,w,h,fn){var k=key+'|'+w+'|'+h,o=sprites[k];if(o)return o;var sd=scale*dpr,pad=5,cw=Math.ceil(w*sd+pad*2),ch=Math.ceil(h*sd+pad*2),cvs=document.createElement('canvas');cvs.width=cw;cvs.height=ch;var x=cvs.getContext('2d');x.scale(sd,sd);x.translate(pad/sd,pad/sd);x.lineJoin='round';x.lineCap='round';fn(x,w,h);o=sprites[k]={cv:cvs,pad:pad/sd,w:cw/sd,h:ch/sd};return o;}
function put(o,x,y){c.drawImage(o.cv,x-o.pad,y-o.pad,o.w,o.h);}
function blob(x,list,fill,lw){x.lineWidth=lw*2;x.strokeStyle='#000';list.forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,TAU);x.stroke();});x.fillStyle=fill;list.forEach(function(q){x.beginPath();x.arc(q[0],q[1],q[2],0,TAU);x.fill();});}
function pineArt(x,w,h,crown,trunk){
 var cy=h*.7,tw=w*.2;x.lineWidth=3.5;x.strokeStyle='#000';x.fillStyle=trunk;
 x.beginPath();x.moveTo(w*.5-tw*.45,cy-6);x.lineTo(w*.5-tw*.62,h);x.lineTo(w*.5+tw*.62,h);x.lineTo(w*.5+tw*.45,cy-6);x.closePath();x.fill();x.stroke();
 var ch=cy+8,cx=w*.5;
 [[ch*.4,ch,w*.5],[ch*.2,ch*.7,w*.4],[0,ch*.46,w*.28]].forEach(function(t){
  var y0=t[0],y1=t[1],hw=t[2],dy=y1-y0;
  x.fillStyle=crown;x.beginPath();x.moveTo(cx,y0);x.lineTo(cx+hw*.4,y0+dy*.44);x.lineTo(cx+hw*.2,y0+dy*.46);x.lineTo(cx+hw,y1);x.lineTo(cx+hw*.25,y1-dy*.07);x.lineTo(cx-hw*.3,y1-dy*.04);x.lineTo(cx-hw,y1);x.lineTo(cx-hw*.24,y0+dy*.48);x.lineTo(cx-hw*.42,y0+dy*.42);x.closePath();x.fill();x.stroke();});
}
function popArt(x,w,h,crown,trunk){
 var tw=w*.14;x.lineWidth=3.5;x.strokeStyle='#000';x.fillStyle=trunk;
 x.beginPath();x.moveTo(w*.5-tw*.5,h*.5);x.lineTo(w*.5-tw*.8,h);x.lineTo(w*.5+tw*.8,h);x.lineTo(w*.5+tw*.5,h*.5);x.closePath();x.fill();x.stroke();
 blob(x,[[w*.5,h*.3,w*.3],[w*.3,h*.38,w*.22],[w*.7,h*.38,w*.22],[w*.5,h*.2,w*.24]],crown,3.5);
}
var PCOL=['#EE1160','#8B2A8F','#FFE600','#0057A8','#F26B21','#00AEEF'];
function treeSprite(kind,v,h){
 var w=Math.round(h*(kind==='pop'?.62:.58));
 return sprite(kind+v,w,h,function(x,ww,hh){
  if(kind==='pine')pineArt(x,ww,hh,'#006B3F','#96603A');
  else if(kind==='sil')pineArt(x,ww,hh,T.night?'#0e1636':'#5a2208',T.night?'#0a1030':'#3d1805');
  else if(kind==='pop')popArt(x,ww,hh,PCOL[v%PCOL.length],'#9EA0A3');
  else pineArt(x,ww,hh,PCOL[v%PCOL.length],'#9EA0A3');});
}
function house(x,y,w,h,roof,wall){c.lineWidth=3.5;c.strokeStyle='#000';c.lineJoin='round';c.fillStyle=wall;c.fillRect(x-w/2,y-h,w,h);c.strokeRect(x-w/2,y-h,w,h);
 c.fillStyle=roof;c.beginPath();c.moveTo(x-w/2-5,y-h);c.lineTo(x,y-h-w*.5);c.lineTo(x+w/2+5,y-h);c.closePath();c.fill();c.stroke();
 c.fillStyle='#0b1d3a';c.fillRect(x-w*.15,y-h*.45,w*.3,h*.45);c.strokeRect(x-w*.15,y-h*.45,w*.3,h*.45);c.fillRect(x-w*.32,y-h*.82,w*.2,h*.2);}
function star(x,y,r,fill,lw){c.fillStyle=fill;c.strokeStyle='#000';c.lineWidth=lw||3.5;c.lineJoin='round';c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();c.stroke();}
function cloud(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);var l=[[-26,6,13],[-8,-3,18],[14,0,16],[32,7,11]];c.lineWidth=8;c.strokeStyle='#000';l.forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.stroke();});c.fillStyle=col;l.forEach(function(q){c.beginPath();c.arc(q[0],q[1],q[2],0,TAU);c.fill();});c.fillRect(-26,0,58,13);c.restore();}
function hillY(wx,base,amp,k){return base+Math.sin(wx*.0071+k)*amp+Math.sin(wx*.0173+k*2.3)*amp*.45;}
function hillPath(par,base,amp,k,fill,line){
 var step=24,x0=-24,x;c.beginPath();c.moveTo(x0,H+10);
 for(x=x0;x<=W+step;x+=step)c.lineTo(x,hillY(x+camX*par,base,amp,k));
 c.lineTo(W+step,H+10);c.closePath();c.fillStyle=fill;c.fill();c.lineWidth=3;c.strokeStyle=line||'#000';c.lineJoin='round';c.stroke();
}
function rowTrees(par,base,amp,k,kind,hh,gap,seed,onHill,yoff){
 var first=Math.floor((camX*par-60)/gap),last=Math.ceil((camX*par+W+60)/gap),i,r;
 for(i=first;i<=last;i++){
  r=((i*2654435761)>>>0)%1000/1000;var wx=i*gap+r*gap*.6,v=((i*7+seed)%6+6)%6,sh=hh*(.75+((i*13+seed)%5)*.1);
  var sx=wx-camX*par,sy=(onHill?hillY(wx,base,amp,k):base)+(yoff||0);
  var sp=treeSprite(kind,v,Math.round(sh));put(sp,sx-sp.w/2+sp.pad,sy-sp.h+sp.pad+2);
 }
}
function drawSky(){
 var g;
 if(T.sunset){g=c.createRadialGradient(W*.5,H*.7,8,W*.5,H*.7,Math.max(W,H)*.85);g.addColorStop(0,'#FFE600');g.addColorStop(1,'#F58220');c.fillStyle=g;}
 else if(T.sky.length>1){g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,T.sky[0]);g.addColorStop(1,T.sky[1]);c.fillStyle=g;}
 else c.fillStyle=T.sky[0];
 c.fillRect(0,0,W,H);
 if(T.sun){var sx=W*.8,sy=H*.15,r=Math.min(30,H*.09);c.lineWidth=4;c.strokeStyle='#000';c.beginPath();c.arc(sx,sy,r,0,TAU);c.fillStyle='#FFE600';c.fill();c.stroke();}
}
function drawClouds(){
 var off=((camX*.1)%1100+1100)%1100,k,cl=[[160,.14,1],[760,.22,.85]];
 for(k=-1;k<=Math.ceil(W/1100)+1;k++)cl.forEach(function(q){var x=q[0]+k*1100-off;if(x>-80&&x<W+80)cloud(x,H*q[1],q[2],T.cloud);});
}
function drawFar(){
 /* plain on purpose: one soft hill, no trees, houses or cliffs */
 hillPath(.14,H*.62,14,1,T.bands?'#E9F6FF':T.hill,'rgba(0,0,0,.18)');
}
function drawCliffs(){
 var per=800,off=camX*.3,k;
 for(k=Math.floor(off/per)-1;k<=Math.ceil((off+W)/per)+1;k++){
  var bx=k*per+300-off,top=H*.3;
  c.lineWidth=5;c.strokeStyle='#000';c.lineJoin='round';
  c.fillStyle='#00AEEF';c.fillRect(bx-34,top,68,H*.5);
  c.strokeStyle='#fff';c.lineWidth=3;[-18,-4,12,24].forEach(function(dx,i){c.beginPath();c.moveTo(bx+dx,top+8+i*6);c.lineTo(bx+dx,top+H*.3+i*8);c.stroke();});
  c.lineWidth=5;c.strokeStyle='#000';c.fillStyle='#6d6e70';
  [[bx-120,bx-34],[bx+34,bx+120]].forEach(function(p){c.beginPath();c.moveTo(p[0],H*.8);c.lineTo(p[0]+8,top+10);c.quadraticCurveTo((p[0]+p[1])/2,top-12,p[1],top+4);c.lineTo(p[1],H*.8);c.closePath();c.fill();c.stroke();});
 }
}
function drawHouses(){
 var par=.32,cols=[['#EE1160','#00AEEF'],['#FFE600','#EE1160'],['#00AEEF','#8B2A8F'],['#8B2A8F','#FFE600'],['#F26B21','#0057A8'],['#7CC242','#EE1160']];
 var ws=T.houses==='start'?[60,170,270,380,470,580]:[L.fin*par-420,L.fin*par-330,L.fin*par-240,L.fin*par-150,L.fin*par-60];
 ws.forEach(function(wx,i){var X=wx-camX*par;if(X<-60||X>W+60)return;var cc=cols[i%cols.length];house(X,hillY(wx,H*.6,16,2.4)+6,26+(i%3)*8,26+(i%2)*14,cc[0],cc[1]);});
}
function ytop(f){return gy-(f-camE);}
function drawWorld(){
 var i,q,x0,x1,yt,segs=L.segs;
 /* pits first (dark ravine, or water in World 4) */
 for(i=0;i<segs.length-1;i++){var a=segs[i],b=segs[i+1];if(b.x0<=a.x1+.5)continue;
  var lx=a.x1-camX,rx=b.x0-camX;if(rx<-20||lx>W+20)continue;
  var top=Math.max(ytop(a.top),ytop(b.top));
  c.fillStyle=T.pit;c.fillRect(lx,top,rx-lx,H-top+20);
  if(T.water){c.strokeStyle='#fff';c.lineWidth=3;c.lineCap='round';for(var k=0;k<3;k++){var wy=top+22+k*18;c.beginPath();c.moveTo(lx+10,wy);c.lineTo(Math.min(rx-10,lx+34),wy);c.stroke();}}
 }
 for(i=0;i<segs.length;i++){q=segs[i];x0=q.x0-camX;x1=q.x1-camX;if(x1<-10||x0>W+10)continue;yt=ytop(q.top);
  var bandH=Math.max(10,H-yt);
  c.fillStyle='#A7A9AC';c.fillRect(x0,yt,x1-x0,bandH+20);
  c.fillStyle='#C7C8CA';c.fillRect(x0,yt+Math.min(bandH*.55,70),x1-x0,bandH+20);
  c.fillStyle=T.grass;c.fillRect(x0,yt,x1-x0,11);
  c.strokeStyle='#000';c.lineWidth=5;c.lineJoin='round';c.lineCap='round';
  c.beginPath();c.moveTo(x0,H+20);c.lineTo(x0,yt);c.lineTo(x1,yt);c.lineTo(x1,H+20);c.stroke();
  c.lineWidth=3;c.beginPath();c.moveTo(x0+2,yt+11);c.lineTo(x1-2,yt+11);c.stroke();
 }
 /* things to hop over */
 for(i=0;i<L.obs.length;i++){q=L.obs[i];x0=q.x0-camX;x1=q.x1-camX;if(x1<-10||x0>W+10)continue;drawObs(q,x0,x1,ytop(q.base));}
}
function drawObs(o,x0,x1,yb){
 var w=x1-x0,h=o.h;c.lineWidth=4;c.strokeStyle='#000';c.lineJoin='round';
 if(o.kind==='rock'){c.fillStyle='#8E9094';c.beginPath();c.moveTo(x0,yb);c.bezierCurveTo(x0+w*.04,yb-h*1.05,x0+w*.4,yb-h*1.2,x0+w*.58,yb-h);c.bezierCurveTo(x0+w*.82,yb-h*.92,x0+w*.97,yb-h*.4,x1,yb);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#C7C8CA';c.lineWidth=3;c.beginPath();c.moveTo(x0+w*.2,yb-h*.62);c.quadraticCurveTo(x0+w*.3,yb-h*.9,x0+w*.5,yb-h*.9);c.stroke();}
 else if(o.kind==='log'){c.fillStyle='#96603A';c.beginPath();c.rect(x0+h*.3,yb-h,w-h*.3,h);c.fill();c.stroke();
  c.fillStyle='#D9A066';c.beginPath();c.ellipse(x0+h*.3,yb-h/2,h*.3,h/2,0,0,TAU);c.fill();c.stroke();c.lineWidth=2;c.beginPath();c.ellipse(x0+h*.3,yb-h/2,h*.13,h*.22,0,0,TAU);c.stroke();}
 else{c.fillStyle='#96603A';c.beginPath();c.moveTo(x0-3,yb);c.lineTo(x0+3,yb-h*.9);c.lineTo(x1-3,yb-h*.9);c.lineTo(x1+3,yb);c.closePath();c.fill();c.stroke();
  c.fillStyle='#D9A066';c.beginPath();c.ellipse((x0+x1)/2,yb-h*.9,w/2-2,6,0,0,TAU);c.fill();c.stroke();c.lineWidth=2;c.beginPath();c.ellipse((x0+x1)/2,yb-h*.9,w*.2,2.6,0,0,TAU);c.stroke();}
}
function drawFinish(){
 var x=L.fin-camX,yb=ytop(L.segs[L.segs.length-1].top);if(x<-200||x>W+200)return;
 if(T.finTree){
  if(!TREEI){TREEI=new Image();TREEI.src=IMG.tree;}
  if(TREEI.complete&&TREEI.naturalWidth){var th=210,tw=th*TREEI.naturalWidth/TREEI.naturalHeight;c.drawImage(TREEI,x+70,yb-th+4,tw,th);}
 }
 c.strokeStyle='#000';c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(x,yb);c.lineTo(x,yb-112);c.moveTo(x+74,yb);c.lineTo(x+74,yb-112);c.stroke();
 var cols=['#EE1160','#FFE600','#00AEEF','#7CC242','#F26B21'];
 for(var i=0;i<5;i++){c.fillStyle=cols[i];c.lineWidth=3;c.beginPath();c.moveTo(x+4+i*13.6,yb-110);c.lineTo(x+4+i*13.6+13.6,yb-110);c.lineTo(x+4+i*13.6+6.8,yb-86);c.closePath();c.fill();c.stroke();}
 star(x+37,yb-132,15,'#FFE600');
}
function drawStars(){
 var i,q,t=sim.t;for(i=0;i<L.stars.length;i++){if(sim.took[i])continue;q=L.stars[i];var sx=q.x-camX;if(sx<-30||sx>W+30)continue;star(sx,ytop(q.f)+Math.sin(t*2.2+i)*3,15,'#FFE600');}
 rings.forEach(function(r){var k=r.t/.4;c.globalAlpha=1-k;c.strokeStyle='#FFE600';c.lineWidth=5;c.beginPath();c.arc(r.x-camX,ytop(r.f),14+k*28,0,TAU);c.stroke();c.globalAlpha=1;});
}
function stickFrame(){
 var s=sim;if(s.state==='ready')return 0;if(s.state==='fall')return 2;if(s.stun>0)return 0;
 if(!s.gr)return s.vf>120?3:2;
 return Math.floor(s.ap/26)%NF;
}
function drawStick(sx0){
 var s=sim,DH=108,DW=DH*FW/FH,fr=stickFrame(),fy=ytop(s.f),ang=0,sxs=1,sys=1;
 if(!SPRI.complete||!SPRI.naturalWidth)return;
 var below=surfUnder(L,s.x,s.f,.5);
 if(below&&s.state!=='fall'){var hh=s.f-below.top;c.fillStyle='rgba(0,0,0,'+(.2*clamp(1-hh/200,0,1))+')';c.beginPath();c.ellipse(sx0,ytop(below.top)+2,26*clamp(1-hh/260,.3,1),4.5,0,0,TAU);c.fill();}
 if(!s.gr&&s.state!=='fall')ang=-clamp(s.vf/900,-1,1)*.3;
 if(s.state==='fall')ang=s.ft*3.2;
 if(s.stun>0)ang+=Math.sin(s.t*45)*.12*(s.stun/.45);
 if(s.sq>0){var q=s.sq/.18;sys=1-.14*q;sxs=1+.1*q;}
 /* Stick's face glows softly */
 var fx=-.62*DW+FACE[fr][0]*DW,fyy=-(DH*.99-10)+FACE[fr][1]*DH;
 c.save();c.translate(sx0,fy-10);c.rotate(ang);c.scale(sxs,sys);
 var gr=c.createRadialGradient(fx,fyy,4,fx,fyy,T.night?110:46);gr.addColorStop(0,'rgba(255,250,170,'+(T.night?.95:.22)+')');gr.addColorStop(.4,'rgba(255,232,40,'+(T.night?.5:.1)+')');gr.addColorStop(1,'rgba(255,230,0,0)');c.fillStyle=gr;c.beginPath();c.arc(fx,fyy,T.night?110:46,0,TAU);c.fill();
 c.drawImage(SPRI,fr*FW,0,FW,FH,-.62*DW,-(DH*.99-10),DW,DH);
 c.restore();
 return [sx0+fx,fy-10+fyy];
}
function drawParts(){parts.forEach(function(p){c.globalAlpha=clamp(p.l/p.m,0,1)*.9;c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.arc(p.x-camX,ytop(p.f),p.r,0,TAU);c.fill();c.stroke();});c.globalAlpha=1;}
function draw(){
 if(!c||!sim)return;
 var sx0=Math.max(96,W*.27);camX=sim.x-sx0;
 c.setTransform(scale*dpr,0,0,scale*dpr,0,0);
 if(shake>0){c.translate((Math.random()-.5)*shake*6,(Math.random()-.5)*shake*4);}
 drawSky();drawClouds();drawFar();
 /* trees just behind the path */
 drawWorld();drawFinish();
 drawParts();
 if(T.night){
  /* THE DARK LEVEL: the world is pitch dark. Only Stick's bright face lights the area around him.
     Stars are drawn UNDER the darkness, so you find them when his light reaches them. */
  drawStars();
  var fp=faceXY(sx0),pul=Math.sin(sim.t*3)*5,R=(T.lit||300)+pul,g=c.createRadialGradient(fp[0],fp[1],26,fp[0],fp[1],R);
  g.addColorStop(0,'rgba(2,4,14,0)');g.addColorStop(.35,'rgba(2,4,14,'+(T.night*.18).toFixed(3)+')');g.addColorStop(.7,'rgba(2,4,14,'+(T.night*.72).toFixed(3)+')');g.addColorStop(1,'rgba(2,4,14,'+T.night+')');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* the warm yellow light pool from his face: bright core, soft golden bloom, and a patch of light on the ground */
  c.save();c.globalCompositeOperation='lighter';
  var w=c.createRadialGradient(fp[0],fp[1],4,fp[0],fp[1],200+pul);
  w.addColorStop(0,'rgba(255,240,120,.62)');w.addColorStop(.3,'rgba(255,224,60,.30)');w.addColorStop(.65,'rgba(255,205,30,.11)');w.addColorStop(1,'rgba(255,200,0,0)');c.fillStyle=w;c.fillRect(fp[0]-220,fp[1]-220,440,440);
  var gl=ytop(sim.lastTop||0),gg=c.createRadialGradient(fp[0],gl,2,fp[0],gl,150);gg.addColorStop(0,'rgba(255,225,70,.34)');gg.addColorStop(1,'rgba(255,210,40,0)');
  c.save();c.translate(0,gl);c.scale(1,.16);c.translate(0,-gl);c.fillStyle=gg;c.beginPath();c.arc(fp[0],gl,150,0,TAU);c.fill();c.restore();
  for(var sp=0;sp<7;sp++){var sa=sim.t*(.9+sp*.13)+sp*2.4,sr=34+((sp*23)%40)+Math.sin(sim.t*2+sp)*6,spx=fp[0]+Math.cos(sa)*sr,spy=fp[1]+Math.sin(sa)*sr*.8;c.globalAlpha=.35+.45*Math.abs(Math.sin(sim.t*3+sp*1.7));c.fillStyle='#FFF3A0';c.beginPath();c.arc(spx,spy,1.6+(sp%3)*.5,0,TAU);c.fill();}
  c.globalAlpha=1;c.restore();
  /* tiny night-sky twinkles (white, not collectable) */
  c.fillStyle='rgba(255,255,255,.7)';for(var ti=0;ti<14;ti++){var tpx=(ti*97)%W,tpy=(ti*53)%Math.floor(H*.45);c.globalAlpha=.35+.35*Math.abs(Math.sin(sim.t*1.6+ti));c.fillRect(tpx,tpy,2,2);}
  c.globalAlpha=1;
  /* the collectable stars shine through the dark: a golden halo and a clear star, a little dimmer when far from the light, never hidden */
  for(var hi=0;hi<L.stars.length;hi++){if(sim.took[hi])continue;var hq=L.stars[hi],hx=hq.x-camX;if(hx<-40||hx>W+40)continue;
   var hy=ytop(hq.f)+Math.sin(sim.t*2.2+hi)*3,dd=Math.hypot(hx-fp[0],hy-fp[1]),lit=clamp(1-(dd-120)/220,0,1),pl=.75+.25*Math.sin(sim.t*3.2+hi*1.3);
   c.save();c.globalCompositeOperation='lighter';var hg=c.createRadialGradient(hx,hy,2,hx,hy,34);hg.addColorStop(0,'rgba(255,235,90,'+(.5*pl).toFixed(3)+')');hg.addColorStop(1,'rgba(255,220,0,0)');c.fillStyle=hg;c.beginPath();c.arc(hx,hy,34,0,TAU);c.fill();c.restore();
   c.globalAlpha=.7+.3*lit;star(hx,hy,15,'#FFE600');c.globalAlpha=1;}
  c.globalAlpha=1;
 }else drawStars();
 drawStick(sx0);
}
function faceXY(sx0){var DH=108,DW=DH*FW/FH,fr=stickFrame();return [sx0-.62*DW+FACE[fr][0]*DW,ytop(sim.f)-10-(DH*.99-10)+FACE[fr][1]*DH];}

/* ---------- game flow ---------- */
function q(s){return root.querySelector(s);}
function on(t,tg,f,o){tg.addEventListener(t,f,o||false);hs.push([tg,t,f,o||false]);}
function bank(){if(sim.got>(P.st[lvl]|0)){P.st[lvl]=sim.got;save();}}
function hudStars(pop){var n=q('#sb-n');if(n)n.textContent=sim.got;if(pop){var p=q('#sb-sp');if(p){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');}}}
function resize(){
 if(!root||!cv)return;
 var vw=root.clientWidth||innerWidth,vh=root.clientHeight||innerHeight,asp=vw/vh;
 if(asp>=1.15){H=360;scale=vh/H;W=vw/scale;}else{W=440;scale=vw/W;H=vh/scale;}
 dpr=Math.min(2,window.devicePixelRatio||1);
 cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);cv.style.width=vw+'px';cv.style.height=vh+'px';
 gy=Math.round(H*.72);sprites={};needDraw=true;
}
function restart(){
 sim=newSim(L,easy);sim.help=easy&&attempts>=3;camE=0;parts=[];rings=[];shake=0;paused=false;
 var a=q('#sb-pv'),b=q('#sb-win'),t=q('#sb-toast');if(a)a.hidden=true;if(b)b.hidden=true;if(t)t.hidden=true;
 hudStars(false);startTotal=total();last=0;needDraw=true;
 var h=q('#sb-hint');if(h){h.textContent=T.night?'It is dark! Stick\u2019s glowing face lights the way. Find the stars!':'Tap JUMP to hop over things!';h.hidden=!(hintOn&&(lvl<=2||T.night));}
}
function setPause(v){if(!sim||sim.state==='done'||sim.state==='dead')return;var b=q('#sb-win');if(b&&!b.hidden)return;paused=v;q('#sb-pv').hidden=!v;if(v){rollSet(0);var t=q('#sb-ptot');if(t)t.textContent=total();}else last=0;}
function pressJump(){if(!sim||paused)return;press(sim);if(hintOn){hintOn=false;var h=q('#sb-hint');if(h)h.hidden=true;}}
function playLevel(n){selN=n;S.sbl=n;S.sbm='play';render();}
function toMenu(){S.sbm='lv';stopGame();render();}
function events(){
 var ev=sim.evs.splice(0,sim.evs.length),i;
 for(i=0;i<ev.length;i++){var e=ev[i];
  if(e==='jump')SFX.jump();
  else if(e==='land'||e==='soft'){if(e==='land')SFX.land();else SFX.soft();if(e==='land')for(var k=0;k<4;k++)parts.push({x:sim.x-14+k*9,f:sim.f+4,vx:(k-1.5)*14,vf:30+k*6,l:.4,m:.4,r:3.5});}
  else if(e==='star'){SFX.star();bank();hudStars(true);var st=L.stars[sim.lastStar];if(st)rings.push({x:st.x,f:st.f,t:0});}
  else if(e==='bump'){SFX.bump();shake=.35;}
  else if(e==='fall'){SFX.fall();attempts++;bank();var t=q('#sb-toast');if(t){t.hidden=false;}}
  else if(e==='finish'){SFX.win();P.done[lvl]=1;bank();save();}
  else if(e==='done')showWin();
  else if(e==='dead')restart();
 }
}
function starsRow(n){var s='',i;for(i=0;i<SPW;i++)s+='<svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<n?'#FFE600':'#d9d9d9')+'" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';return '<div class="sb-row" role="img" aria-label="'+n+' of '+SPW+' stars">'+s+'</div>';}
function showWin(){
 var n=lvl,now=total(),got=sim.got,nxt=n<NL,op=nxt&&isOpen(n+1),fresh=op&&!(startTotal>=need(n+1));
 var msg=got>=9?'Amazing riding!':got>=6?'Great job!':got>=3?'Nice riding!':'You made it!';
 var allDone=doneCount()>=NL,h='';
 h+='<div class="sb-info"><img class="sb-cheer" src="'+IMG.jump+'" alt="">';
 h+='<h2>'+msg+'</h2><p>Level '+n+' complete!</p>'+starsRow(got)+'<p>'+(got>=SPW?'You found every star!':'You found '+got+' of '+SPW+' stars.')+'</p>';
 h+='<p class="sb-tot">Total stars: <b>'+now+'</b></p>';
 if(allDone&&n===NL)h+='<p class="sb-new">You finished all '+NL+' levels! You are a skateboard star!</p>';
 else if(fresh)h+='<p class="sb-new">New level unlocked: Level '+(n+1)+'!</p>';
 else if(nxt&&!op)h+='<p>Collect '+(need(n+1)-now)+' more star'+(need(n+1)-now===1?'':'s')+' to open Level '+(n+1)+'. Ride again to find more!</p>';
 h+='</div><div class="sb-btns">';
 if(op)h+='<button class="sb-btn" id="sb-next">Next level</button><button class="sb-btn alt" id="sb-again2">Ride again</button>';
 else h+='<button class="sb-btn" id="sb-again2">Ride again</button>';
 h+='<button class="sb-btn alt" id="sb-list2">All levels</button></div>';
 var w=q('#sb-win');w.innerHTML='<div class="sb-modal">'+h+'</div>';w.hidden=false;
 var b=q('#sb-next');if(b)b.onclick=function(){SFX.tap();playLevel(n+1);};
 q('#sb-again2').onclick=function(){SFX.tap();restart();};
 q('#sb-list2').onclick=function(){SFX.tap();selN=op?n+1:n;toMenu();};
 selN=op?n+1:n;
}
function frame(ts){
 raf=requestAnimationFrame(frame);
 if(!sim)return;
 var dt=last?Math.min(.05,(ts-last)/1000):.016;last=ts;
 if(!paused){
  var n=Math.max(1,Math.ceil(dt/.0085)),hh=dt/n,i;
  for(i=0;i<n;i++)stepSim(sim,hh);
  events();
  var target=Math.max(0,sim.lastTop-26);camE+=(target-camE)*Math.min(1,dt*3.2);
  if(shake>0)shake=Math.max(0,shake-dt);
  for(i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx*dt;p.f+=p.vf*dt;p.vf-=60*dt;p.l-=dt;if(p.l<=0)parts.splice(i,1);}
  for(i=rings.length-1;i>=0;i--){rings[i].t+=dt;if(rings[i].t>.4)rings.splice(i,1);}
  rollSet((sim.gr&&sim.state!=='fall'&&sim.state!=='ready'&&sim.v>20&&S.sfx&&S.sv>0)?.06*S.sv*(.6+.4*sim.v/sim.vmax):0);
  draw();
 }else if(needDraw){draw();needDraw=false;}
}
function stop(){
 if(raf){cancelAnimationFrame(raf);raf=0;}
 hs.forEach(function(h){try{h[0].removeEventListener(h[1],h[2],h[3]);}catch(e){}});hs=[];
 rollStop();
 if(root){try{root.innerHTML='';}catch(e){}}
 root=cv=c=null;sim=null;
}
var PAUSE_SVG='<svg viewBox="0 0 24 24" fill="#000" stroke="#000" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
var RESTART_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
var STAR_SVG='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="#FFE600" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
function mount(el,n){
 stop();root=el;if(!root)return;
 n=clamp(n|0||1,1,NL);if(!isOpen(n))n=1;lvl=n;S.sbl=n;L=genLevel(n);T=L.T;easy=S.age==='3-5';
 root.innerHTML='<div class="sb-wrap"><canvas id="sb-cv" aria-label="Stick riding his skateboard, level '+n+'"></canvas>'+
 '<div class="sb-hud"><div class="sb-pill"><span>Level</span><b>'+n+'</b></div><div class="sb-pill sb-sp" id="sb-sp"><span>Stars</span><b>'+STAR_SVG+'<i id="sb-n" style="font-style:normal">0</i>/'+SPW+'</b></div>'+
 '<button class="sb-rb" id="sb-pause" aria-label="Pause">'+PAUSE_SVG+'</button><button class="sb-rb" id="sb-restart" aria-label="Start this level again">'+RESTART_SVG+'</button></div>'+
 '<div class="sb-hint" id="sb-hint" hidden>Tap JUMP to hop over things!</div>'+
 '<button class="sb-jump" id="sb-jump" aria-label="Jump">JUMP</button>'+
 '<div class="sb-toast pop" id="sb-toast" hidden>Oops! Let\u2019s try again</div>'+
 '<div class="sb-veil" id="sb-pv" hidden><div class="sb-modal"><div class="sb-info"><h2>Paused</h2><p>Total stars: <b id="sb-ptot">0</b></p></div><div class="sb-btns"><button class="sb-btn" id="sb-resume">Keep riding</button><button class="sb-btn alt" id="sb-redo">Start this level again</button><button class="sb-btn alt" id="sb-list">All levels</button></div></div></div>'+
 '<div class="sb-veil" id="sb-win" hidden></div></div>';
 cv=q('#sb-cv');c=cv.getContext('2d');
 resize();rollStart();
 var wrap=q('.sb-wrap');
 on('pointerdown',wrap,function(e){if(e.target.closest&&e.target.closest('button,.sb-veil'))return;e.preventDefault();pressJump();});
 on('pointerdown',q('#sb-jump'),function(e){e.preventDefault();e.stopPropagation();pressJump();q('#sb-jump').classList.add('dn');});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){on(t,q('#sb-jump'),function(){q('#sb-jump').classList.remove('dn');});});
 on('contextmenu',wrap,function(e){e.preventDefault();});
 on('touchmove',wrap,function(e){e.preventDefault();},{passive:false});
 q('#sb-pause').onclick=function(){SFX.tap();setPause(true);};
 q('#sb-restart').onclick=function(){SFX.tap();restart();};
 q('#sb-resume').onclick=function(){SFX.tap();setPause(false);};
 q('#sb-redo').onclick=function(){SFX.tap();restart();};
 q('#sb-list').onclick=function(){SFX.tap();selN=lvl;toMenu();};
 on('keydown',document,function(e){
  if(!root)return;var k=e.key;
  if(k===' '||k==='ArrowUp'||k==='w'||k==='W'||k==='Enter'){if(e.target&&e.target.closest&&e.target.closest('button')&&k!==' ')return;e.preventDefault();if(!e.repeat)pressJump();}
  else if(k==='Escape'||k==='p'||k==='P'){setPause(!paused);}
  else if(k==='r'||k==='R'){restart();}
 });
 on('resize',window,function(){resize();});
 on('orientationchange',window,function(){setTimeout(resize,200);});
 attempts=0;hintOn=true;restart();last=0;raf=requestAnimationFrame(frame);
}
function pause(){if(root&&sim)setPause(true);}

/* ---------- level picker ---------- */
function cur(){if(selN&&isOpen(selN))return selN;var i;for(i=1;i<=NL;i++)if(isOpen(i)&&!P.done[i])return i;return NL;}
function select(n){if(n<1||n>NL)return;if(isOpen(n)){selN=n;msgTxt='';}else{var m=need(n)-total();msgTxt='Collect '+m+' more star'+(m===1?'':'s')+' to open Level '+n+'. Play an open level to find some!';}}
function menu(){
 var tot=total(),sel=cur(),h='<div class="sb-menu pop"><div class="sb-head"><div class="sb-rider" role="img" aria-label="Stick riding his skateboard"></div><div class="sb-hcol"><h2>Stick\u2019s Skateboard Adventure</h2><div class="sb-totp">'+STAR_SVG+'<b>'+tot+'</b> stars collected</div><p class="sb-sm">'+doneCount()+' of '+NL+' levels finished</p></div></div>';
 var nx=0,i;for(i=1;i<=NL;i++)if(!isOpen(i)){nx=i;break;}
 if(nx){var m=need(nx)-tot;h+='<p class="sb-sm">Level '+nx+' opens when you have '+need(nx)+' stars. '+m+' to go!</p>';}
 else h+='<p class="sb-sm">Every level is open. Have fun!</p>';
 if(msgTxt)h+='<div class="bubble pop">'+esc(msgTxt)+'</div>';
 var w;
 for(w=0;w<NL/PER;w++){
  h+='<h3 class="wn">World '+(w+1)+': '+WNAMES[w]+'</h3><div class="sb-grid">';
  for(i=w*PER+1;i<=w*PER+PER;i++){
   var ok=isOpen(i),st=stars(i);
   h+='<button class="card sb-t'+(ok?'':' lock')+(i===sel?' sel':'')+(P.done[i]?' fin':'')+'" data-a="sbsel" data-lv="'+i+'"'+(i===sel?' id="sbcur" aria-pressed="true"':' aria-pressed="false"')+' aria-label="Level '+i+(ok?', '+st+' of '+SPW+' stars'+(P.done[i]?', finished':'')+(i===sel?', selected':''):', locked, needs '+need(i)+' stars')+'"><b>'+i+'</b>'+
    (ok?'<span class="sb-ts">'+STAR_SVG+st+'/'+SPW+'</span>':'<span class="sb-ts"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="#777" stroke="#000" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2.5"/></svg>'+need(i)+'</span>')+
    (P.done[i]?'<i class="sb-ck" aria-hidden="true"></i>':'')+(i%PER===0?'<i class="sb-mn" aria-hidden="true" title="Dark level"></i>':'')+'</button>';
  }
  h+='</div>';
 }
 h+='<div class="sb-bar"><div class="sb-sel"><b>Level '+sel+'</b><span>'+WNAMES[worldOf(sel)]+'</span></div><button class="pink sb-play" data-a="sbplay">Play</button></div></div>';
 return h;
}
function reset(){P={st:{},done:{}};selN=0;msgTxt='';}
return {mount:mount,stop:stop,pause:pause,menu:menu,select:select,cur:cur,open:isOpen,total:total,done:doneCount,levels:NL,reset:reset,
 /* used by the app's grown-ups panel and by the tests */
 stars:stars,_t:{genLevel:genLevel,newSim:newSim,stepSim:stepSim,press:press}};
})();
/* ===== BIG FEET'S WATERFALL ADVENTURE: free gameplay, 6 worlds x 5 levels =====
   Replaces the old Big Feet mini-game (Cloud Pass). Same Play games entry, same card, same navigation.
   Self-contained module. It uses the app's S (state), G (audio context holder), IMG, render() and stopGame().
   Progress is saved in localStorage key "stickBigFeet". No accounts, payments or ads.
   Big Feet is drawn from the book picture: his head, hair and arms are cut from the supplied art,
   his legs and enormous feet are drawn live so they can kick. */
var BF=(function(){
var KEY='stickBigFeet',NL=30,PER=5,SPW=10,PERSTAR=3,WW=440,TAU=Math.PI*2;
var WN=['The First Waterfall','Rocky Waters','The Rushing River','The Bigger Waterfall','Waterfall Challenge','Big Feet Champion'];
var UPSRC='data:image/png;base64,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';
var UP=new Image(),PIC={};
UP.onload=function(){mkPics();};
UP.src=UPSRC;
S.bfl=S.bfl||1;

/* ---------- progress: best stars per level are kept, never removed ---------- */
var P={st:{},done:{}};
(function(){try{var v=JSON.parse(localStorage.getItem(KEY));if(v&&typeof v==='object'){var a=v.st||{},b=v.done||{},i,n;for(i=1;i<=NL;i++){n=a[i]|0;if(n>0)P.st[i]=Math.min(SPW,n);if(b[i])P.done[i]=1;}}}catch(e){}})();
function save(){try{localStorage.setItem(KEY,JSON.stringify(P));}catch(e){}}
function stars(n){return P.st[n]|0;}
function total(){var t=0,i;for(i=1;i<=NL;i++)t+=stars(i);return t;}
function doneCount(){var t=0,i;for(i=1;i<=NL;i++)if(P.done[i])t++;return t;}
/* same rule as the skateboard game: every level after the first needs 3 more stars than the one before */
function need(n){return n<=1?0:(n-1)*PERSTAR;}
function isOpen(n){return n>=1&&n<=NL&&total()>=need(n);}
function worldOf(n){return Math.floor((n-1)/PER);}
function clamp(v,a,b){return v<a?a:(v>b?b:v);}

/* ---------- Big Feet, drawn in the book's own units (origin = where his legs meet) ---------- */
function eyeD(x,cx,cy){x.beginPath();x.ellipse(cx,cy,7.4,7.2,0,0,TAU);x.fill();}
function face(x,ex){
 x.save();x.translate(-166,-308);x.fillStyle='#000';x.strokeStyle='#000';x.lineCap='round';x.lineJoin='round';
 eyeD(x,126,121);eyeD(x,174,115.5);
 x.beginPath();x.arc(156.5,154.5,24.5,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(156.5,154.5,13,0,TAU);x.fill();
 x.lineWidth=7;
 if(ex==='kick'){x.beginPath();x.moveTo(108,102);x.lineTo(141,114);x.moveTo(206,96);x.lineTo(170,107);x.stroke();}
 else if(ex==='oops'){x.beginPath();x.moveTo(108,109);x.lineTo(140,97);x.moveTo(206,104);x.lineTo(172,91);x.stroke();}
 else if(ex==='sad'){x.beginPath();x.moveTo(110,106);x.lineTo(141,95);x.moveTo(206,101);x.lineTo(173,88);x.stroke();}
 if(ex==='grin'||ex==='kick'){
  x.fillStyle='#EE1160';x.lineWidth=9;x.beginPath();x.moveTo(121,184);x.quadraticCurveTo(160,248,199,182);x.closePath();x.fill();x.stroke();
 }else if(ex==='oops'){
  x.fillStyle='#fff';x.lineWidth=8;x.beginPath();x.ellipse(160,198,11,13,0,0,TAU);x.fill();x.stroke();
 }else if(ex==='sad'){
  x.lineWidth=12;x.beginPath();x.moveTo(120,206);x.quadraticCurveTo(160,168,200,204);x.stroke();
 }else{
  x.lineWidth=12;x.beginPath();x.moveTo(118,170);x.quadraticCurveTo(160,235,200,168);x.stroke();
 }
 x.restore();
}
function drawBF(x,P){
 var a=P.a,fs=P.fs||1,fo=P.fr||0,lf=P.lift||0,j,s,L=60.5,ex,ey,ox,oy,rr,cr,sr,fx,fy,wob=P.wob||0;
 x.lineCap='round';x.lineJoin='round';x.fillStyle='#000';x.strokeStyle='#000';
 for(j=0;j<2;j++){
  s=j?1:-1;
  ex=s*Math.sin(a)*L;ey=Math.cos(a)*L+lf;
  x.lineWidth=14;x.beginPath();x.moveTo(0,0);x.lineTo(ex,ey);x.stroke();
  ox=s*52*fs;oy=22*fs;rr=s*fo+(j?wob:-wob);cr=Math.cos(rr);sr=Math.sin(rr);
  fx=ex+ox*cr-oy*sr;fy=ey+ox*sr+oy*cr;
  x.beginPath();x.ellipse(fx,fy,69*fs,40*fs,rr,0,TAU);x.fill();
 }
 x.drawImage(UP,-166,-308,310,312);
 face(x,P.ex||'smile');
}
var REST={a:.39,fs:1,fr:0,lift:0};
function mkPics(){
 ['smile','grin','sad'].forEach(function(ex){
  try{var cv=document.createElement('canvas');cv.width=330;cv.height=350;var x=cv.getContext('2d');x.translate(165,250);x.scale(.8,.8);
   drawBF(x,{a:ex==='grin'?.62:.39,fs:ex==='grin'?1.1:1,fr:ex==='grin'?.25:0,lift:0,ex:ex});PIC[ex]=cv.toDataURL('image/png');}catch(e){}
 });
}
function pic(ex){return PIC[ex]||IMG.big;}
/* the kick: pull the feet up, swing them wide and big, bring them back (0 .. 0.5 s) */
var KD=.5;
function kickPose(kt,tm,base){
 var p={a:base.a,fs:1,fr:base.fr,lift:0,ex:'smile',wob:base.wob};
 function e(u){u=clamp(u,0,1);return 1-(1-u)*(1-u)*(1-u);}
 if(kt<0)return p;
 p.ex='kick';
 if(kt<.09){var w=kt/.09;p.a=.39-.19*w;p.fs=1-.05*w;p.lift=-8*w;}
 else if(kt<.30){var s=e((kt-.09)/.21);p.a=.2+.78*s;p.fs=.95+.42*s;p.fr=.62*s;p.lift=-8+30*s;}
 else{var r=clamp((kt-.30)/.2,0,1);p.a=.98-.59*r;p.fs=1.37-.37*r;p.fr=.62*(1-r);p.lift=22*(1-r);if(r>.5)p.ex='smile';}
 return p;
}

/* ---------- levels: the same level every time ---------- */
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function themeOf(n){
 var w=worldOf(n),T={w:w,sky:'#1F57B5',cloud:'#2F7BE0',water:'#00A8EE',deep:'#0092D8',sun:1,night:0,ground:'#FFFFFF',cliff:'#76777A',cliff2:'#5C5D60'};
 if(w===1){T.water='#00A2E8';}
 if(w===2){T.water='#00B2E4';T.deep='#009CCB';T.sky='#0F7BC4';}
 if(w===3){T.sky='#00AEEF';T.cloud='#E8F6FF';T.water='#009FEA';}
 if(w===4){T.sky='#F58220';T.cloud='#FFB347';T.water='#0099E0';}
 if(w===5){T.sky='#14275E';T.cloud='#2B3F86';T.water='#0090D6';T.deep='#007CBD';T.sun=0;T.night=1;T.cliff='#5A5B66';T.cliff2='#44454F';}
 if(n===30){T.sky='#0C1A45';}
 return T;
}
var cache={};
function genLevel(n,easy){
 var key=n+(easy?'e':'n');if(cache[key])return cache[key];
 var r=rng(7000+n*131+(easy?7:0)),w=worldOf(n),d=(n-1)/(NL-1),i,j;
 function R(a,b){return a+(b-a)*r();}
 var D=Math.round(2800+d*3000),vy=(145+d*85)*(easy?.86:1);
 var cw0=300-d*105+(easy?48:0),sp0=335-d*75+(easy?25:0);
 var rows=[],y=560,cx=WW/2;
 while(y<=D-270){rows.push({y:Math.round(y),cx:0,cw:0,items:[],gate:false});y+=sp0+R(-25,25);}
 var nG=n===1?1:(w===0?1:Math.min(5,1+Math.floor(w*.9+r()*1.6)));
 var gset={};
 for(i=0;i<nG;i++){var gi=clamp(Math.round(rows.length*(i+.62)/(nG+.15)),2,rows.length-2);while(gset[gi])gi++;if(gi<rows.length-1)gset[gi]=1;}
 for(i=0;i<rows.length;i++){
  var rw=rows[i],cw=cw0*R(.93,1.07);
  var ms=Math.min(230,150+d*60);
  cx=i===0?WW/2+R(-50,50):clamp(cx+R(-1,1)*ms,cw/2+12,WW-cw/2-12);
  rw.cx=Math.round(cx);rw.cw=Math.round(cw);rw.gate=!!gset[i];
  var cl=rw.cx-rw.cw/2,cr=rw.cx+rw.cw/2,zones=[[10,cl-7],[cr+7,WW-10]];
  zones.forEach(function(z,zi){
   var zw=z[1]-z[0];if(zw<34)return;
   var placed=[];
   if(rw.gate||r()<.58+d*.3+(w>=1?.08:0)){
    var rr=Math.min(R(20,36),zw/2-2);rr=Math.max(rr,13);
    var rx=R(z[0]+rr,z[1]-rr);
    rw.items.push({k:'rock',x:Math.round(rx),y:rw.y+Math.round(R(-14,14)),r:Math.round(rr),sd:Math.floor(r()*99)});placed.push([rx,rr]);
    if(zw>150&&r()<.4+d*.3){
     var tries=0,r2=Math.min(R(18,30),zw/2-2),x2;
     do{x2=R(z[0]+r2,z[1]-r2);tries++;}while(Math.abs(x2-rx)<rr+r2+10&&tries<10);
     if(tries<10)rw.items.push({k:'rock',x:Math.round(x2),y:rw.y+Math.round(R(-60,-30))*(zi?-1:1),r:Math.round(r2),sd:Math.floor(r()*99)});
    }
   }
   if(!rw.gate&&w>=1&&zw>120&&r()<.28+d*.22){
    var len=Math.min(zw-6,R(95,150)),ang=R(-.2,.2),yo=(r()<.5?-1:1)*R(58,82),sl=zw-len-6,mv=null;
    if(w>=3&&r()<.6&&sl>24)mv={ax:Math.min(sl/2-2,38),sp:R(.7,1.25),ph:R(0,TAU)};
    rw.items.push({k:'log',x:Math.round(z[0]+zw/2),y:rw.y+Math.round(yo),len:Math.round(len),ang:ang,mv:mv});
   }
  });
  if(rw.gate){
   var gl=Math.min(rw.cw+54,WW-16);
   rw.items.push({k:'log',x:rw.cx,y:rw.y,len:Math.round(gl),ang:R(-.07,.07),mv:null,gate:true});
  }
 }
 /* currents that nudge Big Feet sideways (never strong, and shown with white streaks) */
 var flows=[];
 if(w>=2){
  var nF=1+Math.floor(d*3.2),fy=900;
  for(i=0;i<nF;i++){var fl=R(480,760);if(fy+fl>D-500)break;flows.push({y0:Math.round(fy),y1:Math.round(fy+fl),f:Math.round((r()<.5?-1:1)*R(55,92)*(.7+d*.6)*(easy?.8:1))});fy+=fl+R(420,700);}
 }
 /* ten stars, along the safe path (never right on top of a row of obstacles) */
 var st=[];
 function pathAt(py){
  var a=null,b=null,k;
  for(k=0;k<rows.length;k++){if(rows[k].y<=py)a=rows[k];if(rows[k].y>py&&!b){b=rows[k];}}
  if(!a)return {cx:b?b.cx:WW/2,cw:b?b.cw:cw0};
  if(!b)return {cx:a.cx,cw:a.cw};
  var t=(py-a.y)/(b.y-a.y);return {cx:a.cx+(b.cx-a.cx)*t,cw:a.cw+(b.cw-a.cw)*t};
 }
 for(i=0;i<SPW;i++){
  var sy=660+(D-520-660)*(i+.5)/SPW;
  for(j=0;j<rows.length;j++){if(Math.abs(sy-rows[j].y)<66){sy=rows[j].y+(j+1<rows.length&&rows[j+1].y-rows[j].y>150?78:-78);}}
  var pa=pathAt(sy),jit=Math.max(0,pa.cw/2-56);
  st.push({x:Math.round(clamp(pa.cx+R(-1,1)*jit,40,WW-40)),y:Math.round(sy)});
 }
 var L={n:n,D:D,vy:vy,rows:rows,flows:flows,stars:st,T:themeOf(n),easy:easy,cw0:cw0};
 cache[key]=L;return L;
}

/* ---------- simulation (no drawing in here) ---------- */
var SPDX=235,HB=42;
function newSim(L){
 var items=[],i,j,rw,it;
 for(i=0;i<L.rows.length;i++){rw=L.rows[i];for(j=0;j<rw.items.length;j++){it=rw.items[j];items.push({k:it.k,bx:it.x,cx:it.x,cy:it.y,r:it.r,len:it.len,ang:it.ang||0,mv:it.mv,sd:it.sd||0,gate:!!it.gate,out:0,kvx:0,kvy:0,kw:0,fade:1,rot:0,row:i});}}
 return {L:L,items:items,x:WW/2,y:0,vx:0,px:0,vy:0,flow:0,state:'ready',t:0,tm:0,got:0,took:{},lives:L.easy?5:3,max:L.easy?5:3,inv:0,stun:0,kt:-1,kcool:0,boost:0,dir:0,kreq:0,evs:[],ft:0,bumps:0,lastStar:-1,kicks:0};
}
function flowAt(L,y){var f=0,k,z;for(k=0;k<L.flows.length;k++){z=L.flows[k];if(y>z.y0-60&&y<z.y1+60){var e=Math.min(1,Math.min(y-z.y0+60,z.y1+60-y)/120);f+=z.f*e;}}return f;}
function segDist(px,py,ax,ay,bx,by){var dx=bx-ax,dy=by-ay,l=dx*dx+dy*dy,t=l?clamp(((px-ax)*dx+(py-ay)*dy)/l,0,1):0,qx=ax+dx*t,qy=ay+dy*t;return Math.hypot(px-qx,py-qy);}
function logEnds(it){var h=it.len/2-12,c=Math.cos(it.ang+it.rot),s=Math.sin(it.ang+it.rot);return [it.cx-c*h,it.cy-s*h,it.cx+c*h,it.cy+s*h];}
function hitItem(it,px,py,pr){
 if(it.k==='rock')return Math.hypot(px-it.cx,py-it.cy)<it.r*.9+pr;
 var e=logEnds(it);return segDist(px,py,e[0],e[1],e[2],e[3])<12+pr;
}
function stepSim(s,dt){
 var L=s.L,st=s.state,i,it,k=L.easy?.84:.94;
 if(st==='done'||st==='over')return;
 s.t+=dt;s.tm+=dt;
 for(i=0;i<s.items.length;i++){it=s.items[i];
  if(it.out){it.cx+=it.kvx*dt;it.cy+=it.kvy*dt;it.rot+=it.kw*dt;it.fade-=dt*1.1;}
  else if(it.mv)it.cx=it.bx+it.mv.ax*Math.sin(s.tm*it.mv.sp+it.mv.ph);
 }
 if(s.inv>0)s.inv=Math.max(0,s.inv-dt);
 if(s.stun>0)s.stun=Math.max(0,s.stun-dt);
 if(s.kcool>0)s.kcool=Math.max(0,s.kcool-dt);
 if(s.boost>0)s.boost=Math.max(0,s.boost-dt);
 if(s.kt>=0){s.kt+=dt;if(s.kt>KD)s.kt=-1;}
 if(st==='ready'){if(s.t>=.9){s.state=st='fall';s.evs.push('go');}else{s.kreq=0;return;}}
 if(st==='fall'){
  var base=L.vy,vT=base*(s.boost>0?1+.85*(s.boost/.45):1)*(s.stun>0?.4:1);
  s.vy+=(vT-s.vy)*Math.min(1,dt*(vT>s.vy?2.6:6));
  s.vx+=(s.dir*SPDX-s.vx)*Math.min(1,dt*8);
  s.flow=flowAt(L,s.y);
  s.px*=Math.pow(.02,dt);
  s.x=clamp(s.x+(s.vx+s.flow*.9+s.px)*dt,HB,WW-HB);
  s.y+=s.vy*dt;
  if(s.kreq&&s.kcool<=0){s.kt=0;s.kcool=KD+.1;s.boost=.45;s.kicks++;s.evs.push('kick');}
  s.kreq=0;
  /* the kick: logs in front of his feet fly away */
  if(s.kt>=.06&&s.kt<=.36){
   for(i=0;i<s.items.length;i++){it=s.items[i];
    if(it.out||it.k!=='log')continue;
    var e=logEnds(it);
    if(Math.max(e[1],e[3])>s.y&&Math.min(e[1],e[3])<s.y+104&&Math.max(e[0],e[2])>s.x-100&&Math.min(e[0],e[2])<s.x+100){
     var sg=it.cx>=s.x?1:-1;it.out=1;it.kvx=sg*(210+Math.abs(it.cx-s.x)*.6);it.kvy=-50;it.kw=sg*3.4;s.evs.push('thud');s.hitLog=it;}
   }
  }
  /* bumps */
  var cs=[[s.x-21,s.y+22,15*k],[s.x+21,s.y+22,15*k],[s.x,s.y+6,12*k]],c,hit;
  for(i=0;i<s.items.length;i++){it=s.items[i];
   if(it.out||Math.abs(it.cy-s.y)>200)continue;
   hit=false;for(c=0;c<3;c++)if(hitItem(it,cs[c][0],cs[c][1],cs[c][2])){hit=true;break;}
   if(!hit)continue;
   var dxs=(s.x>=it.cx?1:-1);
   s.px=dxs*300;
   if(it.k==='log'){it.out=1;it.kvx=-dxs*120;it.kvy=-30;it.kw=-dxs*2.2;}
   if(s.inv<=0){s.lives--;s.inv=1.7;s.stun=.45;s.bumps++;s.evs.push('bump');if(s.lives<=0){s.state=st='dead';s.ft=0;s.evs.push('fail');return;}}
  }
  /* stars */
  for(i=0;i<L.stars.length;i++){if(s.took[i])continue;var q=L.stars[i],ddx=(q.x-s.x)/50,ddy=(q.y-(s.y-8))/74;
   if(ddx*ddx+ddy*ddy<1){s.took[i]=1;s.got++;s.lastStar=i;s.evs.push('star');}}
  if(s.y>=L.D+10){s.state='finish';s.ft=0;s.evs.push('finish');}
 }else if(st==='finish'){
  s.vy+=(55-s.vy)*Math.min(1,dt*3);s.vx*=Math.pow(.05,dt);s.x=clamp(s.x+s.vx*dt,HB,WW-HB);s.y+=s.vy*dt;s.ft+=dt;
  if(s.ft>1.5){s.state='done';s.evs.push('done');}
 }else if(st==='dead'){
  s.vy+=(30-s.vy)*Math.min(1,dt*2);s.vx*=Math.pow(.05,dt);s.y+=s.vy*dt;s.ft+=dt;
  if(s.ft>1.2){s.state='over';s.evs.push('over');}
 }
}

/* ---------- view ---------- */
var root=null,cv=null,c=null,raf=0,last=0,hs=[],W=500,H=700,scale=1,dpr=1,xl=30,sim=null,lvl=1,L=null,T=null,paused=false,started=false,attempts=0,startTotal=0,camY=0,easy=true,hintOn=true,needDraw=true;
var hf=.31,inp={l:0,r:0,kl:0,kr:0},parts=[],rings=[],shake=0,selN=0,msgTxt='',hintT=0;
function q(s){return root.querySelector(s);}
function on(t,tg,f,o){tg.addEventListener(t,f,o||false);hs.push([tg,t,f,o||false]);}

/* ---------- sound: gentle, follows the app's sound-effect setting ---------- */
function actx(){var A=G.ac||(G.ac=new (window.AudioContext||window.webkitAudioContext)());if(A.state==='suspended'&&A.resume)A.resume();return A;}
function tone(f,d,type,vol,to,delay){if(!S.sfx||S.sv<=0)return;try{var A=actx(),t0=A.currentTime+(delay||0),o=A.createOscillator(),g=A.createGain();o.type=type||'sine';o.frequency.setValueAtTime(f,t0);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+d);g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.001,(vol||.2)*S.sv),t0+.015);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(A.destination);o.start(t0);o.stop(t0+d+.03);}catch(e){}}
function noise(d,f0,f1,vol,delay){if(!S.sfx||S.sv<=0)return;try{var A=actx(),t0=A.currentTime+(delay||0),len=Math.max(1,Math.floor(A.sampleRate*d)),b=A.createBuffer(1,len,A.sampleRate),a=b.getChannelData(0),i;for(i=0;i<len;i++)a[i]=Math.random()*2-1;
 var s=A.createBufferSource();s.buffer=b;var fl=A.createBiquadFilter();fl.type='bandpass';fl.Q.value=.9;fl.frequency.setValueAtTime(f0,t0);fl.frequency.exponentialRampToValueAtTime(f1,t0+d);var g=A.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(Math.max(.001,vol*S.sv),t0+d*.25);g.gain.exponentialRampToValueAtTime(.0001,t0+d);s.connect(fl);fl.connect(g);g.connect(A.destination);s.start(t0);}catch(e){}}
var SFX={
 kick:function(){noise(.28,500,1800,.5);tone(260,.18,'sine',.14,520);},
 thud:function(){tone(170,.14,'triangle',.22,90);noise(.2,900,300,.3);},
 star:function(){tone(880,.1,'triangle',.2);tone(1320,.16,'triangle',.2,0,.08);},
 bump:function(){noise(.34,1400,350,.45);tone(240,.2,'sine',.14,130);},
 splash:function(){noise(.7,1600,300,.6);},
 fail:function(){tone(440,.5,'sine',.16,260);tone(330,.6,'sine',.14,200,.18);},
 win:function(){[523,659,784,1047].forEach(function(n,i){tone(n,.3,'triangle',.2,0,i*.16);});},
 tap:function(){tone(520,.05,'sine',.12);}
};
/* a soft, steady waterfall: filtered noise, very quiet */
var amb=null;
function ambStart(){if(amb||!S.sfx||S.sv<=0)return;try{var A=actx(),len=A.sampleRate*2,buf=A.createBuffer(1,len,A.sampleRate),d=buf.getChannelData(0),i,lp=0;for(i=0;i<len;i++){lp=(lp+.12*(Math.random()*2-1))/1.12;d[i]=lp*3.2;}
 var src=A.createBufferSource();src.buffer=buf;src.loop=true;var fl=A.createBiquadFilter();fl.type='lowpass';fl.frequency.value=1100;var g=A.createGain();g.gain.value=0;src.connect(fl);fl.connect(g);g.connect(A.destination);src.start();amb={s:src,g:g};ambSet(.05);}catch(e){amb=null;}}
function ambSet(v){if(!amb)return;try{amb.g.gain.setTargetAtTime(v*S.sv,G.ac.currentTime,.1);}catch(e){}}
function ambStop(){if(!amb)return;try{amb.g.gain.value=0;amb.s.stop();amb.s.disconnect();amb.g.disconnect();}catch(e){}amb=null;}

/* ---------- drawing: bold black outlines, flat colours, like the book ---------- */
function hash(a,b){var h=Math.imul((a|0)*374761393+(b|0)*668265263,1274126177);h=(h^h>>>13)>>>0;return (h%10000)/10000;}
function star(x,y,r,fill,lw){c.fillStyle=fill;c.strokeStyle='#000';c.lineWidth=lw||3.5;c.lineJoin='round';c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.46:r;c.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}c.closePath();c.fill();c.stroke();}
function cloud(x,y,s,col){c.save();c.translate(x,y);c.scale(s,s);var l=[[-26,6,13],[-8,-3,18],[14,0,16],[32,7,11]];c.lineWidth=7;c.strokeStyle='#000';l.forEach(function(p){c.beginPath();c.arc(p[0],p[1],p[2],0,TAU);c.stroke();});c.fillStyle=col;l.forEach(function(p){c.beginPath();c.arc(p[0],p[1],p[2],0,TAU);c.fill();});c.restore();}
function pine(x,y,h,crown,trunk){
 var w=h*.55,tw=w*.2,cy=y-h*.3;
 c.lineWidth=4;c.strokeStyle='#000';c.lineJoin='round';c.fillStyle=trunk;
 c.beginPath();c.moveTo(x-tw*.45,cy);c.lineTo(x-tw*.62,y);c.lineTo(x+tw*.62,y);c.lineTo(x+tw*.45,cy);c.closePath();c.fill();c.stroke();
 var top=y-h,ch=cy-top+8;
 [[.4,1,.5],[.2,.7,.4],[0,.46,.28]].forEach(function(t){
  var y0=top+ch*t[0],y1=top+ch*t[1],hw=w*t[2],dy=y1-y0;
  c.fillStyle=crown;c.beginPath();c.moveTo(x,y0);c.lineTo(x+hw*.4,y0+dy*.44);c.lineTo(x+hw*.2,y0+dy*.46);c.lineTo(x+hw,y1);c.lineTo(x+hw*.25,y1-dy*.07);c.lineTo(x-hw*.3,y1-dy*.04);c.lineTo(x-hw,y1);c.lineTo(x-hw*.24,y0+dy*.48);c.lineTo(x-hw*.42,y0+dy*.42);c.closePath();c.fill();c.stroke();});
}
function rock(x,y,r,sd){
 var n=9,i,pts=[];
 for(i=0;i<n;i++){var a=i*TAU/n+.3,rr=r*(.86+.2*hash(sd,i));pts.push([x+Math.cos(a)*rr,y+Math.sin(a)*rr*.88]);}
 c.lineJoin='round';
 /* white foam where the water splits above the rock */
 c.strokeStyle='#fff';c.lineWidth=3.5;c.lineCap='round';c.beginPath();c.arc(x,y-r*.2,r*1.18,Math.PI*1.12,Math.PI*1.88);c.stroke();
 c.beginPath();c.arc(x,y-r*.2,r*1.4,Math.PI*1.22,Math.PI*1.78);c.stroke();
 c.beginPath();pts.forEach(function(p,j){if(j)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1]);});c.closePath();
 c.fillStyle='#8E8F92';c.fill();c.lineWidth=4.5;c.strokeStyle='#000';c.stroke();
 c.fillStyle='#6D6E71';c.beginPath();c.moveTo(pts[3][0],pts[3][1]);c.lineTo(pts[4][0],pts[4][1]);c.lineTo(pts[5][0],pts[5][1]);c.lineTo(pts[6][0],pts[6][1]);c.quadraticCurveTo(x+r*.1,y+r*.05,pts[3][0],pts[3][1]);c.fill();
 c.lineWidth=3;c.beginPath();c.moveTo(x-r*.35,y-r*.3);c.lineTo(x-r*.05,y-r*.12);c.stroke();
}
function logArt(it){
 var len=it.len,h=13,rot=it.ang+it.rot;
 c.save();c.translate(it.cx,it.cy);c.rotate(rot);c.lineJoin='round';
 if(it.out)c.globalAlpha=clamp(it.fade,0,1);
 /* foam line upstream */
 if(!it.out){c.strokeStyle='#fff';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-len*.4,-h-7);c.quadraticCurveTo(0,-h-13,len*.4,-h-7);c.stroke();}
 c.beginPath();c.moveTo(-len/2+h,-h);c.lineTo(len/2-h,-h);c.arc(len/2-h,0,h,-Math.PI/2,Math.PI/2);c.lineTo(-len/2+h,h);c.arc(-len/2+h,0,h,Math.PI/2,Math.PI*1.5);c.closePath();
 c.fillStyle='#96603A';c.fill();c.lineWidth=4.5;c.strokeStyle='#000';c.stroke();
 c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(-len*.3,-4);c.lineTo(-len*.05,-4);c.moveTo(len*.02,5);c.lineTo(len*.3,5);c.stroke();
 c.fillStyle='#D8A56A';c.beginPath();c.ellipse(len/2-h-2,0,7,h-3,0,0,TAU);c.fill();c.lineWidth=2.5;c.stroke();
 c.beginPath();c.ellipse(len/2-h-2,0,3,5,0,0,TAU);c.stroke();
 c.restore();
}
function sx(wx){return xl+wx;}
function drawWorld(){
 var t=sim?sim.tm:0,top=camY,bot=camY+H,lip=-40,D=L.D,vx0=-xl,vx1=W-xl,i,x,y;
 c.fillStyle=T.sky;c.fillRect(0,0,W,H);
 /* sky, sun and clouds (only seen at the very top of the waterfall) */
 if(top<lip+60){
  var sy0=lip-camY;
  if(T.night){c.fillStyle='#fff';for(i=0;i<40;i++){c.fillRect((i*97)%W,sy0-20-(i*53)%380,2.4,2.4);}}
  if(T.sun){var sxn=W*.72,syn=sy0-150,rr=30;c.lineWidth=4.5;c.strokeStyle='#000';c.lineCap='round';for(i=0;i<14;i++){var a=i*TAU/14;c.beginPath();c.moveTo(sxn+Math.cos(a)*(rr+9),syn+Math.sin(a)*(rr+9));c.lineTo(sxn+Math.cos(a)*(rr+19),syn+Math.sin(a)*(rr+19));c.stroke();}c.beginPath();c.arc(sxn,syn,rr,0,TAU);c.fillStyle='#FFE600';c.fill();c.lineWidth=5;c.stroke();}
  else{c.beginPath();c.arc(W*.72,sy0-150,26,0,TAU);c.fillStyle='#FFF3B0';c.fill();c.lineWidth=4;c.strokeStyle='#000';c.stroke();}
  cloud(W*.2+Math.sin(t*.2)*6,sy0-190,1.1,T.cloud);cloud(W*.45,sy0-95,.8,T.cloud);cloud(W*.9,sy0-250,.9,T.cloud);
 }
 /* the two cliffs, with trees standing on top */
 function cliffX(side,wy){var e=Math.sin(wy*.011+side)*5+Math.sin(wy*.027+side*2)*3;return side<0?xl+e:xl+WW+e;}
 var yA=Math.max(lip,top-30)-camY,yB=Math.min(D+90,bot+30)-camY,step=26;
 [-1,1].forEach(function(sd){
  c.beginPath();
  var edge0=cliffX(sd,Math.max(lip,top-30)),far=sd<0?-60:W+60;
  c.moveTo(far,yA);
  for(y=Math.max(lip,top-30);y<=Math.min(D+90,bot+30);y+=step)c.lineTo(cliffX(sd,y),y-camY);
  c.lineTo(cliffX(sd,Math.min(D+90,bot+30)),yB);c.lineTo(far,yB);c.closePath();
  c.fillStyle=T.cliff;c.fill();
  /* rock cracks and patches on the cliff */
  c.save();c.clip();
  c.strokeStyle=T.cliff2;c.lineWidth=3;c.lineCap='round';c.lineJoin='round';
  var cy0=Math.floor((top-60)/90),cy1=Math.ceil((bot+60)/90),cwid=sd<0?xl:W-(xl+WW),cells=Math.max(1,Math.ceil(cwid/70));
  for(var cyI=cy0;cyI<=cy1;cyI++)for(var cxI=0;cxI<cells;cxI++){
   var hh=hash(cyI*7+sd,cxI+3);if(hh<.45)continue;
   var px=sd<0?xl-12-cxI*70-hash(cxI,cyI)*40:xl+WW+12+cxI*70+hash(cxI,cyI)*40,py=cyI*90+hash(cyI,cxI)*70-camY;
   c.beginPath();c.moveTo(px,py);c.lineTo(px+8*(hh-.7)*8,py+18);c.lineTo(px-6,py+34);c.stroke();
  }
  c.restore();
  c.lineWidth=6.5;c.strokeStyle='#000';c.lineJoin='round';c.beginPath();
  for(y=Math.max(lip,top-30);y<=Math.min(D+90,bot+30);y+=step){var px2=cliffX(sd,y);if(y===Math.max(lip,top-30))c.moveTo(px2,y-camY);else c.lineTo(px2,y-camY);}
  c.stroke();
  /* trees on the cliff top */
  if(top<lip+80){
   var by=lip-camY+6,n2=Math.ceil((sd<0?xl:W-xl-WW)/82)+1;
   for(i=0;i<n2;i++){var tx=sd<0?xl-26-i*82:xl+WW+26+i*82,hgt=96+hash(i,sd+5)*56;
    pine(tx+(hash(i,sd)*14-7),by-(i%2?10:0),hgt*(i?0.9:1),'#0E6B3E','#96603A');}
  }
 });
 /* the water */
 var wy0=Math.max(lip,top-10)-camY,wy1=Math.min(D+120,bot+10)-camY;
 if(wy1>wy0){
  c.save();c.beginPath();
  c.moveTo(cliffX(-1,Math.max(lip,top-10)),wy0);
  for(y=Math.max(lip,top-10);y<=Math.min(D+120,bot+10);y+=step)c.lineTo(cliffX(-1,y),y-camY);
  c.lineTo(cliffX(-1,Math.min(D+120,bot+10)),wy1);c.lineTo(cliffX(1,Math.min(D+120,bot+10)),wy1);
  for(y=Math.min(D+120,bot+10);y>=Math.max(lip,top-10);y-=step)c.lineTo(cliffX(1,y),y-camY);
  c.closePath();c.fillStyle=T.water;c.fill();c.clip();
  /* current bands */
  L.flows.forEach(function(z){var a=z.y0-camY,b=z.y1-camY;if(b<-20||a>H+20)return;c.fillStyle='rgba(255,255,255,.14)';c.fillRect(xl,a,WW,b-a);
   c.strokeStyle='#fff';c.lineWidth=3.5;c.lineCap='round';c.lineJoin='round';
   var dirn=z.f>0?1:-1,per=140,off=(t*40)%per;
   for(var yy=z.y0+off-per;yy<z.y1;yy+=per){for(var xx=0;xx<3;xx++){var ax=xl+60+xx*150+(hash(xx,Math.floor(yy/per))*40),ay=yy-camY+ (xx%2)*60;if(ay<-30||ay>H+30)continue;c.beginPath();c.moveTo(ax-dirn*16,ay-10);c.lineTo(ax+dirn*16,ay);c.lineTo(ax-dirn*16,ay+10);c.stroke();}}
  });
  /* white streaks of falling water */
  c.strokeStyle='#fff';c.lineWidth=3;c.lineCap='round';
  var cell=150,r0=Math.floor((top-120)/cell)-1,r1=Math.ceil((bot+60)/cell);
  for(var ri=r0;ri<=r1;ri++)for(var ci=0;ci<8;ci++){
   var h1=hash(ri,ci);if(h1<.35)continue;
   var wx=ci*(WW/8)+hash(ci,ri+9)*40,wyy=ri*cell+hash(ri+4,ci)*100+((t*55)%cell),ln=44+hash(ci+2,ri)*70;
   c.lineWidth=2.5+hash(ri,ci+7)*2.5;c.globalAlpha=.9;c.beginPath();c.moveTo(xl+wx,wyy-camY-(wyy>(ri+1)*cell?cell:0));c.lineTo(xl+wx,wyy-camY-(wyy>(ri+1)*cell?cell:0)+ln);c.stroke();
  }
  c.globalAlpha=1;
  c.restore();
 }
 /* the lip where the water goes over the edge */
 if(top<lip+30){c.fillStyle=T.water;c.fillRect(xl-4,lip-camY-4,WW+8,10);c.strokeStyle='#000';c.lineWidth=5;c.beginPath();c.moveTo(xl-2,lip-camY+1);c.lineTo(xl+WW+2,lip-camY+1);c.stroke();
  c.strokeStyle='#fff';c.lineWidth=4;c.beginPath();for(x=0;x<=WW;x+=40){c.moveTo(xl+x,lip-camY+8);c.lineTo(xl+x+10,lip-camY+30);}c.stroke();}
 /* the lake and the ground at the bottom */
 if(bot>D+40){
  var gy=D+86-camY;
  c.fillStyle=T.ground;c.fillRect(0,gy,W,H-gy+20);
  c.strokeStyle='#000';c.lineWidth=6;c.beginPath();c.moveTo(-10,gy);c.lineTo(W+10,gy);c.stroke();
  [[-.5,.8],[.45,1.1],[1.4,.9],[2.2,1]].forEach(function(p,k){});
  for(i=0;i<5;i++){var tx2=i%2?xl-40-i*30:xl+WW+40+i*30;pine(tx2,gy+170+i*18,110+i*8,'#0E6B3E','#96603A');}
  var lcx=xl+WW/2,lcy=D+190-camY;
  c.beginPath();c.ellipse(lcx,lcy,WW*.62,170,0,0,TAU);c.fillStyle=T.deep;c.fill();c.lineWidth=6;c.strokeStyle='#000';c.stroke();
  c.strokeStyle='#fff';c.lineWidth=3.5;c.lineCap='round';
  for(i=0;i<6;i++){var rx=lcx-200+i*80+Math.sin(t*1.5+i)*6,ry=lcy+30+(i%3)*34;c.beginPath();c.moveTo(rx,ry);c.quadraticCurveTo(rx+16,ry-8,rx+32,ry);c.stroke();}
 }
 /* foam at the bottom of the fall */
 if(bot>D-60&&top<D+160){
  var fy=D-camY+4;c.lineWidth=5;c.strokeStyle='#000';
  for(i=-1;i<9;i++){var fxx=xl+i*(WW/7)+Math.sin(t*1.6+i)*5,fr=24+hash(i,3)*10+Math.sin(t*2+i*1.3)*2.5;c.beginPath();c.arc(fxx,fy+26,fr,0,TAU);c.fillStyle='#fff';c.fill();c.stroke();}
 }
}
function drawStars(){
 var t=sim.tm,i,q;
 for(i=0;i<L.stars.length;i++){if(sim.took[i])continue;q=L.stars[i];var yy=q.y-camY+Math.sin(t*2.6+i)*4;if(yy<-30||yy>H+30)continue;star(sx(q.x),yy,17,'#FFE600',3.5);}
}
function drawItems(){
 var i,it,yy;
 for(i=0;i<sim.items.length;i++){it=sim.items[i];yy=it.cy-camY;if(yy<-120||yy>H+120||it.fade<=0)continue;
  c.save();c.translate(xl,-camY);
  if(it.k==='rock')rock(it.cx,it.cy,it.r,it.sd);else logArt(it);
  c.restore();}
}
function drawHeroS(){
 var s=sim,hx=sx(s.x),hy=s.y-camY,tm=s.tm,k=.34;
 var base={a:.39+.05*Math.sin(tm*5.2),fr:.07*Math.sin(tm*4.1),wob:.07*Math.sin(tm*4.1+1.5)};
 var pose=kickPose(s.kt,tm,base);
 if(s.state==='finish'){pose.ex='grin';pose.a=.5+.08*Math.sin(tm*8);}
 else if(s.state==='dead'){pose.ex='sad';}
 else if(s.stun>0||s.inv>1.2)pose.ex='oops';
 else if(s.state!=='ready'&&pose.ex==='smile'&&s.boost<=0&&((tm*10|0)%2===0)&&false)pose.ex='grin';
 var bob=Math.sin(tm*3)*3,tilt=clamp((s.vx+s.px*.4)/SPDX,-1,1)*.13;
 if(s.state==='dead')tilt=Math.sin(s.ft*3)*.35;
 if(s.inv>0&&s.state==='fall'&&((s.inv*12|0)%2))c.globalAlpha=.45;
 c.save();c.translate(hx,hy+bob);c.rotate(tilt);c.scale(k,k);
 /* a soft white splash under the big feet while he is floating */
 drawBF(c,pose);
 c.restore();c.globalAlpha=1;
 /* whoosh lines while kicking */
 if(s.kt>=.06&&s.kt<=.36){
  c.strokeStyle='#fff';c.lineWidth=4;c.lineCap='round';
  var a2=(s.kt-.06)/.3;
  [-1,1].forEach(function(sg){c.beginPath();c.arc(hx+sg*36,hy+28+bob,30+a2*34,sg<0?Math.PI*.55:Math.PI*.05,sg<0?Math.PI*.95:Math.PI*.45);c.globalAlpha=1-a2*.8;c.stroke();});
  c.globalAlpha=1;
 }
}
function drawParts(){
 var i,p;
 for(i=0;i<parts.length;i++){p=parts[i];c.globalAlpha=clamp(p.l/p.m,0,1);c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.arc(sx(p.x),p.y-camY,p.r,0,TAU);c.fill();c.stroke();}
 c.globalAlpha=1;
 for(i=0;i<rings.length;i++){p=rings[i];var a=p.t/.45;c.globalAlpha=1-a;c.strokeStyle='#FFE600';c.lineWidth=5;c.beginPath();c.arc(sx(p.x),p.y-camY,18+a*34,0,TAU);c.stroke();c.strokeStyle='#000';c.lineWidth=1.5;c.beginPath();c.arc(sx(p.x),p.y-camY,22+a*34,0,TAU);c.stroke();}
 c.globalAlpha=1;
}
function draw(){
 if(!c||!sim)return;
 var s=sim,hs0=H*hf;
 camY=s.y-hs0;
 c.setTransform(dpr*scale,0,0,dpr*scale,0,0);
 var sh=shake>0?(Math.random()-.5)*7*shake:0;
 c.save();c.translate(sh,0);
 drawWorld();drawStars();drawItems();drawHeroS();drawParts();
 c.restore();
}
function hudStars(pop){var n=q('#bf-n');if(n)n.textContent=sim.got;if(pop){var p=q('#bf-sp');if(p){p.classList.remove('pop');void p.offsetWidth;p.classList.add('pop');}}}
var HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 13z" fill="#EE1160" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/></svg>';
var HEARTX='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 13z" fill="#d9d9d9" stroke="#000" stroke-width="2.2" stroke-linejoin="round"/></svg>';
function hudHearts(){var e=q('#bf-hp'),h='',i;if(!e)return;for(i=0;i<sim.max;i++)h+=i<sim.lives?HEART:HEARTX;e.innerHTML=h;e.setAttribute('aria-label',sim.lives+' of '+sim.max+' hearts left');}
function resize(){
 if(!root||!cv)return;
 var vw=root.clientWidth||innerWidth,vh=root.clientHeight||innerHeight,asp=vw/vh;
 if(asp>=1.1){H=560;scale=vh/H;W=vw/scale;hf=.43;}else{W=WW+64;scale=vw/W;H=vh/scale;hf=.31;}
 xl=(W-WW)/2;
 dpr=Math.min(2,window.devicePixelRatio||1);
 cv.width=Math.round(vw*dpr);cv.height=Math.round(vh*dpr);cv.style.width=vw+'px';cv.style.height=vh+'px';
 needDraw=true;
}
function showMsg(t,ms){var e=q('#bf-hint');if(!e)return;if(!t){e.hidden=true;return;}e.textContent=t;e.hidden=false;hintT=ms||3;}
function restart(first){
 sim=newSim(L);camY=-H*hf;parts=[];rings=[];shake=0;paused=false;inp.l=inp.r=inp.kl=inp.kr=0;
 ['#bf-pv','#bf-win','#bf-toast'].forEach(function(id){var e=q(id);if(e)e.hidden=true;});
 hudStars(false);hudHearts();startTotal=total();last=0;needDraw=true;
 if(lvl===1&&hintOn)showMsg('Press LEFT and RIGHT to steer Big Feet!',4.5);else showMsg('');
 if(!first){}
}
function setPause(v){if(!sim||sim.state==='done'||sim.state==='over'||sim.state==='dead'||!started)return;var b=q('#bf-win');if(b&&!b.hidden)return;paused=v;q('#bf-pv').hidden=!v;if(v){ambSet(0);var t=q('#bf-ptot');if(t)t.textContent=total();}else{ambSet(.05);last=0;}}
function playLevel(n){selN=n;S.bfl=n;S.gm='play';render();}
function toMenu(){S.gm='lv';stopGame();render();}
function bank(){if(sim.got>(P.st[lvl]|0))P.st[lvl]=Math.min(SPW,sim.got);save();}
function pressKick(){if(!sim||paused||!started)return;sim.kreq=1;}
function events(){
 var ev=sim.evs.splice(0,sim.evs.length),i,k;
 for(i=0;i<ev.length;i++){var e=ev[i];
  if(e==='kick'){SFX.kick();hintOn=false;for(k=0;k<5;k++)parts.push({x:sim.x-24+k*12,y:sim.y+30,vx:(k-2)*38,vy:30+k*9,l:.45,m:.45,r:3.5});}
  else if(e==='thud'){SFX.thud();var lg=sim.hitLog;if(lg){for(k=0;k<6;k++)parts.push({x:lg.cx,y:lg.cy,vx:(k-2.5)*40,vy:-10-k*8,l:.5,m:.5,r:3.5});}}
  else if(e==='star'){SFX.star();bank();hudStars(true);var st=L.stars[sim.lastStar];if(st)rings.push({x:st.x,y:st.y,t:0});}
  else if(e==='bump'){SFX.bump();shake=.35;hudHearts();for(k=0;k<7;k++)parts.push({x:sim.x-20+k*7,y:sim.y+28,vx:(k-3)*34,vy:-30-k*5,l:.55,m:.55,r:3.5});}
  else if(e==='fail'){SFX.fail();attempts++;}
  else if(e==='finish'){SFX.splash();setTimeout(function(){if(sim&&sim.state!=='fall')SFX.win();},500);P.done[lvl]=1;bank();save();for(k=0;k<14;k++)parts.push({x:sim.x-60+k*9,y:L.D+14,vx:(k-7)*26,vy:-70-(k%4)*28,l:.9,m:.9,r:4});}
  else if(e==='done')showWin();
  else if(e==='over')showFail();
  else if(e==='go'){showMsg('');}
 }
}
function starsRow(n){var s='',i;for(i=0;i<SPW;i++)s+='<svg viewBox="-12 -12 24 24" width="22" height="22" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<n?'#FFE600':'#d9d9d9')+'" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';return '<div class="sb-row" role="img" aria-label="'+n+' of '+SPW+' stars">'+s+'</div>';}
function showWin(){
 var n=lvl,now=total(),got=sim.got,nxt=n<NL,op=nxt&&isOpen(n+1),fresh=op&&!(startTotal>=need(n+1));
 var msg=got>=9?'Amazing floating!':got>=6?'Great job!':got>=3?'Splashing good!':'You made it!';
 var allDone=doneCount()>=NL,h='';
 h+='<div class="sb-info"><img class="bf-cheer" src="'+pic('grin')+'" alt="">';
 h+='<h2>'+msg+'</h2><p>Level '+n+' complete!</p>'+starsRow(got)+'<p>'+(got>=SPW?'You found every star!':'You found '+got+' of '+SPW+' stars.')+'</p>';
 h+='<p class="sb-tot">Total stars: <b>'+now+'</b></p>';
 if(allDone&&n===NL)h+='<p class="sb-new">You finished all '+NL+' levels! You are a Big Feet champion!</p>';
 else if(fresh)h+='<p class="sb-new">New level unlocked: Level '+(n+1)+'!</p>';
 else if(nxt&&!op)h+='<p>Collect '+(need(n+1)-now)+' more star'+(need(n+1)-now===1?'':'s')+' to open Level '+(n+1)+'. Float again to find more!</p>';
 h+='</div><div class="sb-btns">';
 if(op)h+='<button class="sb-btn" id="bf-next">Next level</button><button class="sb-btn alt" id="bf-again2">Float again</button>';
 else h+='<button class="sb-btn" id="bf-again2">Float again</button>';
 h+='<button class="sb-btn alt" id="bf-list2">All levels</button></div>';
 var w=q('#bf-win');w.innerHTML='<div class="sb-modal">'+h+'</div>';w.hidden=false;
 var b=q('#bf-next');if(b)b.onclick=function(){SFX.tap();playLevel(n+1);};
 q('#bf-again2').onclick=function(){SFX.tap();restart();};
 q('#bf-list2').onclick=function(){SFX.tap();selN=op?n+1:n;toMenu();};
 selN=op?n+1:n;
}
function showFail(){
 var h='<div class="sb-info"><img class="bf-cheer" src="'+pic('sad')+'" alt=""><h2>Oh no! Splash!</h2><p>Big Feet bumped too many times on Level '+lvl+'.</p><p>'+(sim.got?'You kept '+sim.got+' star'+(sim.got===1?'':'s')+'!':'Try again. You can do it!')+'</p><p class="sb-tot">Total stars: <b>'+total()+'</b></p></div><div class="sb-btns"><button class="sb-btn" id="bf-retry">Try again</button><button class="sb-btn alt" id="bf-list3">All levels</button></div>';
 var w=q('#bf-win');w.innerHTML='<div class="sb-modal">'+h+'</div>';w.hidden=false;
 q('#bf-retry').onclick=function(){SFX.tap();restart();};
 q('#bf-list3').onclick=function(){SFX.tap();selN=lvl;toMenu();};
}
function frame(ts){
 raf=requestAnimationFrame(frame);
 if(!sim)return;
 var dt=last?Math.min(.05,(ts-last)/1000):.016;last=ts;
 if(!paused&&started){
  sim.dir=(inp.l||inp.kl?-1:0)+(inp.r||inp.kr?1:0);
  var n=Math.max(1,Math.ceil(dt/.01)),hh=dt/n,i;
  for(i=0;i<n;i++)stepSim(sim,hh);
  events();
  if(shake>0)shake=Math.max(0,shake-dt);
  for(i=parts.length-1;i>=0;i--){var p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=260*dt;p.l-=dt;if(p.l<=0)parts.splice(i,1);}
  for(i=rings.length-1;i>=0;i--){rings[i].t+=dt;if(rings[i].t>.45)rings.splice(i,1);}
  if(sim.state==='fall'&&parts.length<18&&Math.random()<dt*7)parts.push({x:sim.x+(Math.random()-.5)*60,y:sim.y+34,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,l:.5,m:.5,r:2.6});
  if(hintT>0){hintT-=dt;if(hintT<=0)showMsg('');}
  if(lvl===1&&sim.state==='fall'&&hintOn){
   var gr=L.rows.filter(function(r){return r.gate;})[0];
   if(gr&&gr.y-sim.y<330&&gr.y-sim.y>-40)showMsg('A log! Press KICK!',2);
  }
  draw();
 }else if(needDraw||!started){draw();needDraw=false;}
}
function stop(){
 if(raf){cancelAnimationFrame(raf);raf=0;}
 hs.forEach(function(h){try{h[0].removeEventListener(h[1],h[2],h[3]);}catch(e){}});hs=[];
 ambStop();
 if(root){try{root.innerHTML='';}catch(e){}}
 root=cv=c=null;sim=null;started=false;
}
var PAUSE_SVG='<svg viewBox="0 0 24 24" fill="#000" stroke="#000" stroke-width="2.5" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
var RESTART_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
var STAR_SVG='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="#FFE600" stroke="#000" stroke-width="2" stroke-linejoin="round"/></svg>';
var ARR_L='<svg viewBox="0 0 24 24" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M16 3L6 12l10 9z"/></svg>';
var ARR_R='<svg viewBox="0 0 24 24" fill="#000" stroke="#000" stroke-width="3" stroke-linejoin="round" aria-hidden="true"><path d="M8 3l10 9-10 9z"/></svg>';
var FOOT_SVG='<svg viewBox="0 0 64 44" aria-hidden="true"><path d="M24 3v22" stroke="#000" stroke-width="9" stroke-linecap="round"/><ellipse cx="36" cy="31" rx="25" ry="11" fill="#000" stroke="#fff" stroke-width="2"/><path d="M3 18h9M2 27h10M5 35h8" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/></svg>';
function holdBtn(el,key){
 function dn(e){e.preventDefault();e.stopPropagation();try{el.setPointerCapture(e.pointerId);}catch(_){}inp[key]=1;el.classList.add('dn');actx();}
 function up(){inp[key]=0;el.classList.remove('dn');}
 on('pointerdown',el,dn);
 ['pointerup','pointercancel','lostpointercapture','pointerleave'].forEach(function(t){on(t,el,up);});
}
function mount(el,n){
 stop();root=el;if(!root)return;
 n=clamp(n|0||1,1,NL);if(!isOpen(n))n=1;lvl=n;S.bfl=n;easy=S.age==='3-5';L=genLevel(n,easy);T=L.T;
 root.innerHTML='<div class="sb-wrap bf-wrap"><canvas id="bf-cv" aria-label="Big Feet floating down the waterfall, level '+n+'"></canvas>'+
 '<div class="sb-hud"><div class="sb-pill"><span>Level</span><b>'+n+'</b></div><div class="sb-pill sb-sp" id="bf-sp"><span>Stars</span><b>'+STAR_SVG+'<i id="bf-n" style="font-style:normal">0</i>/'+SPW+'</b></div><div class="sb-pill bf-hpill"><b id="bf-hp"></b></div>'+
 '<button class="sb-rb" id="bf-pause" aria-label="Pause">'+PAUSE_SVG+'</button><button class="sb-rb" id="bf-restart" aria-label="Start this level again">'+RESTART_SVG+'</button></div>'+
 '<div class="bf-title">Big Feet’s Waterfall Adventure</div>'+
 '<div class="sb-hint" id="bf-hint" hidden></div>'+
 '<div class="bf-ctl"><div class="bf-pad"><button class="bf-b" id="bf-left" aria-label="Move left">'+ARR_L+'</button><button class="bf-b" id="bf-right" aria-label="Move right">'+ARR_R+'</button></div>'+
 '<button class="bf-b bf-kick" id="bf-kick" aria-label="Kick">'+FOOT_SVG+'<span>KICK</span></button></div>'+
 '<div class="sb-toast pop" id="bf-toast" hidden></div>'+
 '<div class="sb-veil" id="bf-pv" hidden><div class="sb-modal"><div class="sb-info"><h2>Paused</h2><p>Total stars: <b id="bf-ptot">0</b></p></div><div class="sb-btns"><button class="sb-btn" id="bf-resume">Keep floating</button><button class="sb-btn alt" id="bf-redo">Start this level again</button><button class="sb-btn alt" id="bf-list">All levels</button></div></div></div>'+
 '<div class="sb-veil" id="bf-win" hidden></div>'+
 '<div class="sb-veil" id="bf-start"><div class="sb-modal"><div class="sb-info"><img class="bf-cheer" src="'+pic('smile')+'" alt=""><h2>Big Feet’s Waterfall Adventure</h2><p><b>Level '+n+'</b> &middot; '+WN[worldOf(n)]+'</p><p class="bf-how">Steer with LEFT and RIGHT. Use KICK to boost and to kick logs away. Collect the stars!</p></div><div class="sb-btns"><button class="sb-btn" id="bf-go">Let’s go!</button><button class="sb-btn alt" id="bf-list0">All levels</button></div></div></div></div>';
 cv=q('#bf-cv');c=cv.getContext('2d');
 resize();started=false;
 var wrap=q('.bf-wrap');
 holdBtn(q('#bf-left'),'l');holdBtn(q('#bf-right'),'r');
 on('pointerdown',q('#bf-kick'),function(e){e.preventDefault();e.stopPropagation();var b=q('#bf-kick');b.classList.add('dn');pressKick();});
 ['pointerup','pointercancel','pointerleave'].forEach(function(t){on(t,q('#bf-kick'),function(){q('#bf-kick').classList.remove('dn');});});
 on('contextmenu',wrap,function(e){e.preventDefault();});
 on('touchmove',wrap,function(e){e.preventDefault();},{passive:false});
 q('#bf-pause').onclick=function(){SFX.tap();setPause(true);};
 q('#bf-restart').onclick=function(){SFX.tap();restart();};
 q('#bf-resume').onclick=function(){SFX.tap();setPause(false);};
 q('#bf-redo').onclick=function(){SFX.tap();restart();};
 q('#bf-list').onclick=function(){SFX.tap();selN=lvl;toMenu();};
 q('#bf-list0').onclick=function(){SFX.tap();selN=lvl;toMenu();};
 q('#bf-go').onclick=function(){SFX.tap();q('#bf-start').hidden=true;started=true;ambStart();ambSet(.05);last=0;};
 on('keydown',document,function(e){
  if(!root)return;var k=e.key;
  if(k==='ArrowLeft'||k==='a'||k==='A'){inp.kl=1;e.preventDefault();}
  else if(k==='ArrowRight'||k==='d'||k==='D'){inp.kr=1;e.preventDefault();}
  else if(k===' '||k==='ArrowDown'||k==='ArrowUp'||k==='k'||k==='K'||k==='Enter'){if(e.target&&e.target.closest&&e.target.closest('button')&&k!==' ')return;if(e.target&&e.target.closest&&e.target.closest('button'))return;e.preventDefault();if(!e.repeat)pressKick();}
  else if(k==='Escape'||k==='p'||k==='P'){setPause(!paused);}
  else if(k==='r'||k==='R'){restart();}
 });
 on('keyup',document,function(e){var k=e.key;if(k==='ArrowLeft'||k==='a'||k==='A')inp.kl=0;else if(k==='ArrowRight'||k==='d'||k==='D')inp.kr=0;});
 on('blur',window,function(){inp.l=inp.r=inp.kl=inp.kr=0;});
 on('resize',window,function(){resize();});
 on('orientationchange',window,function(){setTimeout(resize,200);});
 attempts=0;hintOn=true;restart(true);last=0;raf=requestAnimationFrame(frame);
}
function pause(){if(root&&sim)setPause(true);}

/* ---------- level picker ---------- */
function cur(){if(selN&&isOpen(selN))return selN;var i;for(i=1;i<=NL;i++)if(isOpen(i)&&!P.done[i])return i;return NL;}
function select(n){if(n<1||n>NL)return;if(isOpen(n)){selN=n;msgTxt='';}else{var m=need(n)-total();msgTxt='Collect '+m+' more star'+(m===1?'':'s')+' to open Level '+n+'. Play an open level to find some!';}}
function menu(){
 var tot=total(),sel=cur(),h='<div class="sb-menu pop"><div class="sb-head"><img class="bf-pic" src="'+pic('smile')+'" alt="Big Feet with his enormous feet"><div class="sb-hcol"><h2>Big Feet’s Waterfall Adventure</h2><div class="sb-totp">'+STAR_SVG+'<b>'+tot+'</b> stars collected</div><p class="sb-sm">'+doneCount()+' of '+NL+' levels finished</p></div></div>';
 var nx=0,i;for(i=1;i<=NL;i++)if(!isOpen(i)){nx=i;break;}
 if(nx){var m=need(nx)-tot;h+='<p class="sb-sm">Level '+nx+' opens when you have '+need(nx)+' stars. '+m+' to go!</p>';}
 else h+='<p class="sb-sm">Every level is open. Have fun!</p>';
 if(msgTxt)h+='<div class="bubble pop">'+esc(msgTxt)+'</div>';
 var w;
 for(w=0;w<NL/PER;w++){
  h+='<h3 class="wn">World '+(w+1)+': '+WN[w]+'</h3><div class="sb-grid">';
  for(i=w*PER+1;i<=w*PER+PER;i++){
   var ok=isOpen(i),st=stars(i);
   h+='<button class="card sb-t'+(ok?'':' lock')+(i===sel?' sel':'')+(P.done[i]?' fin':'')+'" data-a="bfsel" data-lv="'+i+'"'+(i===sel?' id="bfcur" aria-pressed="true"':' aria-pressed="false"')+' aria-label="Level '+i+(ok?', '+st+' of '+SPW+' stars'+(P.done[i]?', finished':'')+(i===sel?', selected':''):', locked, needs '+need(i)+' stars')+'"><b>'+i+'</b>'+
    (ok?'<span class="sb-ts">'+STAR_SVG+st+'/'+SPW+'</span>':'<span class="sb-ts"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="#777" stroke="#000" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2.5"/></svg>'+need(i)+'</span>')+
    (P.done[i]?'<i class="sb-ck" aria-hidden="true"></i>':'')+'</button>';
  }
  h+='</div>';
 }
 h+='<div class="sb-bar"><div class="sb-sel"><b>Level '+sel+'</b><span>'+WN[worldOf(sel)]+'</span></div><button class="pink sb-play" data-a="bfplay">Play</button></div></div>';
 return h;
}
function reset(){P={st:{},done:{}};selN=0;msgTxt='';}
return {mount:mount,stop:stop,pause:pause,menu:menu,select:select,cur:cur,open:isOpen,total:total,done:doneCount,levels:NL,reset:reset,stars:stars,
 _t:{genLevel:genLevel,newSim:newSim,stepSim:stepSim,WW:WW}};
})();


function initGame(){stopGame();var cv=document.getElementById('gc');if(!cv)return;var c=cv.getContext('2d'),W=800,H=450,I2={};
['stick','big','stretch','twig','wags','jump','monster','cluster','mon0','mon1'].forEach(function(k){var i=new Image();i.src=IMG[k];I2[k]=i;});
function spr(k,x,y,hh){var i=typeof k==='string'?I2[k]:k;if(i.complete===false)return;var w=i.width/i.height*hh;c.drawImage(i,x-w/2,y-hh,w,hh);}
function tx(s,x,y,sz,al){c.font='700 '+sz+'px Advert,Trebuchet MS,sans-serif';c.textAlign=al||'left';c.lineWidth=8;c.strokeStyle='#000';c.lineJoin='round';c.strokeText(s,x,y);c.fillStyle='#fff';c.fillText(s,x,y);}
function B(bx,by,col,s){c.save();c.translate(bx,by);c.scale(s,s);c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.ellipse(0,0,20,26,0,0,7);c.fill();c.stroke();c.beginPath();c.arc(0,2,6,0,7);c.stroke();c.beginPath();c.arc(0,8,10,.2,Math.PI-.2);c.stroke();c.fillStyle='#000';c.fillRect(-9,-12,4,4);c.fillRect(6,-12,4,4);c.restore();}
var g=GAMES[S.ci](c,{spr:spr,tx:tx,B:B,beep:beep,IM2:I2},S.lv),fw=0,el=0,last=0;
function ps(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*H/r.height];}
cv.addEventListener('pointerdown',function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}var q=ps(e);g.down(q[0],q[1]);});
cv.addEventListener('pointermove',function(e){var q=ps(e);if(g.move)g.move(q[0],q[1]);});
['pointerup','pointercancel'].forEach(function(n){cv.addEventListener(n,function(){if(g.up)g.up();});});
function frame(ts){G.raf=requestAnimationFrame(frame);var k=Math.min(2,(ts-(last||ts))/16.67);last=ts;g.u(k);if(S.age==='5-7'){el+=k;if(el>=2100&&!g.win){g.win=1;if(g.up)g.up();}}g.d();if(S.age==='5-7'){c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=3;c.fillRect(0,438,800,12);c.fillStyle='#FFE600';c.fillRect(0,438,800*Math.max(0,1-el/2100),12);}tx('Level '+S.lv,790,425,22,'right');if(g.win){fw+=k;if(fw>90){stopGame();var r=(g.score||0)/(g.max||1);G.st=r>=.85?3:(r>=.5?2:1);{var pk0=S.prog[S.ci]=S.prog[S.ci]||{};pk0[S.lv]=Math.max(pk0[S.lv]||0,G.st);saveP();S.gm='win';}
 render();}}}
G.raf=requestAnimationFrame(frame);}
var CARDS=['Hey!!!|Stretch can stretch his arms and legs really far. What’s one thing that you’re good at?','Pretend to sneeze really loud 3 times.|Ah...chooo!','The Monster from The North likes having big teeth!|What do you like most about yourself?','Say, “I am so cool.”|Really loud!','The Wishing Tree!|If you had three wishes, what would they be?','You’re kind.|Have everyone wave to you. Wave back at them!','Stand up for 60 seconds.|Everyone continues to play while you stand.','What’s your favorite thing to do in the whole wide world?|Why is that?','The Stick Giraffe likes to eat blueberries.|What’s your favorite fruit? Now pretend you’re eating it.','What are 3 things you’re thankful for?|Take another card.','Wags likes to say Ruff!|What do you like to say the most? Now say it super loud!','What’s your favorite book?|What do you like about it? Pick another card!','What time is it right now?|Pick another card from anywhere in the deck, and hand it to the person on your right. They get to go again.','Big Feet has really big feet!|How do you feel you’re different from everyone else?','Have everyone sing a song of their choice to you!','Stick’s favorite animal is the dog.|What’s your favorite animal and why?','Ask the person with the shortest hair any question you want.|If they choose not to answer, then they lose their next turn.','Stick’s favorite athlete is Stephen Curry.|Who is your favorite athlete? Why is that?','Twiggles wants to be an astronaut when she grows up.|What do you think you want to be when you grow up? What are your reasons?','Stick’s favorite color is Yellow!|What is yours?','Tell everyone to stand up and do 9 jumping jacks!','Wags the dog feels sad when people make fun of him, just because his face changes colors.|When do you feel sad?','Ask everyone to sing Happy Birthday to you!|Everyone else playing has to put one of their cards back in the deck now.','Who is one of the coolest people you know?|Why?','What’s one nice thing you’ve done recently for someone?|Tell everyone to cheer and clap for you really loud!','It’s quiet in The Land of Clever.|Do not make a noise for thirty seconds. Starting now! If you do make a noise, then you must wave your arms for ten seconds.','Twiggles would like to go to the moon.|If you could go anywhere, where would you go?','If you had a million dollars, what would you buy for someone, and who would you buy it for?|You’re kind. Pick another card!','What’s one thing you learned today?|Tell everyone to pretend they’re thinking for ten seconds.','Stretch thinks Plastic Man is the coolest super hero of all.|Who do you think is the coolest super hero? Why?','What’s your favorite movie?|What do you like most about it?','Stick with it!|Take another card. Have the person to your left put one card back in the deck.','What are three things that make you really happy?|Have each of the other players put one of their cards back in the deck.','What do you like better?|Eggs or Waffles?','When Wags gets angry, his face turns red.|What do you do when you get angry? Now take another card.','The Balloon Heads are really FUNNY!|Laugh out loud hysterically for eight seconds.','The Wishing Tree grants wishes to anyone who asks!|Ask the person with the longest arms the one thing they wish for the most.','If you knew you would be really great at something like playing a sport or an instrument...|What would you want to do?','What’s your favorite quality in a person?|Have each person tell you what they like most about you.','Ask everyone to smile really big for ten seconds.'];
var VT=0,VV=null;try{if(window.speechSynthesis)speechSynthesis.onvoiceschanged=function(){VV=null;};}catch(e){}
function talkOff(){var el=document.querySelector('.fc.big');if(el)el.classList.remove('talk');}
function hush(){VT++;try{if(window.speechSynthesis)speechSynthesis.cancel();}catch(e){}talkOff();}
function bestVoice(){if(VV)return VV;var vs=[];try{vs=speechSynthesis.getVoices()||[];}catch(e){}var best=null,bs=-99;vs.forEach(function(v){if(!/^en/i.test(v.lang))return;var n=v.name,sc=1;if(/Natural|Neural|Online|Premium|Enhanced/i.test(n))sc+=6;if(/Samantha|Ava|Allison|Zoe|Susan|Karen|Moira|Tessa|Serena|Aria|Jenny|Sonia|Libby|Google US English|Google UK English Female|Female/i.test(n))sc+=4;if(/en[-_]US/i.test(v.lang))sc+=1;if(/Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Good News|Hysterical|Organ|Trinoids|Whisper|Zarvox|Fred|Ralph/i.test(n))sc-=8;if(sc>bs){bs=sc;best=v;}});VV=best;return best;}
function sparkle(){[784,988,1175,1568].forEach(function(f,i){setTimeout(function(){beep(f,.1);},i*70);});}
var OPEN={ex:['Ooooh!','Wowee!','Yay!','Ta-da!','Woohoo!','Whoa, cool!','Alright!','Here we go!'],growl:['Grrrr!'],laugh:['Ha ha ha ha!'],sad:['Aww...'],whisper:['Shhh!'],grumpy:['Hmph!']};
var EMOS=[[/monster|big teeth/i,'growl'],[/feels sad|sad when|make fun/i,'sad'],[/quiet in|Do not make a noise/i,'whisper'],[/FUNNY|laugh out loud/i,'laugh'],[/gets angry/i,'grumpy']];
function planSpeech(t,o){var em='ex',i;for(i=0;i<EMOS.length;i++)if(EMOS[i][0].test(t)){em=EMOS[i][1];break;}
t=t.replace(/Ah\.\.\.chooo!/,'Ahhh... ahhh... AH-CHOOO!').replace(/\s+/g,' ').trim();
var out=[],parts=t.match(/[^.!?\u2026]+(?:\.\.\.|\u2026|[.!?]+)?["\u201d\u2019']*\s*/g)||[t];
function pr(x,first){var q=x.trim(),p=1.4,r=1.03,v=1.5,pause=.12;
 if(/!{2,}["\u201d\u2019']*$/.test(q)||/\b[A-Z]{3,}\b/.test(q)){p=1.65;r=1.1;v=1.7;}
 else if(/!["\u201d\u2019']*$/.test(q)){p=1.5;r=1.05;v=1.55;}
 else if(/\?["\u201d\u2019']*$/.test(q)){p=1.4;r=.97;v=1.45;pause=.2;}
 else if(/(\.\.\.|\u2026)$/.test(q)){p=1.2;r=.8;v=1.3;pause=.3;}
 if(first){if(em==='growl'){p=.6;r=.85;v=1.4;}else if(em==='sad'){p=1;r=.75;v=.95;pause=.35;}else if(em==='whisper'){p=1.15;r=.78;v=.45;pause=.3;}else if(em==='laugh'){p=1.75;r=1.12;v=1.7;}else if(em==='grumpy'){p=.8;r=1.12;v=1.7;}}
 return {s:q,p:p,r:r,v:v,pause:pause};}
if(o&&o.opener){var op=OPEN[em][Math.floor(Math.random()*OPEN[em].length)];out.push({s:op,p:em==='growl'?.5:(em==='sad'?.95:(em==='whisper'?1.1:(em==='grumpy'?.85:1.75))),r:em==='sad'?.75:(em==='growl'?.8:1.12),v:em==='whisper'?.45:1.8,pause:.15});}
parts.forEach(function(x,k){if(!x.trim())return;var bits=x.split(/(\b[A-Z]{3,}\b[!?.,]*)/).filter(function(z){return z.trim();});if(bits.length>1&&/\b[A-Z]{3,}\b/.test(x)){bits.forEach(function(z,j){var seg=pr(/^[A-Z]{3,}/.test(z.trim())?z+'!!':z,k===0&&j===0);if(/^[A-Z]{3,}/.test(z.trim())){seg.s=z.trim();seg.pause=.05;}else if(j<bits.length-1)seg.pause=.04;out.push(seg);});}else out.push(pr(x,k===0));});
return out;}
function speakSeq(list){var my=++VT,idx=0,el=document.querySelector('.fc.big');if(el)el.classList.add('talk');
function next(){if(my!==VT)return;if(idx>=list.length){talkOff();return;}var it=list[idx++],u=new SpeechSynthesisUtterance(it.s);u.lang='en-US';u.pitch=Math.max(.1,Math.min(2,it.p));u.rate=Math.max(.5,Math.min(1.5,it.r));u.volume=Math.max(.15,Math.min(1,Math.max(.6,S.sv)*it.v));var v=bestVoice();if(v)u.voice=v;var fired=false,tm=0;function adv(){if(fired)return;fired=true;clearTimeout(tm);setTimeout(next,Math.round((it.pause||0)*1000));}u.onend=adv;u.onerror=adv;tm=setTimeout(adv,Math.max(1500,it.s.length*150/Math.max(.5,it.r)+900));try{speechSynthesis.speak(u);}catch(e){adv();}}
setTimeout(next,70);}
function speak(t,o){try{if(!S.voice||S.sv<=0||!window.speechSynthesis)return;var ss=speechSynthesis;VT++;ss.cancel();
if(S.screen==='cards'||(o&&o.emo)){speakSeq(planSpeech(String(t),o||{}));return;}
var u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.9;u.pitch=1.25;u.volume=Math.max(.4,S.sv);var v=bestVoice();if(v)u.voice=v;ss.speak(u);}catch(e){}}
document.addEventListener('visibilitychange',function(){if(document.hidden)hush();});
function cardSay(){var c=S.card;return CARDS[c.deck[c.i]].split('|').join(' ')+(c.shown&&c.again&&c.i+1<c.deck.length?' Tap the pink button to get a new card!':'');}
function turnSay(){var c=S.card,n=c.pl+1,T=['Woohoo! Player '+n+', it is YOUR turn! Tap the card!','Yay! Player '+n+', you are up! Tap the card!','Ooooh! Player '+n+', your turn! Draw a card!'];return c.again?'Whoa! Player '+n+', go again! Let us go!':T[Math.floor(Math.random()*T.length)];}
function endSay(){var c=S.card,mx=0,w=[];c.hands.forEach(function(q){mx=Math.max(mx,q.length);});c.hands.forEach(function(q,j){if(q.length===mx)w.push(j+1);});return 'Hooray! Great game, everyone! You were all AMAZING!'+(S.age==='5-7'?(w.length>1?' Most cards: players '+w.join(' and ')+'! Yay!':' Most cards: player '+w[0]+'! Yay!'):'');}
var PC=['#FFE600','#EE1160','#00AEEF','#7CC242','#F26B21','#B77BD0'];
function newDeck(){var d=[];for(var i=0;i<CARDS.length;i++)d.push(i);d.sort(function(){return Math.random()-.5;});var np=(S.card&&S.card.np)||0,h=[];for(var j=0;j<np;j++)h.push([]);S.card={deck:d,i:0,shown:false,np:np,pl:0,hands:h,end:false,again:false};}
function putBack(j){var c=S.card,h=c.hands[j];if(!h||!h.length)return;var x=h.pop();c.deck.splice(c.i+1+Math.floor(Math.random()*(c.deck.length-c.i)),0,x);}
function cardFx(){var c=S.card,idx=c.deck[c.i],tx=CARDS[idx],np=c.np,pl=c.pl,j;c.hands[pl].push(idx);var give=/hand it to the person on your right/i.test(tx);c.again=!give&&/(take|pick) another card/i.test(tx);
if(/other players put one|else playing has to put one/i.test(tx)){for(j=0;j<np;j++)if(j!==pl)putBack(j);}
if(/person to your left put one card back/i.test(tx))putBack((pl+np-1)%np);
if(give&&c.i+1<c.deck.length){var k=c.i+1+Math.floor(Math.random()*(c.deck.length-c.i-1)),x=c.deck.splice(k,1)[0];c.hands[(pl+1)%np].push(x);}}
function ptHTML(big){var c=S.card,mx=0,j;c.hands.forEach(function(h){mx=Math.max(mx,h.length);});var o='<div class="pts" id="tk" role="list" aria-label="Players and cards">';for(j=0;j<c.np;j++){var n=c.hands[j].length,on=!c.end&&j===c.pl;o+='<div role="listitem" class="pt'+(on?' on':'')+(big&&mx>0&&n===mx&&S.age==='5-7'?' top':'')+'" aria-label="Player '+(j+1)+(on?', your turn':'')+', '+n+' cards"><i style="background:'+PC[j]+'">'+(j+1)+'</i><b>'+n+'</b></div>';}return o+'</div>';}
function hair(){return '<img class="hair" src="'+IMG.group+'" alt="Twiggles, Wags, Stick, Big Feet and Stretch">';}
function mini(n){var s='';for(var i=0;i<3;i++)s+='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="'+(i<n?'#FFE600':'#ddd')+'" stroke="#000" stroke-width="2"/></svg>';return '<span role="img" aria-label="'+n+' of 3 stars">'+s+'</span>';}
function fmt(m){var h=Math.floor(m/60)%24,mm=m%60;return (h%12||12)+':'+(mm<10?'0':'')+mm+' '+(h>=12?'pm':'am');}
function tg(l,on,a,x){return '<button class="tg'+(on?' on':'')+'" data-a="'+a+'" '+(x||'')+' aria-pressed="'+(!!on)+'">'+l+'</button>';}
function sli(id,v,mn,mx,st,al,lo,hi){return '<div class="sl"><span>'+(lo||'Low')+'</span><input type="range" id="'+id+'" min="'+mn+'" max="'+mx+'" step="'+st+'" value="'+v+'" aria-label="'+al+'"><span>'+(hi||'High')+'</span></div>';}
function seg(items,cur,a){return '<div class="seg">'+items.map(function(it){return '<button class="'+(String(cur)===String(it[0])?'on':'')+'" data-a="'+a+'" data-v="'+it[0]+'" aria-pressed="'+(String(cur)===String(it[0]))+'">'+it[1]+'</button>';}).join('')+'</div>';}
function parentHTML(){var tot=0,lv=0;GIDS.forEach(function(id){var pg=S.prog[id]||{};for(var n=1;n<=5;n++){if(pg[n]){lv++;tot+=pg[n];}}});
return '<div class="pr"><h2 style="text-align:center">For grown-ups</h2><button class="pink done" data-a="pdone">Done, back to the app</button>'+
'<h3>Save the app</h3><p>On a phone or tablet, add it to the home screen so it opens like a real app.</p>'+(isStd()||INSTALLED?'<p><b>&#10003; The app is installed on this device.</b></p>':'<button class="wide pink" data-a="inst" style="width:100%">&#128242; INSTALL APP</button>')+'<p style="font-size:14px">On iPhone or iPad: tap Share, then <b>Add to Home Screen</b>. On Android or Chrome: tap the menu, then <b>Install app</b>.</p><h3>Sound</h3>'+tg('Music: '+(S.music?'On':'Off'),S.music,'tm')+tg('Sound effects: '+(S.sfx?'On':'Off'),S.sfx,'ts')+tg('Voice: '+(S.voice?'On':'Off'),S.voice,'tv')+sli('rs',Math.round(S.sv*100),0,100,5,'Sound and voice volume')+
'<h3>Play time</h3>'+seg([[0,'No limit'],[15,'15 min'],[30,'30 min'],[60,'60 min']],S.limit,'lim')+tg('Bedtime lockout, 8 pm to 7 am: '+(S.bed?'On':'Off'),S.bed,'bed')+
'<h3>Age</h3>'+seg([['3-5','Ages 3 to 5'],['5-7','Ages 5 to 7']],S.age,'age')+
'<h3>Progress</h3><p>Levels finished: '+lv+' of '+(GIDS.length*5)+'. Stars earned: '+tot+'.</p><p>Twiggles’ Quest stages finished: '+TQ.total()+' of 30.</p><p>Wags Sky Jump levels finished: '+SH.done()+' of '+SH.levels+'.</p><p>Skateboard levels finished: '+SB.done()+' of '+SB.levels+'. Stars earned: '+SB.total()+'.</p><p>Big Feet waterfall levels finished: '+BF.done()+' of '+BF.levels+'. Stars earned: '+BF.total()+'.</p><p>Balloon Heads levels finished: '+BHK.reduce(function(a,g){return a+bhDone(g);},0)+' of '+(BHK.length*BH.N)+'. Stars earned: '+BHK.reduce(function(a,g){return a+bhStars(g);},0)+'.</p>'+
'<h3>Privacy</h3><p>Free, no account, no ads. Everything stays on this device.</p><button class="dng" data-a="delete" style="width:100%">'+(S.conf?'Tap again to delete everything':'Delete my data')+'</button></div>';}
function MC(){var a=FRIENDS.map(function(f){return {id:f.id,name:f.name,img:f.id==='wags'?ART.wags(S.wag):ART[f.id](),back:f.line};});a.push({id:'tree',name:'The Wishing Tree',img:'<img alt="" src="'+IMG.tree+'">',back:'I grant wishes to anyone who asks. I have a blue face, and I am very lucky to be just who I am.'});a.push({id:'monster',name:'The Monster of the North',img:'<img alt="" src="'+IMG.monster+'">',back:'Grr! I live in the north and I am very hungry. But the Balloon Heads always float right past me!'});return a;}
/* navigation */
function parentOf(){var sc=S.screen;if(sc==='game')return S.gm==='pick'?['home']:S.gm==='lv'?['game','pick']:['game','lv'];
if(sc==='bh')return S.bhm==='pick'?['home']:S.bhm==='lv'?['bh','pick']:['bh','lv'];if(sc==='sb')return S.sbm==='lv'?['game','pick']:['sb','lv'];if(sc==='talk')return ['tree'];if(sc==='parent')return S.pfrom||['home'];return ['home'];}
function nav(sc,gm){hush();S.screen=sc;if(gm){if(sc==='bh')S.bhm=gm;else if(sc==='sb')S.sbm=gm;else S.gm=gm;}S.open=-1;S.wmsg='';S.conf=false;render();}
function doBack(){if(S.gate){closeGate();return;}if(S.screen==='home'||S.screen==='bye')return;
 if((S.screen==='game'&&(S.gm==='play'||S.gm==='win'))||(S.screen==='bh'&&(S.bhm==='play'||S.bhm==='win'||S.bhm==='lose'))){stopGame();if(S.screen==='game')S.gm='lv';else S.bhm='lv';render();return;}
 if(S.screen==='game'&&S.gm==='lv'&&S.ci==='twig'&&(S.tqm==='mm'||S.tqm==='quest')){S.tqm='pick';render();return;}
 var p=parentOf();nav(p[0],p[1]);}
function doRetry(){var sc=S.screen;if(S.gate)return;stopGame();
 if(sc==='game'&&(S.gm==='play'||S.gm==='win')){S.gm='play';render();}
 else if(sc==='bh'&&(S.bhm==='play'||S.bhm==='win'||S.bhm==='lose')){S.bhm='play';render();}else if(sc==='go'){S.msg='';S.pick=null;S.said={};render(true);}else if(sc==='cards'&&S.card.np){newDeck();render();speak('Yay! Let us start again! Player 1, tap the card!');}}
function doNext(){if(S.gate)return;var sc=S.screen;if(sc==='go'){if(!(S.msg&&S.pick===SCENES[S.step].ans))return;S.msg='';S.pick=null;if(S.step<SCENES.length-1)S.step++;else{S.done=true;S.screen='tree';}render();}else if(sc==='tree')nav('talk');else if(sc==='talk')nav('wish');else if(sc==='cards'){var cd=S.card;if(!cd.shown)return;cd.shown=false;if(!cd.again)cd.pl=(cd.pl+1)%cd.np;cd.i++;if(cd.i>=cd.deck.length)cd.end=true;render();speak(cd.end?endSay():turnSay());}else if(sc==='game'&&S.gm==='win'){if(S.lv<5){S.lv++;S.gm='play';render();}else nav('game','pick');}
 else if(sc==='bh'&&S.bhm==='win'){if(S.bl<BH.N){S.bl++;S.bcur=S.bl;S.bhm='play';render();}else{S.bhm='lv';render();}}}
function updCtl(){var sc=S.screen,g=!!S.gate,r=0,n=0,showBk=1,dim=0;
if(g){bk.hidden=true;rt.hidden=true;nx.hidden=true;par.hidden=true;return;}
par.hidden=false;
if(sc==='home'||sc==='bye'){showBk=0;dim=1;}
if(sc==='game'||sc==='bh'){
  var mode=(sc==='game')?S.gm:S.bhm;
  if(mode==='play'){r=(sc==='game'&&(S.ci==='twig'||S.ci==='wags'||S.ci==='big'))?0:1;}
  if(mode==='win'){r=1;n=(sc==='bh'?(S.bl<BH.N?1:0):1);}
  if(mode==='lose'){r=1;}
}
else if(sc==='go'){r=1;n=(S.msg&&S.pick===SCENES[S.step].ans)?1:0;}
else if(sc==='cards'){r=(S.card.np>0)?1:0;n=(S.card.shown)?1:0;}
else if(sc==='tree'||sc==='talk'){n=1;}
bk.hidden=!showBk;
bk.classList.toggle('dim',!!dim);bk.setAttribute('aria-disabled',dim?'true':'false');
rt.hidden=!r;nx.hidden=!n;}

bk.addEventListener('pointerdown',function(){beep(380,.06);startM();});
bk.addEventListener('click',function(e){e.preventDefault();doBack();});
rt.addEventListener('pointerdown',function(){beep(480,.06);startM();});
rt.addEventListener('click',function(e){e.preventDefault();doRetry();});
nx.addEventListener('pointerdown',function(){beep(660,.06);startM();});
nx.addEventListener('click',function(e){e.preventDefault();doNext();});

function openParent(){S.pfrom=[S.screen,S.gm];nav('parent');}
par.addEventListener('pointerdown',function(){beep(300,.05);startM();});par.addEventListener('contextmenu',function(e){e.preventDefault();});
par.addEventListener('click',function(){if(S.screen==='parent'||S.gate)return;if(S.gateOk)openParent();else openGate(openParent);});
function wipe(){['stickSet','stickState','stickPlay','stickProg','stickBProg','stickWishes','stickKind','stickSkyHop','stickSkate','stickBigFeet','stickQuest'].forEach(function(k){try{localStorage.removeItem(k);}catch(e){}});try{SH.reset();}catch(e){}try{TQ.reset();}catch(e){}try{SB.reset();}catch(e){}try{BF.reset();}catch(e){}S.prog={};S.bprog={};S.card={deck:[],i:0,shown:false,np:0,pl:0,hands:[],end:false,again:false};S.wishes=[];S.kind=[];S.playSec=0;S.limit=0;S.bed=false;S.age='3-5';S.music=true;S.sfx=true;S.voice=true;S.mv=.5;S.sv=.6;S.conf=false;applyAudio();}
/* screens */
function render(keep){saveState();var h='',sc=S.screen,top=app.scrollTop;
if(sc==='home'){h='<div class="home pop"><div>'+hair()+'</div><div><h1>The Land of Stick</h1><p>It’s cool to be me!</p><div class="hb"><button data-a="meet">Meet the friends</button><button class="pink" data-a="go">Start the journey</button><button data-a="game">Play games</button><button data-a="cards">Card game</button><button data-a="bh">Balloon Heads</button><button class="pink" data-a="wish">Make a wish</button>'+instCard()+'</div></div></div>';}
else if(sc==='meet'){h='<h2>Meet the friends</h2><p>Tap a card to flip it!</p><div class="fcg">'+MC().map(function(m){return '<div class="fc" data-a="flipc" data-id="'+m.id+'" role="button" tabindex="0" aria-label="Flip the card for '+m.name+'"><div class="fi"><div class="ff">'+m.img+'<b>'+m.name+'</b></div><div class="fb"><div>'+m.back+'</div></div></div></div>';}).join('')+'</div>';}
else if(sc==='cards'){if(!S.card.deck.length)newDeck();var cd=S.card;
if(!cd.np){h='<div class="pop"><h2>Card Game</h2><p>Draw a card. Answer the question or do what it says!</p><p><b>How many people are playing?</b></p><div class="np">'+[2,3,4,5,6].map(function(n){return '<button data-a="cnp" data-v="'+n+'" aria-label="'+n+' players">'+n+'</button>';}).join('')+'</div>'+(S.age==='5-7'?'<ul class="rules"><li>The person with the shortest first name goes first.</li><li>Keep the cards you draw, unless a card says to take another or put one back.</li><li>Whoever has the most cards at the end wins.</li><li>Playing the board game? Use this deck when you land on red.</li></ul>':'<p>The person with the shortest name goes first!</p>')+'</div>';}
else if(cd.end){var mx=0;cd.hands.forEach(function(q){mx=Math.max(mx,q.length);});var w=[];cd.hands.forEach(function(q,j){if(q.length===mx)w.push(j+1);});h='<div class="pop"><h2>Great game, everyone!</h2>'+ptHTML(true)+'<p>'+(S.age==='5-7'?(w.length>1?'Most cards: players '+w.join(' and ')+'!':'Most cards: player '+w[0]+'!'):'Everybody played so well!')+'</p><div><button class="pink" data-a="cagain">Play again</button><button data-a="cnp0">Change players</button></div></div>';}
else{var cc=CARDS[cd.deck[cd.i]].split('|');h='<div class="cg"><div><h2>Player '+(cd.pl+1)+'’s turn</h2>'+ptHTML(false)+'<p>'+(cd.i===0&&!cd.shown?'Shortest first name goes first. ':'')+'Draw a card! '+(cd.deck.length-cd.i-(cd.shown?1:0))+' left.</p>'+(cd.shown&&cd.again&&cd.i+1<cd.deck.length?'<button class="pink" data-a="cdraw2">Get a new card!</button>':'')+'<button class="sp" data-a="say" aria-label="Hear it again"><svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#000"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg></button><button data-a="cfin" aria-label="We are all done">We’re all done</button></div><div class="fc big'+(cd.shown?' on':'')+'" data-a="draw" role="button" tabindex="0" aria-label="Draw a card"><div class="fi"><div class="ff">'+IM('jump')+'<b>Tap to draw</b></div><div class="fb">'+cc.map(function(t,i){return '<div style="'+(i?'margin-top:.6em;font-weight:500':'')+'">'+t+'</div>';}).join('')+'</div></div></div></div>';}}
else if(sc==='go'){var s0=SCENES[S.step];h='<div class="bar" aria-label="Progress">'+SCENES.map(function(x,i){return '<span class="dot'+(i<S.step||S.done?' on':'')+'"></span>';}).join('')+'</div><h2>'+s0.title+'</h2><div class="scene"><svg viewBox="0 0 400 200" role="img" aria-label="'+s0.title+'">'+s0.art+'</svg></div><p>'+s0.text+'</p>';
 if(S.msg)h+='<div class="bubble pop">'+S.msg+'</div>';
 if(!S.msg||S.pick!==s0.ans)h+='<div class="opts">'+FRIENDS.slice(0,4).map(function(f){return '<button class="card'+(S.said[S.step+f.id]?' miss':'')+'" data-a="pick" data-id="'+f.id+'" aria-label="'+f.name+'">'+ART[f.id](0)+f.name+'</button>';}).join('')+'</div>';}
else if(sc==='tree'){h='<div class="two"><div class="scene">'+treeSvg('','width:100%;height:auto;display:block')+'</div><div style="text-align:center"><h2>You found The Wishing Tree!</h2><div class="bubble">Stick and friends came to wish to be like everyone else. Then they learned that each of them is lucky to be just who they are. And so are you!</div></div></div>';}
else if(sc==='talk'){h='<h2>Fun activity</h2><p>Tap a question, then talk about it together.</p>'+QS.map(function(q,i){return '<button class="q'+(S.open===i?' on':'')+'" data-a="q" data-i="'+i+'">'+q+'</button>';}).join('');}
else if(sc==='game'){
 if(S.gm==='pick'){h='<h2>Pick a friend and play!</h2><div class="grid">'+FRIENDS.map(function(f){return '<button class="card" data-a="gpick" data-id="'+f.id+'" aria-label="'+GN[f.id][0]+'">'+ART[f.id](0)+'<b>'+GN[f.id][0]+'</b></button>';}).join('')+'<button class="card" data-a="gpick" data-id="monster" aria-label="'+GN.monster[0]+'">'+IM('cluster')+'<b>'+GN.monster[0]+'</b></button></div>';}
 else if(S.gm==='lv'&&S.ci==='twig'){h=S.tqm==='mm'?MM.menu():S.tqm==='quest'?TQ.menu():TQ.chooser();}
 else if(S.gm==='lv'&&S.ci==='wags'){h=SH.menu();}
 else if(S.gm==='lv'&&S.ci==='big'){h=BF.menu();}
 else if(S.gm==='lv'){var pg=S.prog[S.ci]||{};h='<h2>'+GN[S.ci][0]+'</h2><p>'+GN[S.ci][1]+'</p><div class="grid" style="grid-template-columns:repeat(5,1fr)">'+LVN.map(function(nm,i){var n=i+1,ok=n===1||pg[n-1]>0;return '<button class="card'+(ok?'':' miss')+'"'+(ok?'':' disabled')+' data-a="glv" data-lv="'+n+'" aria-label="Level '+n+'" style="padding:8px 2px"><b style="font-size:28px">'+n+'</b><br><span style="font-size:12px">'+nm+'</span><br>'+(ok?mini(pg[n]||0):'<span style="font-size:12px">Locked</span>')+'</button>';}).join('')+'</div>';}
 else if(S.gm==='play'&&S.ci==='twig'){h=S.tqm==='quest'?'<div id="tq"></div>':'<div id="mm"></div>';}
 else if(S.gm==='play'&&S.ci==='wags'){h='<div id="sh"></div>';}
 else if(S.gm==='play'&&S.ci==='big'){h='<div id="bf"></div>';}
 else if(S.gm==='play'){h='<canvas id="gc" width="800" height="450" aria-label="'+GN[S.ci][0]+'"></canvas>';}
 else{h='<div class="pop" style="text-align:center"><h2>Congratulations!</h2><p style="font-size:22px"><b>Go to the next level</b></p><p>'+WINT[S.ci]+'</p><div><button class="pink" data-a="gnext">Next level</button></div></div>';}}
else if(sc==='bh'){
 if(S.bhm==='pick')h=bhPick();
 else if(S.bhm==='lv')h=bhLevels();
 else if(S.bhm==='play')h='<canvas id="gc" width="800" height="450" aria-label="'+BHN[S.bci][0]+' level '+S.bl+'"></canvas>';
 else h=bhResult();}
else if(sc==='sb'){h=S.sbm==='play'?'<div id="sb"></div>':SB.menu();}
else if(sc==='wish'){h='<div class="two"><div><div class="scene">'+treeSvg(orn(),'width:100%;height:auto;display:block')+'</div></div><div style="text-align:center"><h2>The Wishing Tree</h2><p>Make a wish, ask me for wisdom, or do something kind and I will hang a heart on my branches.</p><input id="wt" maxlength="60" placeholder="I wish..." aria-label="Your wish" style="font:inherit;font-size:20px;padding:10px;border:5px solid #000;border-radius:16px;width:100%;min-height:56px"><p style="font-size:14px">Please do not write names or addresses.</p><div><button class="pink" data-a="mkwish">Make a wish</button><button data-a="wis">Ask for wisdom</button></div>'+(S.wmsg?'<div class="bubble pop">'+S.wmsg+'</div>':'')+wl()+'<h2>Kindness quest</h2><p>Tap when you do one. A heart will glow on the tree!</p>'+KIND.map(function(k,i){return '<button class="q'+(S.kind.indexOf(i)>=0?' on':'')+'" data-a="kd" data-i="'+i+'">'+k+'</button>';}).join('')+'</div></div>';}
else if(sc==='parent'){h=parentHTML();}
else if(sc==='bye'){var bed=S.byeWhy==='bed';h='<div class="bye pop"><div class="moon" aria-hidden="true"></div><h1>'+(bed?'Good night!':'See you soon!')+'</h1><p>'+(bed?'Time to rest. Sweet dreams, friend.':'Great playing today! Time to play something else.')+'</p><img class="hair" style="max-width:220px" src="'+IMG.group+'" alt="Stick and friends say goodbye"><button data-a="unlock" style="font-size:16px">For grown-ups</button></div>';}
app.className=((sc==='game'&&S.gm==='play')||(sc==='bh'&&S.bhm==='play')||(sc==='sb'&&S.sbm==='play'))?'play'+(((sc==='game'&&(S.ci==='wags'||S.ci==='big'))||sc==='sb')?' shp':''):'';app.innerHTML=h;app.scrollTop=keep?top:0;
if(sc==='sb'&&S.sbm==='play'){stopGame();SB.mount(document.getElementById('sb'),S.sbl);}else if(sc==='game'&&S.gm==='play'&&S.ci==='wags'){stopGame();SH.mount(document.getElementById('sh'));}else if(sc==='game'&&S.gm==='play'&&S.ci==='big'){stopGame();BF.mount(document.getElementById('bf'),S.bfl);}else if(sc==='game'&&S.gm==='play'&&S.ci==='twig'){stopGame();if(S.tqm==='quest')TQ.mount(document.getElementById('tq'),S.tql,S.tqs);else MM.mount(document.getElementById('mm'));}else if(sc==='game'&&S.gm==='play')initGame();else if(sc==='bh'&&S.bhm==='play'){stopGame();var bcv=document.getElementById('gc');if(bcv)BH.start(bcv,S.bci,S.bl,bhEnd);}else stopGame();
if(sc==='sb'&&S.sbm==='lv'&&!keep){var se=document.getElementById('sbcur');if(se){var sar=app.getBoundingClientRect(),ser=se.getBoundingClientRect();var stg=ser.top-sar.top+app.scrollTop-120;if(stg>200)app.scrollTop=stg;}}
if(sc==='bh'&&S.bhm==='lv'&&!keep){var ce=document.getElementById('bhcur');if(ce){var ar=app.getBoundingClientRect(),er=ce.getBoundingClientRect();var tgt=er.top-ar.top+app.scrollTop-90;if(tgt>160)app.scrollTop=tgt;}}
updCtl();}
var KEEP={sbsel:1,bfsel:1,tv:1,tm:1,ts:1,lim:1,bed:1,age:1,'delete':1,newsess:1,kd:1,delwish:1,mkwish:1,wis:1,pick:1,q:1,mos:1,mmmode:1,mmpairs:1};
app.addEventListener('click',function(e){startM();var b=e.target.closest('[data-a]');if(!b)return;var a=b.getAttribute('data-a'),i=+b.getAttribute('data-i');
if(a==='meet'||a==='game'||a==='wish'||a==='cards'){S.screen=a;if(a==='game')S.gm='pick';if(a==='cards'&&(!S.card.deck.length||S.card.end)){S.card.np=0;newDeck();}if(a==='cards')S.say=S.card.np?turnSay():'Hi friends! Welcome to the card game! How many people are playing? Tap a number!';S.open=-1;S.wmsg='';}
else if(a==='go'){S.screen='go';S.step=0;S.msg='';S.pick=null;S.said={};S.done=false;}
else if(a==='flipc'){b.classList.toggle('on');if(b.classList.contains('on'))beep(520,.08);if(b.getAttribute('data-id')==='wags'){S.wag++;var wi=b.querySelector('.ff img');if(wi)wi.style.filter='hue-rotate('+(S.wag*47)+'deg)';}return;}
else if(a==='draw'){if(!S.card.shown&&S.card.np){S.card.shown=true;cardFx();b.classList.add('on');beep(520,.08);sparkle();speak(cardSay(),{opener:1});var tk=document.getElementById('tk');if(tk)tk.outerHTML=ptHTML(false);saveState();updCtl();}else if(S.card.shown)speak(cardSay());return;}
else if(a==='say'){speak(S.card.shown?cardSay():turnSay());return;}
else if(a==='cnp'){S.card.np=+b.getAttribute('data-v');newDeck();S.say='Yay! '+S.card.np+' players! Player 1 goes first. Tap the card to draw!';}
else if(a==='cagain'){newDeck();S.say='Woohoo! Here we go again! Player 1, tap the card!';}
else if(a==='cnp0'){S.card.np=0;newDeck();S.say='Hi friends! Welcome to the card game! How many people are playing? Tap a number!';}if(a==='cards')S.say=S.card.np?turnSay():'Hi friends! Welcome to the card game! How many people are playing? Tap a number!';
else if(a==='cfin'){S.card.shown=false;S.card.end=true;S.say=endSay();}
else if(a==='cdraw2'){if(!S.card.shown)return;S.card.shown=false;S.card.again=false;S.card.pl=(S.card.pl+1)%S.card.np;S.card.i++;if(S.card.i>=S.card.deck.length)S.card.end=true;S.say=S.card.end?endSay():turnSay();}
else if(a==='mos'){S.hue=((S.hue||0)+45)%360;}
else if(a==='bh'){S.screen='bh';S.bhm='pick';}
else if(a==='sb'){S.screen='sb';S.sbm='lv';}
else if(a==='sbsel'){SB.select(+b.getAttribute('data-lv'));}
else if(a==='bfsel'){BF.select(+b.getAttribute('data-lv'));}
else if(a==='bfplay'){var bn=BF.cur();if(BF.open(bn)){S.bfl=bn;S.gm='play';}}
else if(a==='sbplay'){var sn=SB.cur();if(SB.open(sn)){S.sbl=sn;S.sbm='play';}}
else if(a==='bhpick'){S.bci=b.getAttribute('data-id');S.bcur=0;S.bhm='lv';}
else if(a==='bhlv'){var ln=+b.getAttribute('data-lv');if(!(ln>=1&&ln<=BH.N&&bhOpen(S.bci,ln)))return;S.bl=ln;S.bcur=ln;S.bhm='play';}
else if(a==='bhnext'){if(S.bl<BH.N){S.bl++;S.bcur=S.bl;S.bhm='play';}else S.bhm='lv';}
else if(a==='bhagain'){S.bhm='play';}
else if(a==='bhlist'){S.bhm='lv';}
else if(a==='pick'){var id=b.getAttribute('data-id'),sc=SCENES[S.step];S.pick=id;if(id===sc.ans){S.msg=sc.win;}else{S.msg=WRONG[id];S.said[S.step+id]=1;}}
else if(a==='mmmode'){MM.pick(b.getAttribute('data-v'),0);}
else if(a==='mmpairs'){MM.pick(0,b.getAttribute('data-v'));}
else if(a==='mmplay'){S.gm='play';}
else if(a==='tqpick'){S.tqm=b.getAttribute('data-v');}
else if(a==='tqgo'){S.tql=+b.getAttribute('data-l');S.tqs=+b.getAttribute('data-s');S.tqm='quest';S.gm='play';}
else if(a==='shsel'){SH.select(+b.getAttribute('data-lv'));}
else if(a==='shplay'){var hn=SH.cur();if(SH.open(hn)){S.gm='play';}}
else if(a==='gpick'&&b.getAttribute('data-id')==='stick'){S.screen='sb';S.sbm='lv';}
else if(a==='gpick'){S.ci=b.getAttribute('data-id');S.gm='lv';S.tqm='pick';}
else if(a==='glv'){S.lv=+b.getAttribute('data-lv');S.gm='play';}
else if(a==='gnext'){if(S.lv<5){S.lv++;S.gm='play';render();}else{S.gm='pick';render();}}
else if(a==='mkwish'){var t=document.getElementById('wt'),v=t?t.value.trim():'';if(v){S.wishes.push({t:v.slice(0,60),c:COLORS[S.wishes.length%COLORS.length]});S.wishes=S.wishes.slice(-12);saveW();S.wmsg=reply(v);}else{S.wmsg='Type a wish first. It can be anything you like!';}}
else if(a==='wis'){S.wmsg=rnd(WIS);}
else if(a==='kd'){var ix=S.kind.indexOf(i);if(ix>=0)S.kind.splice(ix,1);else{S.kind.push(i);S.wmsg='Thank you for your kindness! A heart now glows on my branches.';}saveK();}
else if(a==='delwish'){S.wishes.splice(i,1);saveW();}
else if(a==='q'){S.open=i;}
else if(a==='tm'){S.music=!S.music;saveS();applyAudio();}
else if(a==='tv'){S.voice=!S.voice;saveS();if(S.voice)speak('Hello friend!');else hush();}
else if(a==='ts'){S.sfx=!S.sfx;saveS();beep(660,.12);}
else if(a==='lim'){S.limit=+b.getAttribute('data-v');saveS();}
else if(a==='bed'){S.bed=!S.bed;if(S.bed){S.bs=1200;S.be=420;}saveS();}
else if(a==='age'){S.age=b.getAttribute('data-v');saveS();}
else if(a==='newsess'){S.playSec=0;savePlay();}
else if(a==='delete'){if(S.conf){wipe();S.screen='home';S.gm='pick';S.ci='stretch';S.lv=1;S.step=0;S.done=false;}else S.conf=true;}
else if(a==='pdone'){doBack();return;}
else if(a==='dip'){if(dip){dip.prompt();}return;}
else if(a==='instx'){try{localStorage.setItem(IKD,String(Date.now()));}catch(x){}}
else if(a==='inst'){doInstall();return;}
else if(a==='unlock'){openGate(function(){if(S.byeWhy==='bed')S.bedOk=DAY();else{S.playSec=0;savePlay();}nav('home');});return;}
render(!!KEEP[a]);if(S.say){speak(S.say);S.say='';}});
app.addEventListener('input',function(e){var t=e.target,id=t.id;if(id==='rm'){S.mv=t.value/100;applyAudio();saveS();}else if(id==='rs'){S.sv=t.value/100;saveS();}else if(id==='bs'||id==='be'){S[id]=+t.value;var l=document.getElementById(id+'l');if(l)l.textContent=fmt(S[id]);saveS();}});
app.addEventListener('change',function(e){if(e.target.id==='rs')beep(660,.12);});
app.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&e.target.classList&&e.target.classList.contains('fc')){e.preventDefault();e.target.click();}});
var cs=window.CS0;if(cs&&Array.isArray(cs.deck)&&Array.isArray(cs.hands)&&cs.np>=2&&cs.np<=6&&cs.hands.length===cs.np&&cs.deck.every(function(x){return x>=0&&x<CARDS.length;})&&cs.i>=0&&cs.i<=cs.deck.length&&cs.pl>=0&&cs.pl<cs.np){S.card={deck:cs.deck,i:cs.i|0,shown:!!cs.shown&&cs.i<cs.deck.length,np:cs.np|0,pl:cs.pl|0,hands:cs.hands.map(function(h){return (Array.isArray(h)?h:[]).filter(function(x){return x>=0&&x<CARDS.length;});}),end:!!cs.end,again:!!cs.again};}
setMuInit();
function setMuInit(){applyAudio();}
render();

})();
