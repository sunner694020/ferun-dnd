const REGIONS = [
  { id:'plains', name:'中央平原', type:'city', priceMult:1.0, boss:{name:'哥布林督軍',row:'mid',hp:45,atk:8,tauntDc:11}, sBoss70:{name:'墮落執政官・瓦倫',row:'back',hp:110,atk:16,tauntDc:15}, sBoss90:{name:'灰燼大執政官・莫格',row:'back',hp:185,atk:24,tauntDc:17}, guards:[{name:'盾衛哥布林',row:'front',hp:28,atk:6,tauntDc:12},{name:'哥布林薩滿',row:'back',hp:22,atk:7,tauntDc:0}] },
  { id:'north', name:'北方極地', type:'town', priceMult:1.4, boss:{name:'霜狼群首・白牙',row:'front',hp:78,atk:13,tauntDc:14}, sBoss70:{name:'寒霜巨人族長',row:'front',hp:140,atk:20,tauntDc:16}, sBoss90:{name:'永凍巫妖・伊絲',row:'back',hp:205,atk:26,tauntDc:17}, guards:[{name:'霜狼',row:'front',hp:40,atk:9,tauntDc:12},{name:'冰原獵手',row:'mid',hp:38,atk:11,tauntDc:0}] },
  { id:'swamp', name:'南方沼澤', type:'town', priceMult:1.4, boss:{name:'食人魔領主',row:'front',hp:68,atk:12,tauntDc:13}, sBoss70:{name:'腐化大祭司・梅琳',row:'back',hp:125,atk:18,tauntDc:15}, sBoss90:{name:'沼澤巨龍・黑鱗',row:'front',hp:215,atk:28,tauntDc:18}, guards:[{name:'泥沼食屍鬼',row:'front',hp:34,atk:8,tauntDc:12},{name:'腐毒巫醫',row:'back',hp:28,atk:9,tauntDc:0}] },
  { id:'bay', name:'東方海灣', type:'city', priceMult:1.0, boss:{name:'海盜船長・紅鬍子',row:'mid',hp:64,atk:12,tauntDc:12}, sBoss70:{name:'幽靈船長・布萊克',row:'mid',hp:130,atk:19,tauntDc:15}, sBoss90:{name:'深海巨妖之影',row:'front',hp:210,atk:27,tauntDc:18}, guards:[{name:'水手刀客',row:'front',hp:32,atk:8,tauntDc:11},{name:'火銃手',row:'back',hp:26,atk:11,tauntDc:0}] },
  { id:'west', name:'西部山區', type:'town', priceMult:1.4, boss:{name:'黑鐵礦賊首領',row:'mid',hp:72,atk:13,tauntDc:13}, sBoss70:{name:'黑鐵堡督軍・雷恩',row:'front',hp:145,atk:21,tauntDc:16}, sBoss90:{name:'裂山泰坦・石心',row:'front',hp:230,atk:29,tauntDc:19}, guards:[{name:'重裝礦工',row:'front',hp:38,atk:9,tauntDc:13},{name:'擲彈手',row:'back',hp:28,atk:12,tauntDc:0}] },
  { id:'island', name:'東南海島', type:'town', priceMult:1.5, boss:{name:'雙足飛龍首領',row:'mid',hp:98,atk:17,tauntDc:14}, sBoss70:{name:'深淵邪術主祭',row:'back',hp:155,atk:23,tauntDc:16}, sBoss90:{name:'裂隙之主・滿月終局',row:'back',hp:260,atk:32,tauntDc:20}, guards:[{name:'礁石翼蜥',row:'front',hp:48,atk:12,tauntDc:13},{name:'深潛祭司',row:'back',hp:36,atk:14,tauntDc:0}] }
];
const CLASSES = {
  fighter:{name:'戰士',tier:'basic',mpInit:0,mpPerLv:0,chaRegen:false,row:'front',branches:['戰鬥大師','冠軍勇士','奧法騎士']},
  rogue:{name:'遊蕩者',tier:'basic',mpInit:0,mpPerLv:0,chaRegen:false,row:'mid',branches:['刺客','詭術師','盜賊']},
  cleric:{name:'牧師',tier:'basic',mpInit:6,mpPerLv:3,chaRegen:false,row:'mid',branches:['生命領域','光明領域','戰爭領域']},
  wizard:{name:'法師',tier:'basic',mpInit:6,mpPerLv:3,chaRegen:false,row:'back',branches:['塑能學派','預言學派','召喚學派']},
  sorcerer:{name:'術士',tier:'rare',mpInit:10,mpPerLv:4,chaRegen:true,row:'back',branches:['龍脈術士','狂野魔法','畸變心智']},
  bard:{name:'吟遊詩人',tier:'rare',mpInit:6,mpPerLv:3,chaRegen:true,row:'mid',branches:['逸聞學院','勇氣學院','低語學院']},
  ranger:{name:'遊俠',tier:'rare',mpInit:4,mpPerLv:2,chaRegen:false,row:'mid',branches:['馴獸師','幽域追蹤者','獵人']},
  paladin:{name:'聖騎士',tier:'ultra',mpInit:4,mpPerLv:2,chaRegen:true,row:'front',branches:['奉獻之誓','復仇之誓','破誓者']},
  druid:{name:'德魯伊',tier:'ultra',mpInit:6,mpPerLv:3,chaRegen:false,row:'mid',branches:['月亮結社','土地結社','孢子結社']},
  monk:{name:'武僧',tier:'ultra',mpInit:0,mpPerLv:0,chaRegen:false,row:'front',branches:['散打宗','暗影宗','日魂宗']},
  barbarian:{name:'野蠻人',tier:'hero',mpInit:0,mpPerLv:0,chaRegen:false,row:'front',branches:['狂戰士','圖騰武士','狂熱者']},
  warlock:{name:'邪術師',tier:'hero',mpInit:4,mpPerLv:1,chaRegen:true,row:'back',branches:['魔鬼宗主','不死宗主','咒劍宗主']},
  artificer:{name:'奇械師',tier:'hero',mpInit:4,mpPerLv:2,chaRegen:false,row:'mid',branches:['戰匠','砲手','煉金師']}
};
const ALIGNMENTS = {
  LG:{name:'守序善良',pers:[['鐵壁衛士','輝光戰犬'],['慈悲醫者','治癒真言'],['審判騎士','信念鎖鏈']],spells:['聖光侍從','輝光戰犬','熾天使化身','聖火術','曳光彈','黎明烈焰','治癒真言','虔誠護盾','聖療結界','命令術','信念鎖鏈','神聖威懾']},
  NG:{name:'中立善良',pers:[['溫柔守林人','林地守衛狼'],['救贖行者','生命守護結界'],['和解智者','安撫術']],spells:['微光精靈','林地守衛狼','自然守護樹人','自然鞭擊','月光射線','日炎轟擊','舒緩微風','生命守護結界','集體療癒術','迷霧掩護','安撫術','生命藤蔓陣']},
  CG:{name:'混亂善良',pers:[['熱血俠盜','雷霆突襲'],['自由靈媒','不羈風精'],['叛逆號手','豪氣激勵']],spells:['不羈風精','義盜幻影','嵐之元素','疾風飛刃','雷霆突襲','破曉雷罰','自由疾步','豪氣激勵','不屈戰歌','沙塵迷眼','震耳咆哮','狂風絕域']},
  LN:{name:'守序中立',pers:[['冷血精算師','精準力場彈'],['律法守衛','發條鐵衛'],['沉默法官','法術沉默區']],spells:['發條鐵衛','律法傀儡','秩序裁決者','精準力場彈','共振射線','裁決光柱','心智校正','幾何力場盾','絕對秩序場','遲緩印記','法術沉默區','時間凝滯']},
  TN:{name:'絕對中立',pers:[['隨緣過客','灰岩守衛'],['天秤觀察者','平衡天秤'],['惜生隱士','樹皮護體']],spells:['石膚小精靈','灰岩守衛','原初土元素','碎石投射','平衡天秤','萬象歸元','樹皮護體','適應光環','自然復甦','泥濘術','催眠粉塵','大地裂隙']},
  CN:{name:'混亂中立',pers:[['樂子人','惡作劇小鬼'],['賭徒法師','混沌箭'],['瘋狂戲法師','滑溜油膩']],spells:['惡作劇小鬼','幻象分身','狂野魔靈','混沌箭','跳躍電弧','狂亂風暴','閃爍微光','迷蹤步','命運骰改寫','滑溜油膩','瘋狂耳語','變形術']},
  LE:{name:'守序邪惡',pers:[['冷面處刑者','暗影飛彈'],['契約奴役者','契約骨衛'],['鐵腕拷問官','暗黑鎖鏈']],spells:['契約骨衛','黑鐵執刑官','煉獄典獄長','冷血穿刺','暗影飛彈','處決之印','利己護罩','契約代償','支配裝甲','威逼宣言','暗黑鎖鏈','絕望領域']},
  NE:{name:'中立邪惡',pers:[['惜命投機者','裝死隱匿'],['毒牙暗殺者','毒針暗襲'],['卑劣替罪師','替罪稻草人']],spells:['替罪稻草人','瘴氣毒蛛','深淵影魔','酸液飛濺','毒針暗襲','死靈枯萎','裝死隱匿','毒霧帷幕','暗影化身','卑劣致盲','恐慌毒氣','背叛低語']},
  CE:{name:'混亂邪惡',pers:[['狂熱縱火犯','魔法飛彈'],['血祭瘋子','血祭護盾'],['深淵破壞神','煉獄獵犬']],spells:['腐敗骷髏','煉獄獵犬','淵獄魔鬼','火焰箭','魔法飛彈','煉獄火球','暗影汲取','血祭護盾','狂戰不死','惡毒嘲笑','恐懼嚎叫','精神崩潰']}
};
const HERO_SKILLS = [
  {id:'slash',name:'武器重擊',mp:0,type:'dmg',mult:1.0,desc:'基礎近戰｜0 MP'},
  {id:'arrow',name:'精準射擊',mp:0,type:'bow',mult:1.15,desc:'耗1箭｜穿透+等級傷'},
  {id:'mm',name:'魔法飛彈',mp:2,type:'dmg_bypass',mult:1.4,desc:'低階2MP｜必中破嘲諷'},
  {id:'heal',name:'治癒真言',mp:2,type:'heal',mult:1.3,desc:'低階2MP｜治療傷者'},
  {id:'summon',name:'召喚護衛',mp:4,type:'summon',mult:1.0,desc:'中階4MP｜前排嘲諷'},
  {id:'nova',name:'黎明/煉獄轟擊',mp:6,type:'aoe',mult:1.8,desc:'高階6MP｜全體打擊'}
];

let state = {
  regionId:'plains', gold:180, food:6, arrows:15, potions:3,
  hero:{id:'hero',name:'卡魯',classKey:'wizard',branch:'預言學派',alignKey:'LG',multiclass:[],lv:1,exp:0,hp:36,maxHp:36,mp:10,maxMp:10,chaMod:2,wisMod:2,armorType:'cloth',weaponPlus:0,armorPlus:0,spellbook:['魔法飛彈','治癒真言','護盾術']},
  companions:[makeNPC('fighter','LG',0), makeNPC('cleric','NG',1)],
  temp6:null,
  combat:{active:false,allies:[],enemies:[],initOrder:[],turnIdx:0,eventTier:0,selectedEnemyId:null}
};

function makeNPC(ck, ak, pi, isTemp=false){
  const c=CLASSES[ck], al=ALIGNMENTS[ak], p=al.pers[pi%3];
  const names=['艾倫','薇安','羅德里克','萊娜','馬庫斯','瑟蕾娜','卡爾','伊芙'];
  return {
    id:'n_'+Math.random().toString(36).slice(2,8), name:names[Math.floor(Math.random()*names.length)],
    classKey:ck, className:c.name, row:c.row, alignKey:ak, alignName:al.name, persName:p[0], sigSkill:p[1],
    skills:[p[1], c.name+'基礎技', al.spells[Math.floor(Math.random()*12)], al.spells[Math.floor(Math.random()*12)]],
    aiMode:'auto', isTemp, hp:c.row==='front'?42:30, maxHp:c.row==='front'?42:30, mp:c.mpInit?c.mpInit+2:0, maxMp:c.mpInit?c.mpInit+2:0, tauntDc:c.row==='front'?13:0
  };
}
const getRegion=()=>REGIONS.find(r=>r.id===state.regionId);
function logMsg(h){const b=document.getElementById('log-box'),d=document.createElement('div');d.innerHTML=h;b.appendChild(d);b.scrollTop=b.scrollHeight;}
function clearLog(){document.getElementById('log-box').innerHTML='';}
function updateHUD(){document.getElementById('hud-gold').textContent=state.gold;document.getElementById('hud-food').textContent=state.food;document.getElementById('hud-arrows').textContent=state.arrows;document.getElementById('hud-pot').textContent=state.potions;}
function switchTab(t){
  document.querySelectorAll('.tab-view').forEach(e=>e.classList.remove('active'));
  document.querySelectorAll('nav.bottom-nav button').forEach(e=>e.classList.remove('active'));
  document.getElementById('tab-'+t).classList.add('active');
  document.getElementById('nav-'+t).classList.add('active');
  if(t==='town')renderTown(); if(t==='team')renderTeam(); if(t==='combat')renderCombat();
}
function initCreateModal(){
  const cc=document.getElementById('c-class'), cb=document.getElementById('c-branch'), ca=document.getElementById('c-align');
  cc.innerHTML=Object.keys(CLASSES).map(k=>`<option value="${k}">${CLASSES[k].name}${CLASSES[k].tier==='hero'?'（主角限定）':''}</option>`).join('');
  cc.onchange=()=>{cb.innerHTML=CLASSES[cc.value].branches.map(b=>`<option>${b}</option>`).join('');};
  cc.value='wizard'; cc.onchange();
  ca.innerHTML=Object.keys(ALIGNMENTS).map(k=>`<option value="${k}">${ALIGNMENTS[k].name} (${k})</option>`).join('');
}
function confirmCreateHero(){
  const ck=document.getElementById('c-class').value, c=CLASSES[ck];
  state.hero.name=document.getElementById('c-name').value.trim()||'無名勇者';
  state.hero.classKey=ck;
  state.hero.branch=document.getElementById('c-branch').value;
  state.hero.alignKey=document.getElementById('c-align').value;
  state.hero.armorType=document.getElementById('c-armor').value;
  state.hero.maxMp=c.mpInit?c.mpInit+3:0; state.hero.mp=state.hero.maxMp;
  document.getElementById('modal-create').style.display='none';
  updateHUD(); renderTeam(); renderTown(); startEncounter(false,0);
}
function resetHero(){document.getElementById('modal-create').style.display='flex';}
function applyDamage(target, raw, label){
  const dmg=Math.max(1,Math.round(raw));
  target.hp=Math.max(0,target.hp-dmg);
  if(target.hp<=0){target.hp=0;target.dead=true;logMsg(`${label} 造成 <b class="c-gold">${dmg}</b> → <b class="c-bad">☠️ ${target.name} 已擊殺！</b>`);}
  else{logMsg(`${label} 對 ${target.name} 造成 <b>${dmg}</b>（${target.hp}/${target.maxHp}）`);}
}
function startEncounter(isSp, tier=0, tempNpc=null){
  const reg=getRegion(), bd=tier>=90?reg.sBoss90:tier>=70?reg.sBoss70:reg.boss, h=state.hero;
  state.combat.eventTier=tier; if(tempNpc)state.temp6=tempNpc;
  const allies=[{id:h.id,name:h.name,role:CLASSES[h.classKey].name,row:CLASSES[h.classKey].row,side:'ally',hp:h.hp,maxHp:h.maxHp,mp:h.mp,maxMp:h.maxMp,dead:false,isHero:true,tauntDc:CLASSES[h.classKey].row==='front'?12:0}];
  state.companions.forEach(c=>allies.push({id:c.id,name:c.name,role:c.className,row:c.row,side:'ally',hp:c.maxHp,maxHp:c.maxHp,dead:false,npcRef:c,tauntDc:c.tauntDc}));
  if(state.temp6){const t=state.temp6;allies.push({id:t.id,name:t.name,role:t.className,row:t.row,side:'ally',hp:t.maxHp,maxHp:t.maxHp,dead:false,npcRef:t,isTemp:true,tauntDc:t.tauntDc});}
  const enemies=[{id:'e_boss',name:bd.name,role:tier>=70?`特殊首領(${tier}+)`:'首領',row:bd.row,side:'enemy',hp:bd.hp,maxHp:bd.hp,atk:bd.atk,tauntDc:bd.tauntDc,isBoss:true,dead:false}];
  reg.guards.forEach((g,i)=>enemies.push({id:'eg'+i,name:g.name,role:'護衛',row:g.row,side:'enemy',hp:g.hp,maxHp:g.hp,atk:g.atk,tauntDc:g.tauntDc,dead:false}));
  state.combat.allies=allies; state.combat.enemies=enemies; state.combat.selectedEnemyId=enemies[0].id; state.combat.active=true;
  state.combat.initOrder=[...allies,...enemies].map(u=>({id:u.id,name:u.name,side:u.side,init:Math.floor(Math.random()*20)+1})).sort((a,b)=>b.init-a.init);
  clearLog(); logMsg(`<span class="c-gold">【${reg.name}】遭遇戰！首領：${bd.name} (${bd.hp} HP)</span>`);
  switchTab('combat'); renderCombat();
}
function getLivingTarget(prefId, bypass){
  const alive=state.combat.enemies.filter(e=>!e.dead); if(!alive.length)return null;
  const fronts=alive.filter(e=>e.row==='front');
  if(!bypass && fronts.length>0){
    const r=Math.floor(Math.random()*20)+1+state.hero.wisMod, dc=fronts[0].tauntDc||12;
    if(r<dc){logMsg(`<span style="color:#ffb38a;">[嘲諷] ${fronts[0].name} (DC ${dc}, 骰 ${r}) 迫使鎖定前排！</span>`);return fronts[0];}
    logMsg(`<span class="c-ok">[冷靜成功] (骰 ${r} ≥ DC ${dc}) 無視嘲諷！</span>`);
  }
  return alive.find(e=>e.id===prefId)||alive[0];
}
function useHeroSkill(sid){
  if(!state.combat.active)return logMsg('請先點擊【遭遇首領戰】或去城鎮接任務！');
  const sk=HERO_SKILLS.find(s=>s.id===sid), h=state.hero;
  let cost=(sk.mp>0 && h.armorType==='metal')?sk.mp+1:sk.mp;
  if(h.mp<cost)return logMsg(`<span class="c-bad">MP不足(需${cost})！可短休回魔。</span>`);
  if(sk.type==='bow' && state.arrows<=0)return logMsg('<span class="c-bad">箭矢耗盡！</span>');
  h.mp-=cost;
  if(sk.type==='heal'){
    const hurt=state.combat.allies.filter(a=>!a.dead).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
    if(hurt){const amt=10+h.lv*2+h.wisMod;hurt.hp=Math.min(hurt.maxHp,hurt.hp+amt);if(hurt.isHero)h.hp=hurt.hp;logMsg(`<span class="c-ok">《${sk.name}》回復 ${hurt.name} ${amt} HP</span>`);}
  } else if(sk.type==='summon'){
    const sHp=26+h.lv*5;
    state.combat.allies.push({id:'sum_'+Date.now(),name:'奧術護衛',role:'召喚物',row:'front',side:'ally',hp:sHp,maxHp:sHp,isSummon:true,tauntDc:14,dead:false});
    logMsg(`<span class="c-mp">召喚【奧術護衛】(${sHp}HP) 自動歸前排嘲諷！</span>`);
  } else if(sk.type==='aoe'){
    state.combat.enemies.filter(e=>!e.dead).forEach(e=>applyDamage(e,18+h.lv*3+Math.random()*10,`《${sk.name}》`));
  } else {
    let base=10+h.lv*2+h.weaponPlus*3+Math.random()*10;
    if(sk.type==='bow'){state.arrows-=1;base+=h.lv*2;}
    const t=getLivingTarget(state.combat.selectedEnemyId,sk.type==='dmg_bypass');
    if(t)applyDamage(t,base*sk.mult,`《${sk.name}》`);
  }
  if(!checkEnd())npcAndEnemyRound();
  renderCombat(); updateHUD();
}
function npcAndEnemyRound(){
  state.combat.allies.filter(a=>!a.dead&&!a.isHero).forEach(u=>{
    const ae=state.combat.enemies.filter(e=>!e.dead); if(!ae.length)return;
    if(u.npcRef&&u.npcRef.classKey==='cleric'&&Math.random()<0.45){
      const hurt=state.combat.allies.filter(a=>!a.dead).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp)[0];
      hurt.hp=Math.min(hurt.maxHp,hurt.hp+9+state.hero.lv);
      logMsg(`<span class="c-ok">[${u.npcRef.persName}] ${u.name} 治療 ${hurt.name}</span>`);
    } else {
      applyDamage(ae[Math.floor(Math.random()*ae.length)],(u.isSummon?7:9)+state.hero.lv+Math.random()*6,u.npcRef?`${u.name}《${u.npcRef.sigSkill}》`:u.name);
    }
  });
  if(checkEnd())return;
  state.combat.enemies.filter(e=>!e.dead).forEach(e=>{
    const aa=state.combat.allies.filter(a=>!a.dead); if(!aa.length)return;
    const fr=aa.filter(a=>a.row==='front'), t=fr.length?fr[Math.floor(Math.random()*fr.length)]:aa[0];
    applyDamage(t,e.atk+Math.random()*4-state.hero.armorPlus,`敵 ${e.name}`);
    if(t.isHero)state.hero.hp=t.hp;
  });
  checkEnd();
}
function checkEnd(){
  if(!state.combat.enemies.filter(e=>!e.dead).length){
    state.combat.active=false; const tier=state.combat.eventTier, g=45+state.hero.lv*10+(tier>=70?80:0);
    state.gold+=g; let lt=`獲得 ${g}G`;
    if(tier>=90){state.hero.weaponPlus=Math.max(state.hero.weaponPlus,5);lt+='、+5傳說裝！';}
    else if(tier>=70){state.hero.weaponPlus=Math.max(state.hero.weaponPlus,4);lt+='、+4魔法裝！';}
    logMsg(`<span class="c-gold">🎉 勝利！${lt}</span>`);
    if(state.temp6){logMsg(`<span style="color:#d5b8ff;">[第6人結束] ${state.temp6.name} 暫時離隊。</span>`);state.temp6=null;}
    gainXP(tier>=70?110:55); return true;
  }
  if(!state.combat.allies.filter(a=>!a.dead).length){
    state.combat.active=false; state.hero.hp=Math.max(10,Math.round(state.hero.maxHp*0.5));
    logMsg('<span class="c-bad">💀 全隊重創撤退回城。</span>'); return true;
  }
  return false;
}
function usePotionInCombat(){if(state.potions<=0)return;state.potions--;state.hero.hp=Math.min(state.hero.maxHp,state.hero.hp+28);const ah=state.combat.allies.find(a=>a.isHero);if(ah)ah.hp=state.hero.hp;logMsg('<span class="c-ok">🧪 藥水 +28 HP</span>');renderCombat();updateHUD();}
function startShortRest(){if(state.food<=0)return;state.food--;const rg=2+(CLASSES[state.hero.classKey].chaRegen?state.hero.chaMod:0);state.hero.mp=Math.min(state.hero.maxMp,state.hero.mp+rg);state.hero.hp=Math.min(state.hero.maxHp,state.hero.hp+8);logMsg(`<span class="c-mp">🔥 短休：+${rg} MP、+8 HP</span>`);renderCombat();updateHUD();}
function renderCombat(){
  const c=state.combat;
  document.getElementById('combat-status').textContent=c.active?'⚔️ 戰鬥中':'待機中';
  document.getElementById('hero-mp-lbl').textContent=`MP ${state.hero.mp}/${state.hero.maxMp}`;
  document.getElementById('init-bar').innerHTML=c.initOrder.map((u,i)=>`<div class="init-chip ${u.side} ${i===c.turnIdx?'current':''}">${u.name} ${u.init}</div>`).join('');
  ['ally-front','ally-mid','ally-back','enemy-front','enemy-mid','enemy-back'].forEach(k=>document.getElementById('bf-'+k).innerHTML='');
  const rc=u=>`<div class="unit-card ${u.side} ${u.isBoss?'boss':''} ${u.isSummon?'summon':''} ${u.dead?'dead':''} ${u.side==='enemy'&&u.id===c.selectedEnemyId?'selected':''}" ${u.side==='enemy'&&!u.dead?`onclick="state.combat.selectedEnemyId='${u.id}';renderCombat();"`:''}>
    <div class="u-head"><span>${u.dead?'☠️ ':''}${u.name}</span><span>${u.hp}/${u.maxHp}</span></div>
    <div class="u-sub"><span class="badge">${u.role}</span>${u.isBoss?'<span class="badge boss-b">首領</span>':''}${u.row==='front'&&!u.dead?'<span class="badge taunt">嘲諷</span>':''}${u.isTemp?'<span class="badge temp">第6人</span>':''}</div>
    <div class="bar-wrap"><div class="bar-hp ${u.side==='enemy'?'enemy-b':''}" style="width:${Math.max(0,Math.round(u.hp/u.maxHp*100))}%"></div></div></div>`;
  c.allies.forEach(u=>document.getElementById(`bf-ally-${u.row}`).innerHTML+=rc(u));
  c.enemies.forEach(u=>document.getElementById(`bf-enemy-${u.row}`).innerHTML+=rc(u));
  document.getElementById('skill-buttons').innerHTML=HERO_SKILLS.map(s=>`<button class="skill-btn" onclick="useHeroSkill('${s.id}')">${s.name}(${(s.mp>0&&state.hero.armorType==='metal')?s.mp+1:s.mp}MP)<span>${s.desc}</span></button>`).join('');
}
function renderTown(){
  const r=getRegion(), city=r.type==='city';
  document.getElementById('loc-header').textContent=`📍 ${r.name}（${city?'城裡':'村鎮'}）`;
  document.getElementById('loc-price-tag').textContent=city?'物價 1.0x':`稀缺 ${r.priceMult}x`;
  document.getElementById('btn-market').textContent=city?'🏛️ 拍賣會':'🕶️ 黑市';
  document.getElementById('btn-recruit').textContent=city?'🛡️ 專屬職業公會':'🍺 酒館';
  document.getElementById('travel-dest').innerHTML=REGIONS.map(x=>`<option value="${x.id}">${x.name}(${x.type==='city'?'城':'村'})</option>`).join('');
  updateHUD();
}
function openTownSub(sub){
  const r=getRegion(), m=r.priceMult, b=document.getElementById('town-sub-panel');
  if(sub==='supply') b.innerHTML=`<div class="item-row"><b>治療藥水(固定價)</b><button class="primary" onclick="buyS('pot')">25G</button></div><div class="item-row"><b>乾糧(3天份)</b><button class="primary" onclick="buyS('food')">15G</button></div><div class="item-row"><b>箭矢×10</b><button class="primary" onclick="buyS('arrow')">20G</button></div>`;
  else if(sub==='market') b.innerHTML=`<div class="item-row"><b>+1 武器</b><button class="gold" onclick="buyP(1,${Math.round(80*m)})">${Math.round(80*m)}G</button></div><div class="item-row"><b>+2 武器</b><button class="gold" onclick="buyP(2,${Math.round(180*m)})">${Math.round(180*m)}G</button></div><div class="item-row"><b>+3 武器(商店上限)</b><button class="gold" onclick="buyP(3,${Math.round(320*m)})">${Math.round(320*m)}G</button></div><div class="item-row"><b>皮甲</b><button class="gold" onclick="buyA('leather',${Math.round(90*m)})">${Math.round(90*m)}G</button></div><div class="item-row"><b>金屬甲(MP+1)</b><button class="gold" onclick="buyA('metal',${Math.round(150*m)})">${Math.round(150*m)}G</button></div>`;
  else if(sub==='recruit') b.innerHTML=`<div class="item-row"><div><b>招募大眾職(隨機27個性)</b><small>稀有職需靠事件加入</small></div><button class="gold" onclick="recB()">60G</button></div>`;
  else b.innerHTML=`<div class="item-row"><b>[${r.name}] 一般首領戰</b><button class="primary" onclick="startEncounter(false,0)">出發</button></div><div class="item-row"><b>[70+] 聖騎士同行(+4裝)</b><button class="gold" onclick="trigR()">出發</button></div><div class="item-row"><b>[90+] 特殊首領(+5裝)</b><button class="danger" onclick="startEncounter(true,95)">挑戰</button></div>`;
}
function trigR(){const p=makeNPC('paladin','LG',0,true);startEncounter(true,75,p);logMsg(`<span style="color:#d5b8ff;">聖騎士 ${p.name} 以【第6人】加入！</span>`);}
function buyS(k){if(k==='pot'&&state.gold>=25){state.gold-=25;state.potions++;}else if(k==='food'&&state.gold>=15){state.gold-=15;state.food+=3;}else if(k==='arrow'&&state.gold>=20){state.gold-=20;state.arrows+=10;}updateHUD();}
function buyP(lv,c){if(state.gold<c)return;state.gold-=c;state.hero.weaponPlus=Math.max(state.hero.weaponPlus,lv);updateHUD();}
function buyA(mat,c){if(state.gold<c)return;state.gold-=c;state.hero.armorType=mat;updateHUD();renderTeam();}
function recB(){if(state.companions.length>=4||state.gold<60)return;state.gold-=60;const bs=['fighter','rogue','cleric','wizard'],as=Object.keys(ALIGNMENTS);state.companions.push(makeNPC(bs[Math.floor(Math.random()*4)],as[Math.floor(Math.random()*9)],Math.floor(Math.random()*3)));updateHUD();renderTeam();}
function travelRegion(){
  const d=document.getElementById('travel-dest').value, m=document.getElementById('travel-mount').value;
  const days=m==='fly'?1:m==='wagon'?3:m==='horse'?4:6;
  if(m==='fly'){if(state.gold<200)return;state.gold-=200;}
  const log=document.getElementById('travel-log'); log.innerHTML='';
  for(let i=1;i<=days;i++){const r=Math.floor(Math.random()*20)+1;let ev=r<=5?'遇伏擊！':r>=18?'發現商隊(+40G)':'平靜';if(r>=18)state.gold+=40;log.innerHTML+=`<div>第${i}天(1d20=${r})：${ev}${state.hero.branch==='預言學派'&&r<=5?'[預言避險]':''}</div>`;}
  state.regionId=d; state.food=Math.max(0,state.food-days); renderTown();
}
function gainXP(amt){state.hero.exp+=amt;while(state.hero.exp>=state.hero.lv*100&&state.hero.lv<20){state.hero.exp-=state.hero.lv*100;state.hero.lv++;state.hero.maxHp+=6;state.hero.hp=state.hero.maxHp;state.hero.maxMp+=CLASSES[state.hero.classKey].mpPerLv;state.hero.mp=state.hero.maxMp;}renderTeam();updateHUD();}
function doClassChange(mode){const nk=document.getElementById('sel-hero-class').value,nb=document.getElementById('sel-hero-branch').value;if(mode==='multiclass'){if(!state.hero.multiclass.includes(nk))state.hero.multiclass.push(nk);state.hero.branch='(兼職無法進階)';}else{state.hero.classKey=nk;state.hero.branch=nb;state.hero.multiclass=[];}renderTeam();}
function renderTeam(){
  const h=state.hero,c=CLASSES[h.classKey];
  document.getElementById('hero-lv-lbl').textContent=`Lv.${h.lv}`;
  document.getElementById('hero-profile').innerHTML=`<b>${h.name}</b>｜主職：<b class="c-gold">${c.name}</b>｜分支：${h.branch}${h.multiclass.length?'<br>兼職：'+h.multiclass.map(k=>CLASSES[k].name).join('、'):''}<br>HP ${h.hp}/${h.maxHp}｜MP ${h.mp}/${h.maxMp}｜法術書：${h.spellbook.join('、')}`;
  const sc=document.getElementById('sel-hero-class');
  if(!sc.innerHTML){sc.innerHTML=Object.keys(CLASSES).map(k=>`<option value="${k}">${CLASSES[k].name}</option>`).join('');sc.onchange=()=>{document.getElementById('sel-hero-branch').innerHTML=CLASSES[sc.value].branches.map(b=>`<option>${b}</option>`).join('');};sc.value=h.classKey;sc.onchange();}
  document.getElementById('hero-equip').innerHTML=`<div class="item-row"><b>武器 +${h.weaponPlus}</b><b>防具：${h.armorType==='cloth'?'布甲':h.armorType==='leather'?'皮甲':'金屬甲(MP+1)'}</b></div>`;
  const all=[...state.companions,...(state.temp6?[state.temp6]:[])];
  document.getElementById('team-list').innerHTML=all.map(n=>`<div class="item-row"><div><b>${n.name}(${n.className})</b> ${n.isTemp?'<span class="badge temp">第6人</span>':''}<small>${n.alignName}・${n.persName}｜${n.skills.join('/')}</small></div></div>`).join('');
}
initCreateModal();
updateHUD();
// ===== 1. 中央浮動字幕函式 =====
function showCenterSubtitle(text, duration = 1800) {
  if (!text || !text.trim()) return;
  let toast = document.getElementById('center-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'center-toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text.trim();
  toast.classList.add('show');
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}

// ===== 2. 歡迎旁白 & 創角後狀態引導 =====
function insertWelcomeBanner() {
  if (document.getElementById('welcome-guide')) return;
  const div = document.createElement('div');
  div.id = 'welcome-guide';
  div.className = 'guide-banner';
  div.innerHTML = `
    <div><b>【費倫大陸旁白】</b>歡迎你，旅人。在踏入這片暗黑沙盒世界之前，請先設定你的<b>種族、職業與初始屬性</b>，完成後即可展開冒險。</div>
  `;
  document.body.prepend(div);
}

function showMainGuide() {
  if (document.getElementById('main-guide')) return;
  const welcome = document.getElementById('welcome-guide');
  if (welcome) welcome.remove();

  const div = document.createElement('div');
  div.id = 'main-guide';
  div.className = 'guide-banner';
  div.innerHTML = `
    <div><b>【當前狀態】</b>待機中（準備冒險）<br>
    <b>【介面導覽】</b>請看螢幕<b>最下方三個按鈕</b>：<br>
    • <b>戰鬥介面</b>：探索、遭遇敵人與施放技能<br>
    • <b>城／村莊</b>：接任務、休息與黑市交易<br>
    • <b>團隊資料</b>：查看裝備、隨從與屬性</div>
    <button onclick="this.parentElement.remove()">我知道了</button>
  `;
  document.body.prepend(div);
}

// ===== 3. 自動啟動與監聽 =====
window.addEventListener('DOMContentLoaded', () => {
  insertWelcomeBanner();

  // 自動監聽下方戰鬥訊息框，有新文字就同步彈到中央
  const logBox = document.querySelector('#log, #battle-log, #combat-log, .log, #game-log');
  if (logBox) {
    new MutationObserver(() => {
      const lastLine = logBox.lastElementChild?.textContent || logBox.textContent.split('\n').pop();
      if (lastLine) showCenterSubtitle(lastLine);
    }).observe(logBox, { childList: true, subtree: true });
  }

  // 當玩家按下包含「開始」或「進入」的創角按鈕後，自動切換成主畫面導覽
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn && /開始|進入|建立|出發/.test(btn.textContent)) {
      setTimeout(showMainGuide, 300);
    }
  });
});
