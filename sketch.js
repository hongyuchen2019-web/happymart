/* BUY MORE, BE HAPPY™ — p5.js game.
   Original user PNG illustrations stay unmodified.
   Extra interface elements are drawn in code.
   Updated pacing + UI adjustments per user feedback. */
const W=960,H=540;
const PAY_AMOUNT=4300;
const REFRESH_COST=200;
const MIN_FURNITURE_SCALE=0.1;
const MAX_FURNITURE_SCALE=1.9;
const REFRESH_BUTTON={x:743,y:469,w:187,h:53};
const CAT_POSTER={x:268,y:28,w:424,h:477};
const CAT_SHOP_BUTTON={x:549,y:420,w:127,h:38};
const CAT_CLOSE_BUTTON={x:648,y:42,w:28,h:28};
const BACKGROUND_ITEMS=new Set(["carpet","squarecarpet","clock","painting","portrait","wallrack"]);
const DISCOUNTS=[15,35,60];
const PAY_INTERVAL=10;
const AD_START_DELAY=5;
const AD_INTERVAL=20;

const imgs={};
const VISIBLE_CROPS={"moneycat_hidden.png":[58,57,149,192],"sofa_pink.png":[73,60,446,211],"coffeetable_yellow.png":[49,97,513,128],"candle_white.png":[82,106,102,87],"lamp_pink.png":[98,65,105,445],"clothrack_white.png":[77,64,208,483],"painting_pink.png":[63,59,161,195],"clothrack_brown.png":[77,64,208,483],"plant_green.png":[66,136,162,376],"shoerack_pink.png":[34,81,237,264],"plant_pink.png":[66,136,162,376],"candle_yellow.png":[82,106,102,87],"clock_yellow.png":[65,76,159,160],"carpet_white.png":[36,185,527,108],"coffeetable_pink.png":[49,97,513,128],"carpet_pink.png":[36,185,527,108],"clock_white.png":[65,76,159,160],"box_white.png":[39,68,192,174],"lamp_green.png":[98,65,105,445],"painting_green.png":[63,59,161,195],"tv_yellow.png":[47,79,205,149],"sofa_yellow.png":[73,60,446,211],"candle_pink.png":[82,106,102,87],"box_brown.png":[39,68,192,174],"tv_green.png":[47,79,205,149],"shoerack_brown.png":[34,81,237,264]};
const C={ink:'#77584c',rose:'#b47e77',light:'#fff9f2',beige:'#f0e6dc',yellow:'#f9df86',green:'#8d9a7e',brown:'#7e5940'};
Object.assign(VISIBLE_CROPS,{"chair_green.png":[79,89,138,265],"chair_white.png":[79,89,138,265],"chair_yellow.png":[79,89,138,265],"coffee_table_brown.png":[57,113,288,218],"coffee_table_pink.png":[57,113,288,218],"coffee_table_yellow.png":[57,113,288,218],"hidden_reward_ad.png":[0,0,800,900],"leaf_green.png":[44,11,191,275],"leaf_pink.png":[51,11,191,275],"mum_pink.png":[88,54,131,209],"mum_white.png":[88,54,131,209],"plant_1.png":[96,95,104,120],"plant_2.png":[97,85,107,124],"portrait.png":[63,59,161,194],"round_table_brown.png":[49,69,217,300],"round_table_pink.png":[49,69,217,300],"square_carpet_brown.png":[110,193,340,74],"square_carpet_colored.png":[110,193,340,74],"vase_pink.png":[84,75,141,151],"vase_white.png":[84,75,141,151],"wall_rack_brown.png":[87,129,231,21],"wall_rack_light_brown.png":[87,129,231,21],"wall_rack_pink.png":[87,129,231,21]});
const HOME_SCALE={
  box:1.45,candle:1.9,clock:1.18,painting:1.18,plant:1.12,lamp:1.0,
  shoerack:1.04,carpet:1.02,coffeetable:1.06,clothrack:1.0,tv:1.08,sofa:1.0,prize:1.15
};
const CATALOG=[
 {kind:'box',name:'Mystery Boxes',price:2400,w:85,h:85,files:['box_white.png','box_brown.png']},
 {kind:'candle',name:'Luxury Candles',price:2700,w:70,h:70,files:['candle_white.png','candle_pink.png','candle_yellow.png']},
 {kind:'clock',name:'Designer Clock',price:3200,w:95,h:95,files:['clock_white.png','clock_yellow.png']},
 {kind:'painting',name:'Abstract Painting',price:3800,w:110,h:110,files:['painting_green.png','painting_pink.png']},
 {kind:'plant',name:'Indoor Plant',price:4700,w:90,h:180,files:['plant_green.png','plant_pink.png']},
 {kind:'lamp',name:'Statement Lamp',price:4900,w:90,h:178,files:['lamp_green.png','lamp_pink.png']},
 {kind:'shoerack',name:'Shoe Storage',price:5100,w:115,h:145,files:['shoerack_brown.png','shoerack_pink.png']},
 {kind:'carpet',name:'Cozy Rug',price:5600,w:210,h:104,files:['carpet_white.png','carpet_pink.png']},
 {kind:'coffeetable',name:'Coffee Table',price:6100,w:210,h:103,files:['coffeetable_pink.png','coffeetable_yellow.png']},
 {kind:'clothrack',name:'Fashion Rack',price:6400,w:95,h:185,files:['clothrack_brown.png','clothrack_white.png']},
 {kind:'tv',name:'Smart TV',price:7200,w:135,h:110,files:['tv_green.png','tv_yellow.png']},
 {kind:'wallrack',name:'Wall Shelf',price:3400,w:145,h:78,files:['wall_rack_pink.png','wall_rack_light_brown.png','wall_rack_brown.png']},
 {kind:'squarecarpet',name:'Woven Rug',price:4900,w:235,h:105,files:['square_carpet_colored.png','square_carpet_brown.png']},
 {kind:'portrait',name:'Portrait',price:3800,w:105,h:122,files:['portrait.png']},
 {kind:'vase',name:'Ceramic Vase',price:2600,w:66,h:92,files:['vase_white.png','vase_pink.png']},
 {kind:'roundtable',name:'Round Table',price:5700,w:150,h:120,files:['round_table_pink.png','round_table_brown.png']},
 {kind:'newplant',name:'Potted Plant',price:4300,w:103,h:155,files:['plant_1.png','plant_2.png']},
 {kind:'mum',name:'Chrysanthemums',price:3300,w:100,h:126,files:['mum_white.png','mum_pink.png']},
 {kind:'leaf',name:'Leaf Arrangement',price:3100,w:96,h:135,files:['leaf_pink.png','leaf_green.png']},
 {kind:'lowtable',name:'Low Coffee Table',price:5900,w:195,h:103,files:['coffee_table_yellow.png','coffee_table_pink.png','coffee_table_brown.png']},
 {kind:'chair',name:'Accent Chair',price:5100,w:118,h:145,files:['chair_yellow.png','chair_white.png','chair_green.png']},
 {kind:'sofa',name:'Dream Sofa',price:8200,w:250,h:125,files:['sofa_pink.png','sofa_yellow.png']}
];
const PRIZE={kind:'prize',name:'Golden Happiness Cat',price:10000,w:115,h:115,files:['moneycat_hidden.png']};
let game;
let ACTIVE_FONT='Trebuchet MS';

function detectAdobeFont(){
  if(!document.fonts)return;
  document.fonts.ready.then(()=>{
    const families=[...document.fonts].map(f=>f.family.replace(/^['\"]|['\"]$/g,''));
    if(families.length){
      ACTIVE_FONT=families[0];
      document.body.style.fontFamily='"'+ACTIVE_FONT+'", "Trebuchet MS", Arial, sans-serif';
    }
  }).catch(()=>{});
}

function preload(){
  imgs['assets_bag button.png']=loadImage('assets/assets_bag button.png');
  imgs['assets_buy button.png']=loadImage('assets/assets_buy button.png');
  imgs['assets_close button.png']=loadImage('assets/assets_close button.png');
  imgs['assets_happy meter.png']=loadImage('assets/assets_happy meter.png');
  imgs['assets_home button.png']=loadImage('assets/assets_home button.png');
  imgs['assets_room.png']=loadImage('assets/assets_room.png');
  imgs['assets_shop.png']=loadImage('assets/assets_shop.png');
  imgs['assets_store button-06.png']=loadImage('assets/assets_store button-06.png');
  imgs['box_brown.png']=loadImage('assets/box_brown.png');
  imgs['box_white.png']=loadImage('assets/box_white.png');
  imgs['candle_pink.png']=loadImage('assets/candle_pink.png');
  imgs['candle_white.png']=loadImage('assets/candle_white.png');
  imgs['candle_yellow.png']=loadImage('assets/candle_yellow.png');
  imgs['carpet_pink.png']=loadImage('assets/carpet_pink.png');
  imgs['carpet_white.png']=loadImage('assets/carpet_white.png');
  imgs['chair_green.png']=loadImage('assets/chair_green.png');
  imgs['chair_white.png']=loadImage('assets/chair_white.png');
  imgs['chair_yellow.png']=loadImage('assets/chair_yellow.png');
  imgs['clock_white.png']=loadImage('assets/clock_white.png');
  imgs['clock_yellow.png']=loadImage('assets/clock_yellow.png');
  imgs['clothrack_brown.png']=loadImage('assets/clothrack_brown.png');
  imgs['clothrack_white.png']=loadImage('assets/clothrack_white.png');
  imgs['coffee_table_brown.png']=loadImage('assets/coffee_table_brown.png');
  imgs['coffee_table_pink.png']=loadImage('assets/coffee_table_pink.png');
  imgs['coffee_table_yellow.png']=loadImage('assets/coffee_table_yellow.png');
  imgs['coffeetable_pink.png']=loadImage('assets/coffeetable_pink.png');
  imgs['coffeetable_yellow.png']=loadImage('assets/coffeetable_yellow.png');
  imgs['hidden_reward_ad.png']=loadImage('assets/hidden_reward_ad.png');
  imgs['lamp_green.png']=loadImage('assets/lamp_green.png');
  imgs['lamp_pink.png']=loadImage('assets/lamp_pink.png');
  imgs['leaf_green.png']=loadImage('assets/leaf_green.png');
  imgs['leaf_pink.png']=loadImage('assets/leaf_pink.png');
  imgs['moneycat_hidden.png']=loadImage('assets/moneycat_hidden.png');
  imgs['mum_pink.png']=loadImage('assets/mum_pink.png');
  imgs['mum_white.png']=loadImage('assets/mum_white.png');
  imgs['painting_green.png']=loadImage('assets/painting_green.png');
  imgs['painting_pink.png']=loadImage('assets/painting_pink.png');
  imgs['plant_1.png']=loadImage('assets/plant_1.png');
  imgs['plant_2.png']=loadImage('assets/plant_2.png');
  imgs['plant_green.png']=loadImage('assets/plant_green.png');
  imgs['plant_pink.png']=loadImage('assets/plant_pink.png');
  imgs['portrait.png']=loadImage('assets/portrait.png');
  imgs['round_table_brown.png']=loadImage('assets/round_table_brown.png');
  imgs['round_table_pink.png']=loadImage('assets/round_table_pink.png');
  imgs['shoerack_brown.png']=loadImage('assets/shoerack_brown.png');
  imgs['shoerack_pink.png']=loadImage('assets/shoerack_pink.png');
  imgs['sofa_pink.png']=loadImage('assets/sofa_pink.png');
  imgs['sofa_yellow.png']=loadImage('assets/sofa_yellow.png');
  imgs['square_carpet_brown.png']=loadImage('assets/square_carpet_brown.png');
  imgs['square_carpet_colored.png']=loadImage('assets/square_carpet_colored.png');
  imgs['tv_green.png']=loadImage('assets/tv_green.png');
  imgs['tv_yellow.png']=loadImage('assets/tv_yellow.png');
  imgs['vase_pink.png']=loadImage('assets/vase_pink.png');
  imgs['vase_white.png']=loadImage('assets/vase_white.png');
  imgs['wall_rack_brown.png']=loadImage('assets/wall_rack_brown.png');
  imgs['wall_rack_light_brown.png']=loadImage('assets/wall_rack_light_brown.png');
  imgs['wall_rack_pink.png']=loadImage('assets/wall_rack_pink.png');
}

function setup(){
  let c=createCanvas(W,H);
  c.parent('game-container');
  c.elt.style.touchAction='none';
  c.elt.addEventListener('pointerdown',event=>{
    if(event.button!==0||!event.isPrimary)return;
    const pos=pointerPosition(event,c.elt);
    handlePress(pos.x,pos.y);
    if(game.drag)c.elt.setPointerCapture(event.pointerId);
  });
  c.elt.addEventListener('pointermove',event=>{
    if(!game.drag||!event.isPrimary)return;
    const pos=pointerPosition(event,c.elt),{item,dx,dy}=game.drag;
    Object.assign(item,roomPosition(pos.x+dx,pos.y+dy,item));
  });
  for(const type of ['pointerup','pointercancel','lostpointercapture']){
    c.elt.addEventListener(type,()=>{game.drag=null;});
  }
  pixelDensity(1);
  textFont(ACTIVE_FONT);
  resetGame();
  detectAdobeFont();
  const b=document.getElementById('soundBtn');
  if(b){
    b.addEventListener('click',()=>{
      game.audio=!game.audio;
      b.textContent=game.audio?'SOUND: ON':'SOUND: OFF';
    });
  }
}

function resetGame(){
  game={
    scene:'intro',elapsed:0,money:20000,totalSpent:0,happiness:50,
    placed:[],bag:[],offers:[],payIn:5,
    adIn:AD_START_DELAY,adCount:0,adChain:0,nextAdIn:null,adOpen:false,finalAdSeen:false,bagOpen:false,drag:null,
    selected:-1,discount:0,prizeStocked:false,purchases:0,feedback:'',
    feedbackTime:0,end:'',audio:true,bootTime:millis(),lastClick:-Infinity
  };
  generateOffers();
}

function createOffer(item){
  return {item:item,file:random(item.files)};
}
function chooseReplacement(slot){
  // Never change the other three shelves when a player buys an item.
  const occupied=new Set(game.offers.filter((_,i)=>i!==slot).map(o=>o.item.kind));
  const candidates=CATALOG.filter(item=>!occupied.has(item.kind));
  return createOffer(random(candidates.length?candidates:CATALOG));
}
function generateOffers(){
  const shuffled=shuffle([...CATALOG]);
  game.offers=shuffled.slice(0,4).map(createOffer);
}
function refreshOffers(){
  if(game.money<REFRESH_COST){notify('NOT ENOUGH CASH TO REFRESH');return;}
  game.money-=REFRESH_COST;
  const previousKinds=new Set(game.offers.map(offer=>offer.item.kind));
  const replacements=shuffle(CATALOG.filter(item=>!previousKinds.has(item.kind)));
  let index=0;
  game.offers=game.offers.map(offer=>offer.item.kind==='prize'?offer:createOffer(replacements[index++]));
  notify('FURNITURE REFRESHED −'+fmt(REFRESH_COST));
}

function replacePurchasedOffer(slot){
  // Buying a product replaces only that shelf slot.
  // The golden cat appears at the first available purchased slot after reaching $100,000.
  const unlocked=game.totalSpent>=100000;
  const prizeOwned=game.bag.some(o=>o.kind==='prize')||game.placed.some(o=>o.kind==='prize');
  const prizeOnShelf=game.offers.some((o,i)=>i!==slot&&o.item.kind==='prize');
  if(unlocked&&!prizeOwned&&!prizeOnShelf){
    game.prizeStocked=true;
    game.offers[slot]=createOffer(PRIZE);
    notify('HIDDEN REWARD UNLOCKED!');
  }else{
    game.offers[slot]=chooseReplacement(slot);
  }
}

function fmt(n){return '$'+Math.floor(n).toLocaleString('en-US');}
let beepCtx;
function playBeep(freq=620,duration=0.085){
 if(!game||!game.audio)return;
 try{
   const AudioCtx=window.AudioContext||window.webkitAudioContext;
   if(!AudioCtx)return;
   beepCtx=beepCtx||new AudioCtx();
   if(beepCtx.state==='suspended')beepCtx.resume();
   const o=beepCtx.createOscillator(),gain=beepCtx.createGain();
   o.type='sine';o.frequency.value=freq;
   gain.gain.setValueAtTime(0.03,beepCtx.currentTime);
   gain.gain.exponentialRampToValueAtTime(0.0001,beepCtx.currentTime+duration);
   o.connect(gain);gain.connect(beepCtx.destination);
   o.start();o.stop(beepCtx.currentTime+duration);
 }catch(e){}
}
function notify(msg){game.feedback=msg;game.feedbackTime=2.8;}

function recurringAdInterval(spent){
  const earlyProgress=Math.min(1,spent/20000);
  const midProgress=Math.min(1,Math.max(0,(spent-20000)/35000));
  const lateProgress=Math.min(1,Math.max(0,(spent-55000)/35000));
  return AD_INTERVAL-4*(earlyProgress+midProgress+lateProgress);
}

function draw(){
  background(236);
  let dt=Math.min(deltaTime/1000,0.05);
  if(game.scene==='intro'){drawIntro();return;}
  if(game.scene==='end'){drawEnd();return;}

  if(game.nextAdIn!==null){
    game.nextAdIn-=dt;
    if(game.nextAdIn<=1e-6){
      game.nextAdIn=null;
      game.adChain++;
      game.adOpen=true;
      if(game.adChain===2)game.finalAdSeen=true;
    }
  }
  const arranging=game.bagOpen||game.selected>=0||game.drag;
  const paused=game.adOpen||(game.totalSpent<65000&&arranging);
  if(!paused){
    game.elapsed+=dt;
    game.payIn-=dt;
    const adRate=game.adCount===0?1:AD_INTERVAL/recurringAdInterval(game.totalSpent);
    game.adIn-=dt*adRate;
    while(game.payIn<=0){
      game.money+=PAY_AMOUNT;
      game.payIn+=PAY_INTERVAL;
      notify('PAYDAY +'+fmt(PAY_AMOUNT));
    }
    const spent=game.totalSpent;
    const earlyProgress=Math.min(1,spent/20000);
    const midProgress=Math.min(1,Math.max(0,(spent-20000)/35000));
    const lateProgress=Math.min(1,Math.max(0,(spent-55000)/35000));
    const finalProgress=Math.min(1,Math.max(0,(spent-90000)/10000));
    const decay=0.42+0.16*earlyProgress+0.39*midProgress+0.88*lateProgress+1.20*finalProgress;
    if(game.scene==='home')game.happiness=Math.max(0,game.happiness-decay*dt);
    if(!arranging && !game.finalAdSeen && game.nextAdIn===null && game.adIn<=1e-6){
      game.adOpen=true;
      game.adChain=0;
      game.discount=0;
      game.adCount++;
      game.adIn=AD_INTERVAL;
    }
    if(game.happiness<=0)finish('loss');
    if(game.scene==='end'){drawEnd();return;}
  }

  if(game.scene==='shop')drawShop(); else drawHome();
  drawHUD();
  if(game.scene==='home')drawNavHome(); else drawNavShop();
  if(game.feedbackTime>0){game.feedbackTime-=dt;drawToast();}
  if(game.bagOpen)drawBag();
  if(game.selected>=0)drawPlacementTip();
  if(game.adOpen)drawAd();
}

function imageAt(file,x,y,w,h){
  let im=imgs[file];
  if(im && im.width>0 && im.height>0){
    if(VISIBLE_CROPS[file]){
      const crop=VISIBLE_CROPS[file];
      image(im,x,y,w,h,crop[0],crop[1],crop[2],crop[3]);
    }else image(im,x,y,w,h);
  }else if(file==='assets_room.png'||file==='assets_shop.png'){
    push();noStroke();fill(file==='assets_room.png'?'#eedbca':'#e6ccc1');rect(x,y,w,h);pop();
  }
}
function shadowBox(x,y,w,h,r=14){noStroke();fill(90,63,53,36);rect(x+3,y+6,w,h,r);fill(C.light);stroke(187,137,124);strokeWeight(1.25);rect(x,y,w,h,r);noStroke();}
function label(txt,x,y,s=16,col=C.ink,align=LEFT,bold=false){push();noStroke();fill(col);textFont(ACTIVE_FONT);textStyle(bold?BOLD:NORMAL);textSize(s);textAlign(align,TOP);text(txt,x,y);pop();}
function button(x,y,w,h,txt,fillcol=C.light,textcol=C.ink,sz=15){push();stroke(C.rose);strokeWeight(1.5);fill(fillcol);rect(x,y,w,h,9);noStroke();fill(textcol);textAlign(CENTER,CENTER);textFont(ACTIVE_FONT);textStyle(BOLD);textSize(sz);text(txt,x+w/2,y+h/2+1);pop();}
function buttonSoft(x,y,w,h,txt){
  push();
  stroke(C.rose);strokeWeight(1.5);fill(255,248,241,220);rect(x,y,w,h,9);
  noStroke();fill(C.ink);textAlign(CENTER,CENTER);textFont(ACTIVE_FONT);textStyle(BOLD);textSize(15);text(txt,x+w/2,y+h/2+1);
  pop();
}

function drawIntro(){
  imageAt('assets_room.png',0,0,W,H);
  fill(255,250,245,229);rect(150,74,660,396,16);stroke(C.rose);noFill();rect(150,74,660,396,16);noStroke();
  label('HAPPYMART™',480,110,37,C.rose,CENTER,true);
  label('BUY MORE, BE HAPPY',480,167,25,C.ink,CENTER,true);
  label('A little shopping never hurt anyone.',480,215,17,C.ink,CENTER);
  label('Earn money. Shop for furniture. Decorate your room.',480,253,16,C.ink,CENTER);
  label('Only PLACED furniture restores happiness.',480,279,16,C.ink,CENTER);
  label('Your happiness will fade faster over time.',480,305,16,C.ink,CENTER);
  button(354,368,252,56,'START SHOPPING',C.yellow,C.ink,20);
}

function drawHUD(){
  fill(255,251,247,238);noStroke();rect(0,0,W,83);
  // Matching the user's original illustrated meter without stretching its built-in fill.
  push();
  stroke(C.rose);strokeWeight(1.4);fill(C.light);rect(19,14,232,54,10);
  noStroke();fill(C.green);textFont(ACTIVE_FONT);textStyle(BOLD);textSize(13);
  textAlign(LEFT,TOP);text('♥ Happiness',30,21);
  fill(C.ink);textAlign(RIGHT,TOP);textSize(16);text(Math.ceil(game.happiness)+'%',240,20);
  fill('#e6d5cf');rect(31,47,208,9,6);
  fill(game.happiness<=30?'#bb6065':'#ab7771');rect(31,47,208*(game.happiness/100),9,6);
  pop();
  label('CASH '+fmt(game.money),340,19,18,C.ink,LEFT,true);
  label('SPENT '+fmt(game.totalSpent)+' / $100,000',340,47,14,C.ink);
  label('TIME '+clock(game.elapsed),754,22,17,C.ink,LEFT,true);
  label('NEXT PAY '+Math.ceil(game.payIn)+'s',754,48,13,C.ink);
}
function clock(t){let m=Math.floor(t/60),s=Math.floor(t%60);return String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');}

function getShopSlots(){
  return [
    {cx:130,bottom:329,btnX:65,btnY:382,btnW:130,btnH:34},
    {cx:355,bottom:329,btnX:290,btnY:382,btnW:130,btnH:34},
    {cx:580,bottom:329,btnX:515,btnY:382,btnW:130,btnH:34},
    {cx:805,bottom:329,btnX:740,btnY:382,btnW:130,btnH:34}
  ];
}
function fitItemToBox(file,maxW,maxH,fallbackW,maxFallbackH){
  let im=imgs[file];
  let iw=im&&im.width?im.width:fallbackW;
  let ih=im&&im.height?im.height:maxFallbackH;
  let ratio=Math.min(maxW/iw,maxH/ih,1);
  return {w:iw*ratio,h:ih*ratio};
}
function visibleSize(file,maxW,maxH,fallbackW,fallbackH){
  let crop=VISIBLE_CROPS[file];
  let im=imgs[file];
  const iw=crop?crop[2]:(im&&im.width?im.width:fallbackW);
  const ih=crop?crop[3]:(im&&im.height?im.height:fallbackH);
  const ratio=Math.min(maxW/iw,maxH/ih);
  return {w:iw*ratio,h:ih*ratio};
}
function currentPrice(item){return Math.round(item.price*(item.kind==='prize'?1:0.9)*(1-game.discount/100)/100)*100;}

function drawShop(){
  imageAt('assets_shop.png',0,0,W,H);
  label("TODAY'S HAPPY DEALS",480,93,23,C.ink,CENTER,true);
  label('A new item appears after every purchase',480,122,13,C.ink,CENTER);
  for(let i=0;i<4;i++){
    const x=32+i*233,y=155,offer=game.offers[i],item=offer.item;
    shadowBox(x,y,216,285);
    const imgBox=visibleSize(offer.file,147,143,item.w,item.h);
    imageAt(offer.file,x+108-imgBox.w/2,y+11+(146-imgBox.h)/2,imgBox.w,imgBox.h);
    if(item.kind==='prize')label('HIDDEN REWARD',x+108,y+4,11,C.rose,CENTER,true);
    label(item.name,x+108,y+167,15,C.ink,CENTER,true);
    if(game.discount>0){
      label(fmt(Math.round(item.price*(item.kind==='prize'?1:0.9)/100)*100),x+46,y+198,12,C.rose,LEFT);
      stroke(C.rose);strokeWeight(1);line(x+44,y+209,x+99,y+209);noStroke();
      label(fmt(currentPrice(item)),x+185,y+193,17,C.ink,RIGHT,true);
    }else label(fmt(currentPrice(item)),x+108,y+194,19,C.ink,CENTER,true);
    button(x+36,y+234,144,39,'BUY',C.yellow,C.ink,17);
  }
  drawShopFooter();
  button(32,469,174,53,'HOME');
  const refresh=REFRESH_BUTTON;
  button(refresh.x,refresh.y,refresh.w,refresh.h,'REFRESH · '+fmt(REFRESH_COST));
}

function layeredFurniture(){
  return [...game.placed.filter(p=>BACKGROUND_ITEMS.has(p.kind)),
          ...game.placed.filter(p=>!BACKGROUND_ITEMS.has(p.kind))];
}

function pointerPosition(event,canvas){
  const rect=canvas.getBoundingClientRect();
  return {x:(event.clientX-rect.left)*W/rect.width,y:(event.clientY-rect.top)*H/rect.height};
}

function furnitureAt(x,y){
  return layeredFurniture().reverse().find(item=>{
    const px=(x-item.x+item.w/2)/item.w,py=(y-item.y+item.h/2)/item.h;
    if(px<0||px>=1||py<0||py>=1)return false;
    const im=imgs[item.file];
    if(!im)return true;
    const [left,top,width,height]=VISIBLE_CROPS[item.file]||[0,0,im.width,im.height];
    return im.get(left+Math.floor(px*width),top+Math.floor(py*height))[3]>24;
  });
}

function drawHome(){
  imageAt('assets_room.png',0,0,W,H);
  for(const p of layeredFurniture()){imageAt(p.file,p.x-p.w/2,p.y-p.h/2,p.w,p.h);}
  label('MY HAPPY HOME',480,95,19,C.ink,CENTER,true);
  if(game.placed.length===0)label('Your room feels a little empty...',480,215,17,C.ink,CENTER);
}

function drawShopFooter(){
  fill(255,250,246,235);noStroke();rect(0,457,W,83);
  stroke(C.rose);line(0,457,W,457);noStroke();
}
function drawOriginalNavButton(file,x,y,w,h){
  const im=imgs[file];
  if(im&&im.width>0){
    // The supplied button art has transparent padding; crop only at draw time.
    image(im,x,y,w,h,73,93,403,114);
  }else{
    button(x,y,w,h,file.includes('bag')?'BAG':'STORE');
  }
}
function drawNavHome(){
  drawOriginalNavButton('assets_bag button.png',30,469,185,53);
  drawOriginalNavButton('assets_store button-06.png',743,469,187,53);
  if(game.bag.length>0){
    push();noStroke();fill(C.rose);ellipse(199,473,25,25);
    fill('#ffffff');textAlign(CENTER,CENTER);textSize(12);textStyle(BOLD);
    text(game.bag.length,199,473);pop();
  }
}
function drawNavShop(){}

function drawToast(){
  let w=360;
  push();fill(119,79,71,228);noStroke();rect((W-w)/2,80,w,29,8);
  label(game.feedback,W/2,84,13,'#fffaf3',CENTER,true);pop();
}

function drawBag(){
  fill(78,50,43,92);rect(0,83,W,374);
  shadowBox(65,141,830,304,12);
  label('YOUR BAG  •  CLICK AN ITEM, THEN PLACE IT IN YOUR ROOM',480,160,17,C.ink,CENTER,true);
  label('Use mouse wheel or +/- to resize before placing.',480,182,12,C.rose,CENTER);
  if(game.bag.length===0)label('Nothing here yet. Visit the store!',480,283,19,C.rose,CENTER);
  for(let i=0;i<Math.min(12,game.bag.length);i++){
    let x=93+(i%6)*129,y=207+Math.floor(i/6)*105;
    fill('#f6ece1');stroke(C.rose);rect(x,y,110,93,9);noStroke();
    let b=game.bag[i],size=visibleSize(b.file,74,68,b.baseW,b.baseH);
    imageAt(b.file,x+(110-size.w)/2,y+4,size.w,size.h);
    label((i+1)+'. '+b.name.slice(0,11),x+55,y+75,10,C.ink,CENTER);
  }
  button(727,393,137,39,'CLOSE');
}

function drawPlacementTip(){
  fill(255,250,243,245);stroke(C.rose);strokeWeight(1.2);rect(185,88,590,69,10);noStroke();
  const b=game.bag[game.selected];
  if(!b)return;
  label('PLACE: '+b.name,202,100,14,C.ink,LEFT,true);
  label('Click anywhere on wall or floor. Scroll to resize.',202,126,12,C.ink);
  button(601,97,43,43,'−',C.light,C.ink,22);
  label(Math.round(100*(b.scale-MIN_FURNITURE_SCALE)/(MAX_FURNITURE_SCALE-MIN_FURNITURE_SCALE))+'%',675,111,14,C.ink,CENTER,true);
  button(706,97,43,43,'+',C.light,C.ink,22);
  push();tint(255,170);
  const pos=roomPosition(mouseX,mouseY,b);
  imageAt(b.file,pos.x-b.w/2,pos.y-b.h/2,b.w,b.h);
  pop();
}

function roomPosition(x,y,b){
  return {
    x:constrain(x,Math.min(b.w/2,W/2),W-Math.min(b.w/2,W/2)),
    y:constrain(y,83+Math.min(b.h/2,220),H-Math.min(b.h/2,220))
  };
}

function isCatPoster(){
  return game.adCount===1&&game.adChain===0;
}

function hits(x,y,box){
  return x>=box.x&&x<=box.x+box.w&&y>=box.y&&y<=box.y+box.h;
}

function drawAd(){
  fill(80,53,52,145);noStroke();rect(0,0,W,H);
  if(isCatPoster()){
    const poster=CAT_POSTER,shop=CAT_SHOP_BUTTON,close=CAT_CLOSE_BUTTON;
    imageAt('hidden_reward_ad.png',poster.x,poster.y,poster.w,poster.h);
    button(shop.x,shop.y,shop.w,shop.h,'SHOP • 15% OFF',C.yellow,C.ink,12);
    button(close.x,close.y,close.w,close.h,'×',C.light,C.ink,20);
    return;
  }
  const final=game.adChain===2;
  shadowBox(260,67,440,407,12);
  if(final){
    push();noFill();stroke('#e4a73f');strokeWeight(5);rect(262,69,436,403,12);pop();
  }
  imageAt('assets_close button.png',644,74,41,41);
  label(final?'FINAL DISCOUNT':'A SPECIAL DEAL JUST FOR YOU!',480,92,23,C.rose,CENTER,true);
  label(DISCOUNTS[game.adChain]+'% OFF',480,137,57,C.rose,CENTER,true);
  label(final?'Close this and the offer will never return.':'Happiness is only one purchase away.',480,231,16,C.ink,CENTER,final);
  button(321,309,318,55,'SHOP NOW',C.yellow,C.ink,18);
  if(final)button(321,382,318,42,'CLOSE FINAL OFFER',C.light,C.ink,14);
  else label('Close to see the next offer.',480,391,13,C.rose,CENTER);
}
function finish(ending){game.scene='end';game.end=ending;game.adOpen=false;game.bagOpen=false;game.selected=-1;game.drag=null;}
function drawEnd(){
  imageAt('assets_room.png',0,0,W,H);
  for(const p of layeredFurniture())imageAt(p.file,p.x-p.w/2,p.y-p.h/2,p.w,p.h);
  fill(255,249,244,231);rect(130,110,700,320,18);stroke(C.rose);noFill();rect(130,110,700,320,18);noStroke();
  const e=game.end;
  if(e==='loss'){
    label('NOT HAPPY ENOUGH',480,144,36,C.rose,CENTER,true);
    label('Your happiness has expired.',480,216,21,C.ink,CENTER);
    label('Please try shopping again.',480,250,18,C.ink,CENTER);
  }else if(e==='prize'){
    label('THE PERFECT LIFE',480,142,37,C.rose,CENTER,true);
    label('Congratulations! You have achieved the perfect life.',480,210,18,C.ink,CENTER);
    label('You own everything. Can you still see your room?',480,246,17,C.ink,CENTER);
  }else{
    label('NO, THANK YOU',480,146,39,C.rose,CENTER,true);
    label('You do not need to buy happiness.',480,218,22,C.ink,CENTER);
    label('You chose to stop the offers.',480,253,17,C.ink,CENTER);
  }
  label('Spent '+fmt(game.totalSpent)+'   •   '+game.placed.length+' items placed   •   '+clock(game.elapsed),480,298,14,C.ink,CENTER);
  button(274,355,196,52,'REPLAY GAME',C.yellow,C.ink,16);
  button(490,355,196,52,'SAVE ROOM PNG',C.light,C.ink,15);
}

function defaultHomeScale(item){return HOME_SCALE[item.kind] || 1;}

function handlePress(x,y){
  if(millis()-game.lastClick<160)return;
  game.lastClick=millis();

  if(x<0||x>W||y<0||y>H)return;

  if(game.scene==='intro'){
    if(x>350&&x<607&&y>368&&y<425){game.scene='home';game.adIn=AD_START_DELAY;playBeep(540);notify('WELCOME HOME!');}
    return;
  }
  if(game.scene==='end'){
    if(y>355&&y<409){
      if(x>274&&x<470){resetGame();playBeep(560);}
      else if(x>490&&x<686)saveRoomImage();
    }
    return;
  }
  if(game.adOpen){
    const poster=isCatPoster();
    const close=poster?hits(x,y,CAT_CLOSE_BUTTON):x>638&&x<692&&y>66&&y<126;
    const closeFinal=game.adChain===2&&x>321&&x<639&&y>382&&y<424;
    if(close||closeFinal){
      if(game.adChain===2){finish('freedom');return;}
      game.nextAdIn=game.adChain===0?5:3;
      game.adOpen=false;
      return;
    }
    if(poster?hits(x,y,CAT_SHOP_BUTTON):x>320&&x<641&&y>309&&y<365){
      game.discount=DISCOUNTS[game.adChain];
      game.adOpen=false;game.bagOpen=false;game.selected=-1;game.drag=null;
      game.scene='shop';game.adChain=0;notify('FLASH DEAL ACTIVATED!');
    }
    return;
  }
  if(game.selected>=0){
    if(game.scene==='home'&&y>=83&&y<=H){
      if(y>=88&&y<=157&&x>=185&&x<=775){
        if(x>=601&&x<=644&&y>=97&&y<=140)resizeSelected(0.88);
        else if(x>=706&&x<=749&&y>=97&&y<=140)resizeSelected(1.12);
        return;
      }
      let b=game.bag[game.selected];
      if(b){
        let p=roomPosition(x,y,b);
        game.placed.push({...b,...p});
        playBeep(760);
        game.bag.splice(game.selected,1);
        let gain=Math.max(3.5,10*Math.exp(-game.purchases/21));
        game.happiness=Math.min(100,game.happiness+gain);
        game.selected=-1;
        notify('+'+gain.toFixed(1)+' HAPPINESS');
        if(b.kind==='prize')finish('prize');
      }
      return;
    }else{game.selected=-1;return;}
  }

  if(game.bagOpen){
    if(x>727&&x<870&&y>390&&y<440){game.bagOpen=false;return;}
    if(y>=207&&y<405){
      let col=Math.floor((x-93)/129),row=Math.floor((y-207)/105),idx=row*6+col;
      if(col>=0&&col<6&&row>=0&&row<2&&idx<game.bag.length&&x>93+col*129&&x<203+col*129){
        game.selected=idx;
        game.bagOpen=false;
        notify('CLICK IN ROOM TO PLACE');
      }
    }
    return;
  }

  if(game.scene==='home'){
    if(y>466&&y<535){
      if(x>25&&x<219){game.bagOpen=true;return;}
      if(x>739&&x<937){game.scene='shop';return;}
    }
    if(y>=83){
      const item=furnitureAt(x,y);
      if(item){
        game.placed.splice(game.placed.indexOf(item),1);
        game.placed.push(item);
        game.drag={item,dx:item.x-x,dy:item.y-y};
      }
    }
    return;
  }

  if(game.scene==='shop'){
    if(hits(x,y,REFRESH_BUTTON)){refreshOffers();return;}
    if(y>464&&y<530){
      if(x>28&&x<210){game.scene='home';return;}
    }
    for(let i=0;i<4;i++){
      const bx=32+i*233+36,by=155+234;
      if(x>bx&&x<bx+144&&y>by&&y<by+39){buy(game.offers[i]);return;}
    }
  }
}

function buy(offer){
  const slot=game.offers.indexOf(offer);
  if(slot<0)return;
  let item=offer.item, price=currentPrice(item);
  if(game.bag.length>=12){notify('BAG FULL — PLACE YOUR FURNITURE');return;}
  if(game.money<price){notify('NOT ENOUGH CASH — WAIT FOR PAYDAY');return;}
  if(item.kind==='prize'&&game.bag.some(a=>a.kind==='prize')){notify('YOUR PRIZE IS IN THE BAG');return;}
  game.money-=price;
  game.totalSpent+=price;
  game.discount=0;
  game.purchases++;
  playBeep(690);
  const size=visibleSize(offer.file,item.w,item.h,item.w,item.h);
  const scale=defaultHomeScale(item);
  game.bag.push({
    kind:item.kind,name:item.name,file:offer.file,
    baseW:size.w,baseH:size.h,scale:scale,
    w:size.w*scale,h:size.h*scale
  });
  notify(item.name.toUpperCase()+' ADDED TO BAG');
  replacePurchasedOffer(slot);
}

function resizeSelected(mult){
  if(game.selected<0 || !game.bag[game.selected]) return;
  const b=game.bag[game.selected];
  b.scale=constrain(b.scale*mult,MIN_FURNITURE_SCALE,MAX_FURNITURE_SCALE);
  b.w=b.baseW*b.scale;
  b.h=b.baseH*b.scale;
}

function keyPressed(){
  if(game && game.scene==='end' && (key==='r'||key==='R')){resetGame();return false;}
  if(keyCode===ESCAPE){if(game.selected>=0){game.selected=-1;}else if(game.bagOpen)game.bagOpen=false;}
  if(game.selected>=0){
    if(key==='+'||key==='=') resizeSelected(1.08);
    if(key==='-'||key==='_') resizeSelected(0.92);
  }
}
function mouseWheel(event){
  if(game && game.selected>=0){
    resizeSelected(event.delta<0?1.05:0.95);
    return false;
  }
}

// Downloads are triggered only by a click on the end-screen buttons.
function saveRoomImage(){
  const pg=createGraphics(1920,1080);
  const bg=imgs['assets_room.png'];
  if(bg)pg.image(bg,0,0,1920,1080);else{pg.background('#cba79e');}
  for(const p of layeredFurniture()){
    const im=imgs[p.file];
    if(!im)continue;
    const crop=VISIBLE_CROPS[p.file];
    if(crop)pg.image(im,(p.x-p.w/2)*2,(p.y-p.h/2)*2,p.w*2,p.h*2,...crop);
    else pg.image(im,(p.x-p.w/2)*2,(p.y-p.h/2)*2,p.w*2,p.h*2);
  }
  save(pg,'Buy_More_Be_Happy_My_Room.png');
  pg.remove();
}
