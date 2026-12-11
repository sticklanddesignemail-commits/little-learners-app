/* Shared systems for every game: age groups, voice-over, the 30-level series framework and scenery.
   Loaded before game.js; game.js publishes its internals as window.LOS just before the first render. */
(function(){
var X=window.LSX={},W=800,HT=450,TAU=6.2832;
function A(){return window.LOS;}
function S(){return window.LOS.S;}
/* ---------------- age groups ---------------- */
X.AGES=[['3-4','3 \u2013 4','Little Explorer','wags'],['5-6','5 \u2013 6','Young Adventurer','stick'],['7-8','7 \u2013 8','Super Explorer','stretch']];
X.ag=function(){var a=S().age;return a==='7-8'?2:a==='5-6'?1:0;};
X.by=function(a,b,c){return [a,b,c][X.ag()];};
X.ageHTML=function(){X.vo.next='How old are you? Let\u2019s choose the best way to play! Tap your age.';
 return '<div class="lx-age pop"><h1>How old are you?</h1><p>Let\u2019s choose the best way to play!</p><div class="lx-ages">'+X.AGES.map(function(a,i){
  return '<button class="card lx-agec lx-a'+i+'" data-k="age" data-v="'+a[0]+'" aria-label="Ages '+a[0].replace('-',' to ')+', '+a[2]+'"><img src="'+A().IMG[a[3]]+'" alt=""><b>'+a[1]+'</b><span>'+a[2]+'</span></button>';}).join('')+'</div></div>';};
/* ---------------- voice-over ---------------- */
var VO=X.vo={cur:'',next:'',last:0,input:Date.now(),btn:null};
var LINES={star:['Great job! You found a star!','Yay! A star!','Super!','Wow! Good catch!'],good:['Great job!','Yes! Well done!','Super!','That\u2019s it!'],oops:['Oops! Let\u2019s try again!','Uh oh! Try again!','Whoops! You can do it!'],win:['Amazing! You did it!','Hooray! You did it!','Wow! You are a star!'],lose:['Oops! Let\u2019s try again!','So close! Let\u2019s try again!'],short:['Almost! Find all the stars. Let\u2019s try again!']};
function pickL(k){var a=LINES[k]||[k];return a[Math.floor(Math.random()*a.length)];}
X.spoke=function(){VO.last=Date.now();};
/* an instruction: remembered, so the speaker button can repeat it */
X.tell=function(t,force){if(!t){VO.cur='';syncBtn();return;}if(t===VO.cur&&!force)return;VO.cur=t;syncBtn();try{A().speak(t);}catch(e){}VO.last=Date.now()+Math.min(9000,t.length*70);};
/* a short reaction; never cuts off an instruction that is still being spoken */
X.say=function(t,pri){var now=Date.now();if(!pri&&now-VO.last<2200)return;try{A().speak(t);}catch(e){}VO.last=now+(pri?1500:0);};
X.ev=function(k,pri){X.say(pickL(k),pri||k==='win'||k==='lose'||k==='short');};
X.repeat=function(){if(VO.cur){try{A().speak(VO.cur);}catch(e){}VO.last=Date.now()+Math.min(9000,VO.cur.length*70);}};
function syncBtn(){if(!VO.btn){var b=VO.btn=document.createElement('button');b.className='ctl';b.id='vo';b.setAttribute('aria-label','Hear the instructions again');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z" fill="#000"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>';
  b.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();VO.input=Date.now();X.repeat();});document.body.appendChild(b);}
 VO.btn.hidden=!VO.cur||!S().voice||!!S().gate||S().screen==='parent';}
document.addEventListener('pointerdown',function(){VO.input=Date.now();},true);
/* ages 3-4: say the instruction again when the child seems stuck */
setInterval(function(){if(!window.LOS||!VO.cur||document.hidden||X.ag()!==0||!X.inPlay())return;var now=Date.now();if(now-VO.input>13000&&now-VO.last>13000)X.repeat();},1500);
X.inPlay=function(){var s=S(),sc=s.screen;return (sc==='game'&&s.gm==='play')||(sc==='bh'&&s.bhm==='play')||(sc==='sb'&&s.sbm==='play')||(sc==='ser'&&s.sm==='play')||(sc==='story'&&s.stm==='play');};
/* spoken instructions for the screens and the games that existed before this framework */
var OLD={
 wags:'This is Wags! He jumps all by himself. Tap the left side or the right side to steer him onto the branches. Collect all ten stars. Watch out for the prickly pine cones!',
 big:'This is Big Feet! He floats down the waterfall. Press the arrows to steer. Press kick to push the logs away. Collect the stars!',
 stick:'This is Stick on his skateboard! Tap to jump over the rocks. Collect the stars!',
 mm:'This is Twiggles! Flip two cards. Find the two that match!',
 bp:'Pop the floating Balloon Heads! Tap them.',cm:'Swap two Balloon Heads to make three in a row.',mt:'Tap the Balloon Heads that match.',sad:'Find the sad Balloon Head and tap it to cheer it up!'};
function oldTell(){var s=S(),sc=s.screen;
 if(sc==='home')return 'Welcome to The Land of Stick! What would you like to play?';
 if(sc==='game'&&s.gm==='pick')return 'Pick a friend to play with!';
 if(sc==='game'&&s.gm==='play'){if(s.ci==='twig')return s.tqm==='quest'?'':OLD.mm;return OLD[s.ci]||'';}
 if(sc==='game'&&s.gm==='lv'){if(s.ci==='wags')return 'Wags: Sky Jump! Pick a level, then press play.';if(s.ci==='big')return 'Big Feet\u2019s Waterfall Adventure! Pick a level, then press play.';if(s.ci==='twig')return 'Play with Twiggles! Pick a game.';}
 if(sc==='sb')return s.sbm==='play'?OLD.stick:'Stick\u2019s Skateboard Adventure! Pick a level, then press play.';
 if(sc==='bh')return s.bhm==='play'?OLD[s.bci]:s.bhm==='pick'?'The Balloon Heads! Pick a game.':'';
 if(sc==='meet')return 'Meet the friends! Tap a card to flip it.';
 if(sc==='wish')return 'This is The Wishing Tree. Make a wish!';
 return null;}
var lastKey='';
X.after=function(){var s=S(),sc=s.screen;
 if(sc==='ser'&&s.sm==='play')X.mount(document.getElementById('lxr'),s.sid,s.sl);
 if(sc==='story'&&X.storyAfter)X.storyAfter();
 var key=sc+'|'+s.gm+'|'+s.ci+'|'+s.bhm+'|'+s.sbm+'|'+s.sm+'|'+s.stm+'|'+s.tqm,t=VO.next;VO.next='';
 if(!t){if(sc==='cards'||(sc==='game'&&s.gm==='play'&&s.ci==='twig'&&s.tqm==='quest')||sc==='parent'){VO.cur='';syncBtn();lastKey=key;return;}
  if(key===lastKey){syncBtn();return;}t=oldTell();}
 lastKey=key;if(t)X.tell(t);else{VO.cur='';syncBtn();}};
/* ---------------- saved progress for the new series ---------------- */
var PK='stickSeries',P={};try{P=JSON.parse(localStorage.getItem(PK))||{};}catch(e){P={};}
function saveP(){try{localStorage.setItem(PK,JSON.stringify(P));}catch(e){}}
var DEF={},NL=30;X.NL=NL;
X.reg=function(id,d){d.id=id;DEF[id]=d;};X.def=function(id){return DEF[id];};
X.stars=function(id,n){return (P[id]||{})[n]|0;};
X.doneCount=function(id){var t=0,i;for(i=1;i<=NL;i++)if(X.stars(id,i))t++;return t;};
X.total=function(id){var t=0,i;for(i=1;i<=NL;i++)t+=X.stars(id,i);return t;};
X.isOpen=function(id,n){return n>=1&&n<=NL&&(n===1||X.stars(id,n-1)>0);};
X.reset=function(){P={};try{localStorage.removeItem(PK);localStorage.removeItem('stickStory');}catch(e){}if(X.storyReset)X.storyReset();sel={};};
var sel={};
function cur(id){if(sel[id]&&X.isOpen(id,sel[id]))return sel[id];var i;for(i=1;i<=NL;i++)if(X.isOpen(id,i)&&!X.stars(id,i))return i;return NL;}
var STAR='<svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0,-10L3,-3L10,-3L4.5,2L6.5,9L0,5L-6.5,9L-4.5,2L-10,-3L-3,-3Z" fill="#FFE600" stroke="#000" stroke-width="1.8" stroke-linejoin="round"/></svg>';
var STAR0=STAR.replace('#FFE600','#ddd');
var LOCK='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2" fill="#777" stroke="#000" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="#000" stroke-width="2.4"/></svg>';
var HEART='<svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20C4 14 2 10 2 7a5 5 0 0 1 10-1 5 5 0 0 1 10 1c0 3-2 7-10 13z" fill="#EE1160" stroke="#000" stroke-width="2"/></svg>';
X.STAR=STAR;
function row3(n){var h='',i;for(i=1;i<=3;i++)h+=i<=n?STAR:STAR0;return h;}
function pic(d){return '<img src="'+A().IMG[d.img]+'" alt="">';}
/* the games menu: the eight series */
X.hub=function(){var L=window.LOS,old=[['wags','Wags','Sky Jump',L.SH.done()],['big','Big Feet','Waterfall Adventure',L.BF.done()],['stick','Stick','Skateboard Adventure',L.SB.done()]],h='<h2>Pick a friend and play!</h2><div class="grid lx-hub">';
 function card(attr,img,who,nm,dn){return '<button class="card bgc" '+attr+' aria-label="'+who+': '+nm+'">'+img+'<b>'+who+'</b><span class="bd">'+nm+'</span><span class="bs">'+dn+' / 30</span></button>';}
 old.forEach(function(o){h+=card('data-a="gpick" data-id="'+o[0]+'"','<img src="'+L.IMG[o[0]]+'" alt="">',o[1],o[2],o[3]);});
 h+=card('data-k="ser" data-v="stretch"',pic(DEF.stretch),'Stretch','Long Arms Adventure',X.doneCount('stretch'));
 h+=card('data-a="gpick" data-id="twig"','<img src="'+L.IMG.twig+'" alt="">','Twiggles','Find the Way Home',L.TQ.total());
 ['rescue','monster','dogs'].forEach(function(id){var d=DEF[id];h+=card('data-k="ser" data-v="'+id+'"',d.icon?d.icon():pic(d),d.who,d.short,X.doneCount(id));});
 return h+'</div>';};
/* level picker for one series */
X.serHTML=function(){var s=S(),id=s.sid,d=DEF[id];if(!d){s.screen='game';s.gm='pick';return X.hub();}
 if(s.sm==='play')return '<div id="lxr"></div>';
 var c=cur(id),h='<div class="sb-menu pop"><div class="sb-head"><div class="sh-mwags">'+(d.icon?d.icon():pic(d))+'</div><div class="sb-hcol"><h2>'+d.name+'</h2><div class="sb-totp">'+STAR+'<b>'+X.total(id)+'</b> stars collected</div><p class="sb-sm">'+X.doneCount(id)+' of '+NL+' games finished</p></div></div><p class="sb-sm">'+d.blurb+'</p>',w,i;
 for(w=0;w<6;w++){h+='<h3 class="wn">World '+(w+1)+': '+d.worlds[w]+'</h3><div class="sb-grid">';
  for(i=w*5+1;i<=w*5+5;i++){var ok=X.isOpen(id,i),st=X.stars(id,i);
   h+='<button class="card sb-t'+(ok?'':' lock')+(i===c?' sel':'')+(st?' fin':'')+'" data-k="ssel" data-lv="'+i+'" aria-pressed="'+(i===c)+'" aria-label="Game '+i+(ok?', '+st+' of 3 stars':', locked, finish game '+(i-1)+' first')+'"><b>'+i+'</b><span class="sb-ts">'+(ok?row3(st):LOCK)+'</span></button>';}
  h+='</div>';}
 VO.next=d.intro+' Pick a game, then press play!';
 return h+'<div class="sb-bar"><div class="sb-sel"><b>Game '+c+'</b><span>'+d.worlds[Math.floor((c-1)/5)]+'</span></div><button class="pink sb-play" data-k="splay">Play</button></div></div>';};
/* ---------------- clicks for everything this file draws ---------------- */
document.addEventListener('click',function(e){var b=e.target.closest&&e.target.closest('[data-k]');if(!b||!window.LOS)return;var k=b.getAttribute('data-k'),v=b.getAttribute('data-v'),s=S(),L=A();
 if(k==='age'){s.age=v;s.ageSet=true;L.saveS();if(s.screen==='age')s.screen='home';L.beep(660,.1);L.render();X.say(['Hello, Little Explorer!','Hello, Young Adventurer!','Hello, Super Explorer!'][X.ag()]+' Let\u2019s play!',1);return;}
 if(k==='ser'){s.screen='ser';s.sid=v;s.sm='lv';L.render();}
 else if(k==='ssel'){var n=+b.getAttribute('data-lv');if(X.isOpen(s.sid,n))sel[s.sid]=n;else X.say('Finish game '+(n-1)+' first!',1);L.render(true);}
 else if(k==='splay'){s.sl=cur(s.sid);s.sm='play';L.render();}
 else if(k==='snext'){if(R&&R.o.cb){var cb=R.o.cb;X.stop();cb();return;}if(s.sl<NL){s.sl++;sel[s.sid]=s.sl;L.render();}else{s.sm='lv';L.render();}}
 else if(k==='sagain'){if(R)start(R.el,R.id,R.n,R.o);}
 else if(k==='slist'){if(R&&R.o.back){var bk=R.o.back;X.stop();bk();return;}s.sm='lv';L.render();}
 else if(k==='tut'){try{localStorage.removeItem('stickTut');}catch(x){}tut={};X.say('Okay! I will show you how to play again.',1);}
 else if(X.storyClick)X.storyClick(k,b);});
X.back=function(){var s=S(),L=A();if(s.screen==='ser'){L.hush();if(s.sm==='play'){X.stop();s.sm='lv';}else{s.screen='game';s.gm='pick';}L.render();return true;}
 if(s.screen==='story'&&X.storyBack)return X.storyBack();return false;};
/* ---------------- drawing kit: bold black outlines and soft, flat colours like the book ---------------- */
var D=X.D={};
D.text=function(c,s,x,y,sz,al,col){c.font='700 '+sz+'px Advert,Trebuchet MS,Verdana,sans-serif';c.textAlign=al||'center';c.textBaseline='alphabetic';c.lineJoin='round';c.lineWidth=Math.max(4,sz*.24);c.strokeStyle='#000';c.strokeText(s,x,y);c.fillStyle=col||'#fff';c.fillText(s,x,y);};
D.star=function(c,x,y,r,col){c.fillStyle=col||'#FFE600';c.strokeStyle='#000';c.lineWidth=Math.max(2,r*.18);c.lineJoin='round';c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,q=i%2?r*.46:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.closePath();c.fill();c.stroke();};
D.sun=function(c,x,y,r,t){c.save();c.translate(x,y);c.rotate((t||0)*.12);c.strokeStyle='#F6A800';c.lineWidth=r*.22;c.lineCap='round';for(var i=0;i<10;i++){var a=i*TAU/10;c.beginPath();c.moveTo(Math.cos(a)*r*1.3,Math.sin(a)*r*1.3);c.lineTo(Math.cos(a)*r*1.72,Math.sin(a)*r*1.72);c.stroke();}c.restore();
 c.fillStyle='#FFE14D';c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.arc(x,y,r,0,TAU);c.fill();c.stroke();
 c.fillStyle='#000';c.beginPath();c.arc(x-r*.34,y-r*.14,r*.09,0,TAU);c.arc(x+r*.34,y-r*.14,r*.09,0,TAU);c.fill();c.lineWidth=3;c.beginPath();c.arc(x,y+r*.08,r*.42,.25,Math.PI-.25);c.stroke();};
D.cloud=function(c,x,y,s,col){var l=[[-34,8,17],[-12,-6,24],[16,-2,21],[38,9,15]],i;c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#000';for(i=0;i<4;i++){c.beginPath();c.arc(l[i][0],l[i][1],l[i][2]+4,0,TAU);c.fill();}c.fillRect(-36,6,76,22);
 c.fillStyle=col||'#fff';for(i=0;i<4;i++){c.beginPath();c.arc(l[i][0],l[i][1],l[i][2],0,TAU);c.fill();}c.fillRect(-34,8,72,16);c.restore();};
D.pine=function(c,x,y,h,crown,trunk){var w=h*.5;c.lineJoin='round';c.strokeStyle='#000';c.lineWidth=4;c.fillStyle=trunk||'#96603A';c.fillRect(x-w*.09,y-h*.24,w*.18,h*.24);c.strokeRect(x-w*.09,y-h*.24,w*.18,h*.24);
 c.fillStyle=crown||'#2E9B5B';for(var i=0;i<3;i++){var by=y-h*.2-i*h*.24,ww=w*(1-i*.24);c.beginPath();c.moveTo(x-ww/2,by);c.lineTo(x,by-h*.36);c.lineTo(x+ww/2,by);c.closePath();c.fill();c.stroke();}};
D.tree=function(c,x,y,h,crown,trunk){c.strokeStyle='#000';c.lineWidth=4;c.lineJoin='round';c.fillStyle=trunk||'#96603A';c.fillRect(x-h*.06,y-h*.5,h*.12,h*.5);c.strokeRect(x-h*.06,y-h*.5,h*.12,h*.5);
 c.fillStyle='#000';[[-.2,-.56,.2],[.2,-.56,.2],[0,-.76,.24]].forEach(function(q){c.beginPath();c.arc(x+q[0]*h,y+q[1]*h,q[2]*h+3,0,TAU);c.fill();});
 c.fillStyle=crown||'#5CBF6A';[[-.2,-.56,.2],[.2,-.56,.2],[0,-.76,.24]].forEach(function(q){c.beginPath();c.arc(x+q[0]*h,y+q[1]*h,q[2]*h,0,TAU);c.fill();});};
D.flower=function(c,x,y,col){c.strokeStyle='#2E7D46';c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-12);c.stroke();c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.arc(x,y-15,5.5,0,TAU);c.fill();c.stroke();};
/* a complete, simple outdoor scene. o: {sky:[top,bottom], gy: ground line, off: scroll, hills, ground:[a,b], night} */
var FCOL=['#EE1160','#FFE600','#fff','#F26B21'];
D.scene=function(c,t,o){o=o||{};var gy=o.gy||360,off=o.off||0,sk=o.sky||['#8FD3FF','#DDF4FF'],g=c.createLinearGradient(0,0,0,gy),i,x;
 g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);c.fillStyle=g;c.fillRect(0,0,W,gy);
 if(o.night){c.fillStyle='#FFF6B0';for(i=0;i<26;i++){c.beginPath();c.arc((i*131)%W,(i*71)%(gy-90)+10,1.6+(i%3)*.5,0,TAU);c.fill();}c.fillStyle='#FFF6B0';c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.arc(690,70,30,0,TAU);c.fill();c.stroke();c.fillStyle=sk[0];c.beginPath();c.arc(703,62,25,0,TAU);c.fill();}
 else D.sun(c,o.sunX||690,o.sunY||72,32,t);
 for(i=0;i<3;i++){x=((i*310+40-off*.12+t*5)%(W+260)+(W+260))%(W+260)-130;D.cloud(c,x,56+i*38+(i%2)*10,.9+i*.14,o.night?'#C9D4F2':'#fff');}
 if(o.hills!==false){c.fillStyle=o.hill||'#A8E0B8';c.strokeStyle='#000';c.lineWidth=4;c.beginPath();c.moveTo(-10,gy+4);for(x=-10;x<=W+10;x+=20)c.lineTo(x,gy-34-Math.sin((x+off*.25)*.008)*26-Math.sin((x+off*.25)*.021+2)*10);c.lineTo(W+10,gy+4);c.closePath();c.fill();c.stroke();
  for(i=0;i<6;i++){x=((i*190+70-off*.25)%(W+240)+(W+240))%(W+240)-120;D.pine(c,x,gy-18,70+(i%3)*18,o.pine||'#7CC79A','#B58A62');}}
 var gg=o.ground||['#8ED36B','#5FB357'];g=c.createLinearGradient(0,gy,0,HT);g.addColorStop(0,gg[0]);g.addColorStop(1,gg[1]);c.fillStyle=g;c.fillRect(0,gy,W,HT-gy);c.fillStyle='#000';c.fillRect(0,gy-3,W,5);
 if(o.flowers!==false){c.strokeStyle='#3F9247';c.lineWidth=3;c.lineCap='round';for(i=0;i<12;i++){x=((i*97+30-off)%(W+60)+(W+60))%(W+60)-30;var yy=gy+14+(i*37)%Math.max(10,HT-gy-24);if(i%3===0)D.flower(c,x,yy+8,FCOL[i%4]);else{c.beginPath();c.moveTo(x-6,yy);c.lineTo(x-3,yy-9);c.moveTo(x,yy);c.lineTo(x,yy-12);c.moveTo(x+6,yy);c.lineTo(x+3,yy-9);c.stroke();}}}};
/* a Balloon Head: a bright egg with two dot eyes and a big smile */
D.bh=function(c,x,y,r,col,mood){c.strokeStyle='#000';c.lineWidth=Math.max(3,r*.13);c.beginPath();c.moveTo(x,y+r*1.1);c.quadraticCurveTo(x+r*.25,y+r*1.6,x-r*.1,y+r*2.1);c.stroke();
 c.fillStyle=col;c.beginPath();c.ellipse(x,y,r*.88,r*1.1,0,0,TAU);c.fill();c.stroke();c.fillStyle='#000';c.beginPath();c.arc(x-r*.3,y-r*.2,r*.1,0,TAU);c.arc(x+r*.3,y-r*.2,r*.1,0,TAU);c.fill();
 c.beginPath();if(mood==='o')c.arc(x,y+r*.35,r*.16,0,TAU);else c.arc(x,y+r*.1,r*.42,.2,Math.PI-.2);c.stroke();};
/* a Forest Dog (or, with gator=true, a Gator Snake): h is how high it has jumped */
D.dog=function(c,x,gy,col,o){o=o||{};var y=gy-(o.h||0),sq=o.crouch?4:0;c.strokeStyle='#000';c.lineWidth=4;c.lineJoin='round';c.fillStyle=col;
 if(o.gator){c.beginPath();c.moveTo(x-16,gy+30);c.quadraticCurveTo(x-22,y+10,x-10,y-18);c.lineTo(x+34,y-30);c.lineTo(x+36,y-14);c.lineTo(x+8,y-4);c.quadraticCurveTo(x+12,y+10,x+14,gy+30);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff';c.beginPath();for(var j=0;j<4;j++){c.moveTo(x+6+j*7,y-9-j*2.4);c.lineTo(x+10+j*7,y-2-j*2.4);c.lineTo(x+13+j*7,y-11-j*2.4);}c.fill();c.stroke();c.fillStyle='#000';c.beginPath();c.arc(x+2,y-16,3.4,0,TAU);c.fill();return;}
 c.beginPath();c.ellipse(x,y-24+sq,30,19-sq,0,0,TAU);c.fill();c.stroke();                                   /* body */
 c.beginPath();c.moveTo(x-26,y-30);c.quadraticCurveTo(x-44,y-52,x-36,y-60);c.stroke();                      /* tail */
 c.fillRect(x-20,y-10,9,12);c.strokeRect(x-20,y-10,9,12);c.fillRect(x+10,y-10,9,12);c.strokeRect(x+10,y-10,9,12);
 var hx=x+26,hy=y-46+sq-(o.h?10:0);c.beginPath();c.moveTo(hx-12,hy-12);c.lineTo(hx-8,hy-30);c.lineTo(hx,hy-14);c.lineTo(hx+8,hy-30);c.lineTo(hx+12,hy-10);c.closePath();c.fill();c.stroke();
 c.beginPath();c.arc(hx,hy,17,0,TAU);c.fill();c.stroke();c.fillStyle='#000';c.beginPath();c.arc(hx-5,hy-4,2.8,0,TAU);c.arc(hx+7,hy-4,2.8,0,TAU);c.fill();
 if(o.happy){c.beginPath();c.arc(hx+1,hy+3,8,.2,Math.PI-.2);c.stroke();}
 else{c.fillStyle='#fff';c.beginPath();c.moveTo(hx-9,hy+5);for(var k=0;k<5;k++){c.lineTo(hx-7+k*4.4,hy+(o.open?14:10));c.lineTo(hx-5+k*4.4,hy+5);}c.closePath();c.fill();c.stroke();}};
D.hearts=HEART;
/* ---------------- the runner: one canvas, a small HUD, a result card ---------------- */
var R=null,IMGS={},tut={};try{tut=JSON.parse(localStorage.getItem('stickTut'))||{};}catch(e){tut={};}
function img(k){var i=IMGS[k];if(!i){i=IMGS[k]=new Image();i.src=A().IMG[k];}return i;}
D.img=function(c,k,x,y,h,flip){var i=img(k);if(!i.complete||!i.naturalWidth)return;var w=i.naturalWidth/i.naturalHeight*h;if(flip){c.save();c.translate(x,0);c.scale(-1,1);c.drawImage(i,-w/2,y-h,w,h);c.restore();}else c.drawImage(i,x-w/2,y-h,w,h);};
function rng(a){return function(){a|=0;a=a+0x6D2B79F5|0;var t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
X.rng=rng;
X.stop=function(){if(!R)return;if(R.raf)cancelAnimationFrame(R.raf);R.hs.forEach(function(h){try{h[0].removeEventListener(h[1],h[2],h[3]);}catch(e){}});clearTimeout(R.tm);R=null;};
X.pause=function(){if(R&&R.raf){cancelAnimationFrame(R.raf);R.raf=0;}};
X.resume=function(){if(R&&!R.raf&&!R.over){R.last=0;R.raf=requestAnimationFrame(frame);}};
document.addEventListener('visibilitychange',function(){if(document.hidden)X.pause();else X.resume();});
X.mount=function(el,id,n,o){if(!el)return;start(el,id,n,o||{});};
function start(el,id,n,o){X.stop();var d=DEF[id],ag=X.ag(),w=Math.floor((n-1)/5);
 el.innerHTML='<div class="lx-wrap"><canvas aria-label="'+d.name+', game '+n+'"></canvas><div class="sh-hud lx-hud"><div class="sh-pill"><span>'+(o.cb?'Story':'Game')+'</span><b>'+(o.label||n)+'</b></div><div class="sh-pill sh-bestp"><span>'+(d.goal||'Goal')+'</span><b id="lx-g"></b></div><div class="sh-pill lx-hp" id="lx-hp" hidden></div></div><div class="sh-veil" id="lx-v" hidden></div></div>';
 var cv=el.querySelector('canvas'),lives=[0,4,3][ag];
 R={el:el,id:id,n:n,o:o,d:d,cv:cv,c:cv.getContext('2d'),hs:[],raf:0,last:0,tm:0,over:false,hits:0,lives:lives,max:lives,endT:0,hintT:0,touched:false,t:0,hud:''};
 var H={ag:ag,n:n,w:w,k:(n-1)%5,W:W,H:HT,D:D,by:X.by,rnd:rng(9000+n*977+id.length*31),say:function(t,p){X.say(t,p);},ev:X.ev,
  good:function(f){A().beep(f||660,.1);},
  star:function(){A().beep(880,.08);setTimeout(function(){A().beep(1175,.1);},80);X.ev(Math.random()<.5?'star':'good');},
  oops:function(){A().beep(220,.2);X.ev('oops');},
  /* a mistake that costs a heart (ages 3-4 never run out) */
  hit:function(){A().beep(200,.25);R.hits++;if(R.max){R.lives--;hearts();if(R.lives<=0){R.g.state='lose';return true;}}X.ev('oops');return false;}};
 R.g=d.make(n,H,o.cfg||{});R.H=H;hearts();
 function on(t,tg,f,op){tg.addEventListener(t,f,op||false);R.hs.push([tg,t,f,op||false]);}
 function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)*W/r.width,(e.clientY-r.top)*HT/r.height];}
 on('pointerdown',cv,function(e){e.preventDefault();try{cv.setPointerCapture(e.pointerId);}catch(x){}A().startM();R.touched=true;var q=pos(e);if(R.g.down&&!R.over)R.g.down(q[0],q[1],e.pointerId);});
 on('pointermove',cv,function(e){var q=pos(e);if(R.g.move&&!R.over)R.g.move(q[0],q[1],e.pointerId,e.buttons>0||e.pointerType==='touch');});
 ['pointerup','pointercancel'].forEach(function(nm){on(nm,cv,function(e){if(R.g.up)R.g.up(e.pointerId);});});
 on('keydown',window,function(e){if(e.repeat||R.over)return;if(e.key===' '||e.key==='ArrowUp'||e.key==='Enter'){if(R.g.down){R.touched=true;R.g.down(W*.75,HT*.5,-1);e.preventDefault();}}else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&R.g.key){R.touched=true;R.g.key(e.key==='ArrowLeft'?-1:1);}});
 on('keyup',window,function(e){if(e.key===' '||e.key==='ArrowUp'||e.key==='Enter'){if(R.g.up)R.g.up(-1);}else if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&R.g.key)R.g.key(0);});
 on('resize',window,size);size();
 var how=(n===1||o.cb?d.intro+' ':'')+d.how(n,H)+(R.g.tip?' '+R.g.tip:'');X.tell(how,true);
 R.raf=requestAnimationFrame(frame);}
function size(){if(!R)return;var el=R.el.firstChild,vw=el.clientWidth||innerWidth,vh=el.clientHeight||innerHeight,s=Math.min(vw/W,vh/HT),dpr=Math.min(2,window.devicePixelRatio||1);
 R.cv.style.width=Math.floor(W*s)+'px';R.cv.style.height=Math.floor(HT*s)+'px';R.cv.width=Math.round(W*s*dpr);R.cv.height=Math.round(HT*s*dpr);R.sc=s*dpr;}
function hearts(){var e=R.el.querySelector('#lx-hp');if(!e)return;if(!R.max){e.hidden=true;return;}e.hidden=false;var h='',i;for(i=0;i<R.max;i++)h+=i<R.lives?HEART:HEART.replace('#EE1160','#ddd');e.innerHTML=h;e.setAttribute('aria-label',R.lives+' hearts left');}
function frame(ts){if(!R)return;R.raf=requestAnimationFrame(frame);var dt=R.last?Math.min(.05,(ts-R.last)/1000):.016;R.last=ts;R.t+=dt;var g=R.g,c=R.c;
 if(!R.over)g.update(dt);
 c.setTransform(R.sc,0,0,R.sc,0,0);g.draw(c);
 /* the animated pointing hand: shows where to touch until the child has a go */
 if(g.hint&&!R.touched&&!R.over){var hp=g.hint,pu=(Math.sin(R.t*5)+1)/2,hx=hp.x+(hp.type==='drag'?Math.sin(R.t*2.2)*90:0),hy=hp.y;c.globalAlpha=.9;c.strokeStyle='#fff';c.lineWidth=5;c.beginPath();c.arc(hx,hy,24+pu*(hp.type==='hold'?4:16),0,TAU);c.stroke();c.globalAlpha=1;
  c.fillStyle='#fff';c.strokeStyle='#000';c.lineWidth=4;c.lineJoin='round';c.beginPath();c.moveTo(hx-5,hy+4-pu*4);c.lineTo(hx-5,hy+38);c.lineTo(hx-18,hy+30);c.lineTo(hx-22,hy+40);c.lineTo(hx-6,hy+62);c.lineTo(hx+22,hy+62);c.lineTo(hx+26,hy+34);c.lineTo(hx+8,hy+28);c.lineTo(hx+8,hy+4-pu*4);c.closePath();c.fill();c.stroke();}
 var hu=g.hud?g.hud():'';if(hu!==R.hud){R.hud=hu;var e=R.el.querySelector('#lx-g');if(e)e.textContent=hu;}
 if(!R.over&&(g.state==='win'||g.state==='lose')){R.endT+=dt;if(R.endT>(g.state==='win'?.9:.5))finish(g.state==='win');}}
function finish(win){R.over=true;var s=S(),id=R.id,n=R.n,o=R.o,v=R.el.querySelector('#lx-v'),st=0,h;
 if(win){st=R.g.rate!=null?(R.g.rate>=.85?3:R.g.rate>=.5?2:1):(R.hits===0?3:R.hits<=1?2:1);if(X.ag()===0&&st<2)st=2;
  if(!o.cb||o.keep){P[id]=P[id]||{};if(st>(P[id][n]|0)){P[id][n]=st;saveP();}}
  [523,659,784,1047].forEach(function(f,i){setTimeout(function(){A().beep(f,.14);},i*110);});X.ev('win',1);
  h='<div class="sh-modal"><div class="sh-wm">'+(R.d.icon?R.d.icon():pic(R.d))+'</div><h2>'+(o.cb?'You did it!':n>=NL?'You finished them all!':'Game '+n+' complete!')+'</h2><div class="lx-stars">'+row3(st)+'</div><button class="pink lx-big" data-k="snext" aria-label="Next">'+ARROW+'</button><div><button data-k="sagain" aria-label="Play again">'+AGAIN+'</button>'+(o.cb?'':'<button data-k="slist" aria-label="All games">'+GRID+'</button>')+'</div></div>';}
 else{X.ev('lose',1);h='<div class="sh-modal"><div class="sh-wm">'+(R.d.icon?R.d.icon():pic(R.d))+'</div><h2>Oops! Let\u2019s try again!</h2><button class="pink lx-big" data-k="sagain" aria-label="Try again">'+AGAIN+'</button><div><button data-k="slist" aria-label="'+(o.cb?'Back':'All games')+'">'+GRID+'</button></div></div>';}
 v.innerHTML=h;v.hidden=false;var b=v.querySelector('.lx-big');if(b)setTimeout(function(){try{b.focus({preventScroll:true});}catch(e){}},60);}
var ARROW='<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/><path d="M3 12h13"/></svg>';
var AGAIN='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.6-5.9"/><path d="M20 4v5h-5"/></svg>';
var GRID='<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>';
X.ICON={arrow:ARROW,again:AGAIN,grid:GRID};
})();
