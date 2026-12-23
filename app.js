'use strict';
const Q=[
["Сколько изделий ты связала в 2026 году?",["Скромненько, но каждое с любовью.","Можно открывать собственный шоурум.","Считать вместе с образцами?","А начатые считаются?"],["couturier","worker","perfection","unfinished"]],
["Как часто ты обещала себе больше не покупать пряжу?",["Один раз. Обещание продержалось до обеда.","Перед каждым стартом продаж.","Каждый раз, когда открывала шкаф.","Я вообще против необдуманных обещаний."],["shop","shop","stock","adventure"]],
["Что происходит, когда тебе приходит посылка с пряжей?",["Сразу вяжу образец.","Раскладываю бобинки и любуюсь.","Прячу следы преступления.","Начинаю выбирать пряжу для следующей посылки."],["perfection","sacred","stock","shop"]],
["Как выглядит твоя коллекция пряжи к концу года?",["Всё аккуратно, по составам и метражу.","Небольшой филиал SkyWool.","Археологические раскопки.","Недвижимость постепенно переходит в собственность бобинок."],["perfection","stock","unfinished","stock"]],
["Твоя самая частая фраза в 2026 году?",["«Ещё один рядочек и спать».","«После ВТО всё будет нормально».","«Это не лишняя пряжа, это подмот».","«Распускаем, девочки»."],["night","wash","mix","perfection"]],
["Сколько недовязов переезжает с тобой в 2027 год?",["Ни одного. Да, такие люди существуют.","Парочка, для разнообразия.","У них уже собственная экосистема.","Мы не обсуждаем личную жизнь недовязов."],["worker","adventure","unfinished","unfinished"]],
["Ты заметила ошибку 30 рядов назад. Твои действия?",["Распускаю. Красота требует жертв.","Это авторский элемент.","Надеюсь, что после ВТО исчезнет.","Откладываю изделие до лучших времён."],["perfection","adventure","wash","unfinished"]],
["Как ты выбирала пряжу в этом году?",["По составу, метражу и расчётам.","По цвету глаз на фотографии бобинки.","Руками. Если мягкая, значит моя.","Увидела изделие, потеряла способность мыслить рационально."],["mix","sacred","sacred","shop"]],
["Что для тебя означает «быстренько связать шапочку»?",["Один вечер.","Три вечера и пять образцов.","Купить пряжу ещё на четыре шапочки.","Начать в декабре, закончить к маю."],["worker","perfection","shop","unfinished"]],
["Как ты относишься к образцам?",["Образец всему голова.","Вяжу, но не всегда стираю.","Мой первый образец сразу размером со спинку.","Живу на доверии к Вселенной."],["perfection","wash","adventure","adventure"]],
["Что ты делала, когда видела красивый брендовый джемпер?",["Сохраняла фотографию.","Мысленно подбирала пряжу.","Считала петли по фотографии.","Возмущалась ценой и заказывала пряжу на такую же сумму."],["inspire","mix","couturier","couturier"]],
["Какой у тебя был режим сна в 2026 году?",["Вязание строго до 22:00.","Зависит от сложности узора.","Пока не довяжу рукав, никто не спит.","Сон? Это какой-то новый артикул?"],["worker","night","night","night"]],
["Что ты чаще всего делала в WoolBox?",["Смотрела мастер-классы.","Искала вдохновение.","Рассматривала пряжу.","Заходила на пять минут и пропадала."],["worker","inspire","sacred","inspire"]],
["Тебе сказали, что пряжи уже достаточно. Твоя реакция?",["Достаточно для чего?","Это всё на конкретные проекты.","Вы просто не разбираетесь в подмотах.","Мнение принято, заказ оформлен."],["stock","stock","mix","shop"]],
["Твоё главное обещание себе на 2027 год?",["Довязать всё начатое.","Вязать исключительно из запасов.","Научиться чему-нибудь новому.","Не давать обещаний перед стартами продаж."],["unfinished","stock","couturier","shop"]]
];
const TYPES={
stock:["Министр бобинных запасов","Обеспечила стратегический запас пряжи на несколько пятилеток.","🧶","Найти место ещё для одной бобинки","Даже когда места объективно нет.","В 2027 году твой шкаф попросит расширения жилплощади."],
unfinished:["Мать недовязов","Ни один проект не брошен. Все просто находятся в творческом отпуске.","👑","Вести сразу несколько проектов","Это не недовязы, это творческий портфель.","Ты обязательно закончишь второй рукав. Звёзды пока не уточняют, какой именно."],
night:["Посол ночного вязания","Встречала рассвет чаще, чем планировала.","🌙","Превращать один рядочек в три часа","Часы больше не имеют власти над петлями.","В новом году ты свяжешь изделие мечты. Возможно, даже до полуночи."],
perfection:["Доктор наук по распусканию","Связала за год в три раза больше, чем осталось в готовых изделиях.","🎓","Исправлять даже невидимые ошибки","Если ты знаешь об ошибке, её уже нельзя развидеть.","Пряжа после ВТО раскроется именно так, как ты хотела."],
wash:["Генеральный директор ВТО","Верит, что вода способна исправить абсолютно всё.","🫧","Доверять магии ВТО","После стирки всё станет на свои места. Наверное.","В новом году образец и готовое изделие наконец договорятся о размерах."],
shop:["Бобинный шопоголик","Пришла за одной бобинкой. Дальше всё как в тумане.","🛍️","Распознавать идеальную бобинку","Даже по крошечной фотографии.","В 2027 ты начнёшь вязать из запасов. Но сначала их немного пополнишь."],
couturier:["Кутюрье без лицензии","Увидела люкс. Связала лучше.","🪡","Видеть будущий шедевр в бобинке","Подумаешь, дизайнерский джемпер. Вызов принят.","Ты свяжешь изделие мечты. Возможно, даже по первоначальному плану."],
mix:["Повелительница подмотов","Одна ниточка хорошо, а пять ещё лучше.","✨","Сочетать несочетаемое","Для тебя одна ниточка никогда не бывает просто ниточкой.","В феврале тебя ждёт судьбоносная встреча. С кашемиром."],
adventure:["Вязальная авантюристка","Зачем образец, когда есть интуиция?","🎲","Вязать вопреки расчётам","Где другие видят риск, ты видишь творческий эксперимент.","В новом году ты освоишь новую технику совершенно случайно."],
sacred:["Хранительница священной бобинки","Эту пряжу нельзя вязать. Она слишком красивая.","💎","Любоваться пряжей как произведением искусства","Её время обязательно придёт. Но не сегодня.","Тебя ждёт много новых знакомств. Преимущественно с итальянскими артикулами."],
worker:["Петельный трудоголик","Пока остальные смотрели сериал, ты связала половину гардероба.","🏆","Превращать свободную минуту в петли","Твои спицы официально заслужили отпуск.","В новом году тебя ждут идеальные резинки и рукава одинаковой длины."],
inspire:["Профессиональный вдохновитель","Сохранила столько моделей, что вязальный план расписан до 2047 года.","📌","Находить идеи абсолютно везде","Каждое красивое фото — новый проект.","Одна из сохранённых моделей наконец станет твоим любимым изделием."]
};
function getType(a){const score={},possible={}; Q.forEach((q,i)=>{const w=[3,4,5,6,11,13].includes(i)?2:1;new Set(q[2]).forEach(t=>possible[t]=(possible[t]||0)+w);const tag=q[2][a[i]];if(tag)score[tag]=(score[tag]||0)+w});const value=t=>(score[t]||0)/possible[t]+Math.min(score[t]||0,5)*0.035;const ranked=Object.keys(score).sort((x,y)=>value(y)-value(x)||score[y]-score[x]);return TYPES[ranked[0]||"worker"]}
const stage=document.querySelector('#stage'), snow=document.querySelector('#snow');let step=-1,answers=[],card=0,locked=false,resultCards=[],imgPromise;
const motion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const compactScene=matchMedia('(max-width:760px)');
for(let i=0;i<(motion?0:compactScene.matches?18:45);i++){const f=document.createElement('i');f.className='snowflake';const z=i%3;f.style.cssText=`--x:${Math.random()*100}%;--s:${2+z*2+Math.random()*2}px;--o:${.22+z*.18};--blur:${z===2?1:0}px;--d:${8+Math.random()*13-z*2}s;--delay:-${Math.random()*22}s;--drift:${(Math.random()-.5)*150}px`;snow.append(f)}
const wait=ms=>new Promise(r=>setTimeout(r,motion?0:ms));
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
// Each beat is a little visual vignette. Motions play once, then rest.
const INTRO={id:'parcel',pose:4,alt:3,motion:'peek',effect:'rise',props:['gift','star','star'],tone:'gold',entry:'open',duration:1600,caption:'Хомяк уже здесь!',line:'Открываем волшебную коробку.'};
const QUESTION_SCENES=[
{id:'achievements',pose:3,alt:0,motion:'proud',effect:'spark',props:['star','medal','star'],tone:'gold',entry:'up',caption:'Считаем достижения.'},
{id:'promises',pose:5,alt:5,motion:'gulp',effect:'tumble',props:['yarn','yarn','yarn'],tone:'pink',entry:'left',caption:'Обещания обещаниями, а бобинки…'},
{id:'delivery',pose:4,alt:4,motion:'peek',effect:'unwrap',props:['gift','ribbon','star'],tone:'gold',entry:'open',caption:'Посылочка уже в пути!'},
{id:'stock',pose:5,alt:5,motion:'balance',effect:'avalanche',props:['yarn','yarn','yarn','yarn'],tone:'lilac',entry:'right',caption:'Стратегический запас растёт.'},
{id:'phrase',pose:0,alt:1,motion:'chuckle',effect:'voice',props:['bubble','star','bubble'],tone:'pink',entry:'up',caption:'Знакомые слова…'},
{id:'unfinished',pose:7,alt:7,motion:'wriggle',effect:'orbit',props:['loop','yarn','loop'],tone:'lilac',entry:'right',caption:'Недовязы передают привет.'},
{id:'mistake',pose:7,alt:7,motion:'recoil',effect:'unwind',props:['loop','needle','yarn'],tone:'ice',entry:'left',caption:'Рас-пу-ска-ем.'},
{id:'choice',pose:5,alt:5,motion:'snuggle',effect:'float',props:['yarn','yarn','star'],tone:'pink',entry:'open',caption:'Сколько красивых цветов!'},
{id:'speed',pose:2,alt:3,motion:'dash',effect:'race',props:['clock','yarn','star'],tone:'gold',entry:'right',caption:'Быстренько, говоришь?'},
{id:'sample',pose:7,alt:7,motion:'inspect',effect:'flip',props:['swatch','needle','loop'],tone:'ice',entry:'up',caption:'Самый важный образец.'},
{id:'fashion',pose:3,alt:0,motion:'twirl',effect:'parade',props:['star','ribbon','star'],tone:'pink',entry:'left',caption:'Подиум ждёт.'},
{id:'night',pose:6,alt:6,motion:'doze',effect:'dream',props:['moon','zzz','star'],tone:'night',entry:'soft',caption:'Тихо. Хомяк почти уснул.'},
{id:'woolbox',pose:0,alt:3,motion:'present',effect:'pages',props:['book','heart','star'],tone:'lilac',entry:'open',caption:'Мир вязального вдохновения.'},
{id:'enough',pose:5,alt:5,motion:'guard',effect:'pile',props:['yarn','yarn','gift'],tone:'gold',entry:'right',caption:'Достаточно? Не слышу.'},
{id:'wish',pose:1,alt:3,motion:'wish',effect:'constellation',props:['star','heart','star'],tone:'ice',entry:'soft',caption:'Загадываем желание.'}
];
const CALCULATE={id:'calculate',pose:7,alt:7,motion:'conjure',effect:'constellation',props:['yarn','star','loop','star','yarn'],tone:'lilac',entry:'soft',duration:1600,caption:'Ниточки превращаются в магию.'};
const RESULT_SCENES=[
{id:'award',pose:4,alt:4,motion:'bow',effect:'crowning',props:['medal','star','star'],tone:'gold',entry:'open',caption:'Твоя награда уже здесь.'},
{id:'quote',pose:6,alt:6,motion:'letter',effect:'voice',props:['bubble','star','ribbon'],tone:'pink',entry:'left',caption:'Козочка сохранила твою фразу.'},
{id:'superpower',pose:7,alt:7,motion:'spell',effect:'constellation',props:['star','star','star','heart'],tone:'lilac',entry:'up',caption:'Твоя вязальная суперсила.'},
{id:'adversary',pose:2,alt:3,motion:'sneak',effect:'unwind',props:['loop','needle','yarn'],tone:'ice',entry:'right',caption:'Справимся даже со вторым рукавом.'},
{id:'pledge',pose:6,alt:6,motion:'offer',effect:'rise',props:['heart','ribbon','star'],tone:'pink',entry:'soft',caption:'Обещание на новом листочке.'},
{id:'fortune',pose:5,alt:7,motion:'reveal',effect:'orbit',props:['star','moon','star','heart'],tone:'gold',entry:'open',caption:'Заглядываем в 2027-й.'}
];
let sceneKind='', sceneTimer, currentScene, poseRequest=0, assetCache=new Map();
const desktopCharacter=document.getElementById('desktopCharacter');
const PROP_TOKENS={star:'✦',moon:'☽',heart:'♡',zzz:'z z z',bubble:'⋯',needle:'',ribbon:'',yarn:'',gift:'',clock:'',swatch:'',book:'',medal:'',loop:''};
function sprite(kind,index){return `${kind}-${index}${compactScene.matches?'-small':''}.webp`}
function warmPose(kind,index){
 const src=sprite(kind,index);
 if(!assetCache.has(src)){
  const image=new Image();image.src=src;
  const ready=(typeof image.decode==='function'?image.decode():new Promise((resolve,reject)=>{if(image.complete&&image.naturalWidth)resolve();else{image.onload=resolve;image.onerror=reject}})).catch(()=>{});
  assetCache.set(src,{image,ready});
 }
 return assetCache.get(src).ready
}
function warmSet(kind,poses){return Promise.all([...new Set(poses)].map(p=>warmPose(kind,p)))}
function characterMarkup(kind,scene){
 const props=scene.props.map((p,i)=>`<span class="stage-prop prop-${p}" style="--i:${i};--x:${[17,78,31,66,48][i]||50}%;--y:${[23,35,62,18,12][i]||50}%;--delay:${i*.16}s;--h:${[285,41,313,258,45][i]||270}">${PROP_TOKENS[p]||''}</span>`).join('');
 const poses=`<img class="pose visible" data-pose="${scene.pose}" src="${sprite(kind,scene.pose)}" alt="" decoding="async" fetchpriority="high"><img class="pose" alt="" decoding="async" data-pose="-1">`;
 return `<div class="character-world ${kind}" data-kind="${kind}" data-scene="${scene.id}" data-motion="${scene.motion}" data-effect="${scene.effect}" data-tone="${scene.tone}" aria-hidden="true"><div class="character-halo"></div><div class="snow-bank"></div><div class="character-shadow"></div><div class="stage-props">${props}</div><div class="character-puppet">${poses}</div><div class="magic-specks"><i>✦</i><i>✧</i><i>✦</i></div></div>`
}
function setPose(mood,reaction=''){
 const request=++poseRequest;
 const el=document.querySelector('.character-world');if(!el)return;
 if(reaction)el.dataset.reaction=reaction;
 const shown=el.querySelector('.pose.visible');if(!shown||Number(shown.dataset.pose)===mood)return;
 const target=el.querySelector('.pose:not(.visible)');if(!target)return;
 const src=sprite(el.dataset.kind,mood);
 function reveal(){if(request!==poseRequest||!el.isConnected||!target.naturalWidth)return;target.classList.add('visible');shown.classList.remove('visible')}
 target.dataset.pose=mood;target.src=src;
 if(target.complete&&target.naturalWidth){reveal()}else if(typeof target.decode==='function'){target.decode().then(reveal).catch(()=>{})}else{target.onload=reveal}
}
function configureCharacter(screen){
 const isResult=screen.classList.contains('result'),isMagic=screen.classList.contains('magic'),isHome=screen.classList.contains('hero');
 const kind=isResult?'goat':'hamster';
 const scene=isHome?INTRO:isMagic?CALCULATE:isResult?RESULT_SCENES[card]:QUESTION_SCENES[step];
 if(!scene)return;
 clearTimeout(sceneTimer);++poseRequest;currentScene=scene;sceneKind=kind;
 screen.querySelector('.mobile-character')?.remove();
 desktopCharacter.innerHTML='';
 const art=document.querySelector('.art');art.dataset.kind=kind;art.dataset.tone=scene.tone;art.dataset.scene=scene.id;
 document.getElementById('artCaption').textContent=scene.caption;
 screen.dataset.entry=scene.entry;
 if(compactScene.matches){
  const mini=document.createElement('div');mini.className='mobile-character '+(isHome?'intro-character':isResult?'result-character':isMagic?'magic-character':'question-character');mini.innerHTML=characterMarkup(kind,scene);screen.prepend(mini);
 }else{
  desktopCharacter.classList.remove('scene-enter');desktopCharacter.innerHTML=characterMarkup(kind,scene);requestAnimationFrame(()=>{if(sceneKind===kind&&currentScene===scene)desktopCharacter.classList.add('scene-enter')})
 }
 warmSet(kind,[scene.pose,scene.alt]);
 // Decode only relevant forthcoming scenes rather than creating every image twice.
 const next=isHome?QUESTION_SCENES[0]:isMagic?RESULT_SCENES[0]:isResult?RESULT_SCENES[card+1]:QUESTION_SCENES[step+1];
 if(next)warmSet(isMagic?'goat':kind,[next.pose,next.alt]);
 if(!isResult&&!isMagic&&step>=12){warmSet('goat',[0,1,2,3,4,5,6,7]);loadArt()}
 if(!motion&&scene.alt!==scene.pose)sceneTimer=setTimeout(()=>setPose(scene.alt),scene.duration||1350)
}
function reactToAnswer(index){
 clearTimeout(sceneTimer);
 // A different response animation for each answer (not one repeated hop).
 const reactions=['delight','proud','surprise','hug'];
 const moods=[1,3,2,0];
 const pose=currentScene.id==='night'?6:currentScene.id==='stock'||currentScene.id==='promises'||currentScene.id==='enough'?5:currentScene.id==='unfinished'||currentScene.id==='mistake'||currentScene.id==='sample'?7:moods[index];
 setPose(pose,reactions[index])
}
function mount(html){stage.innerHTML=html;const screen=stage.querySelector('.screen');if(screen){configureCharacter(screen);screen.focus({preventScroll:true})}window.scrollTo({top:0,behavior:'instant'})}
function flare(){const b=document.createElement('div');b.className='burst';document.body.append(b);setTimeout(()=>b.remove(),700)}
async function transition(fn){if(locked)return;locked=true;stage.querySelector('.screen')?.classList.add('leave');await wait(240);fn();locked=false}
function home(){step=-1;answers=[];card=0;mount(`<div class="screen hero" tabindex="-1"><div class="eyebrow">Новогодний интерактив</div><h1>Как ты<br>провязала<br><em>2026?</em></h1><p>Хомяк уже пересчитал бобинки. А козочка из 2027-го приготовила тебе предсказание. Узнай, каким получился твой вязальный год!</p><button class="primary" id="start">Размотать нить ✦</button><p class="details">15 вопросов · 2–3 минуты · без регистрации</p></div>`);document.querySelector('#start').onclick=()=>transition(()=>{step=0;question()})}
const WHISPERS=["Хомяк приготовил блокнотик. Никаких осуждений.","Обещания перед стартом продаж не считаются.","Тсс… хомяк всё понимает.","Шкаф тоже имеет право на отпуск.","Тоже знакомые слова, правда?","Недовязы передают привет.","Снег скроет следы распускания.","Хомяк одобряет мягонькое.","Шапочка — понятие растяжимое.","У каждой вязальщицы своя магия.","Кутюрье одобрительно кивает.","Ещё рядочек. Конечно.","В WoolBox всегда есть что посмотреть.","Хомяк дипломатично промолчал.","Козочка уже подбирает предсказание."];
function question(){const [title,opts]=Q[step];const percent=step/15*100;mount(`<div class="screen question" tabindex="-1"><div class="progress-head"><span>Разматываем нить</span><span>${step+1} из 15</span></div><div class="thread" role="progressbar" aria-label="Прогресс" aria-valuemin="0" aria-valuemax="15" aria-valuenow="${step}"><div class="thread-bg"></div><div class="thread-fill" style="width:${percent}%"></div><div class="bobbin" style="left:${Math.max(3,percent)}%"></div></div><h2>${esc(title)}</h2><div class="answers">${opts.map((o,i)=>`<button class="answer ${answers[step]===i?'chosen':''}" data-answer="${i}"><span class="dot">${['А','Б','В','Г'][i]}</span><span>${esc(o)}</span></button>`).join('')}</div><p class="whisper">✦ ${esc(WHISPERS[step])}</p><button class="back" id="back">${step===0?'На главную':'Предыдущий вопрос'}</button></div>`);
stage.querySelectorAll('[data-answer]').forEach(b=>b.onclick=async()=>{if(locked)return;locked=true;answers[step]=Number(b.dataset.answer);reactToAnswer(answers[step]);stage.querySelectorAll('.answer').forEach(x=>{x.disabled=true;x.classList.toggle('chosen',x===b)});const pct=(step+1)/15*100;stage.querySelector('.thread-fill').style.width=pct+'%';stage.querySelector('.bobbin').style.left=Math.min(98,pct)+'%';await wait(720);stage.querySelector('.screen').classList.add('leave');await wait(240);step++;if(step===15){magic()}else question();locked=false});
document.querySelector('#back').onclick=()=>transition(()=>{if(step===0)home();else{step--;question()}})}
function magic(){mount('<div class="screen magic" tabindex="-1"><div class="orb magic-orb"></div><p class="eyebrow">Немного зимнего волшебства</p><h2>Хомяк пересчитывает<br>твои достижения…</h2><p>Козочка уже знает, что ждёт тебя в 2027-м.</p></div>');setTimeout(()=>{buildResults();card=0;flare();celebrate();showResult()},motion?100:2400)}
function buildResults(){const t=getType(answers);const enemies=["Второй рукав","Слишком маленький шкаф","Тот самый недовяз","Образец, который всё решает"];const enemy=enemies[answers[5]||0];const wish=["Довязать всё начатое","Вязать из запасов","Освоить что-то новое","Не давать обещаний перед стартами продаж"][answers[14]];resultCards=[
["Твоя номинация года",t[0],t[1],t[2]],
["Главная фраза года",Q[4][1][answers[4]],"Хомяк свидетель: это было не один раз.","💬"],
["Твоя суперспособность",t[3],t[4],"✦"],
["Главный антагонист",enemy,"Сражение продолжится в 2027-м. Мы в тебя верим!","⚔"],
["Вязальное обещание",wish,"Козочка записала. Хомяк делает вид, что поверил.","♡"],
["Предсказание от козочки",t[5],"Счастья, мягких бобинок и лёгких петелек в 2027 году!","✧"]
]}
function celebrate(){if(motion)return;for(let i=0;i<(compactScene.matches?20:42);i++){const e=document.createElement('i');e.className='confetti';e.style.cssText=`--x:${Math.random()*100}%;--d:${1.8+Math.random()*2}s;--drift:${(Math.random()-.5)*250}px;background:${['#f1c77b','#e2b7f3','#fff5e2'][i%3]};animation-delay:${Math.random()*.4}s`;document.body.append(e);setTimeout(()=>e.remove(),4400)}}
function showResult(){const c=resultCards[card], last=card===resultCards.length-1;mount(`<div class="screen result" tabindex="-1"><div class="eyebrow">Твои вязальные итоги · 2026</div><div class="result-card"><div class="spark">✦ ✧ ✦</div><div class="symbol">${esc(c[3])}</div><div class="eyebrow">${esc(c[0])}</div><h2>${esc(c[1])}</h2><p>${esc(c[2])}</p></div><div class="step-dots" aria-label="Карточка ${card+1} из 6">${resultCards.map((_,i)=>`<span class="step-dot ${i===card?'active':''}"></span>`).join('')}</div><div class="card-nav">${card>0?'<button class="secondary" id="prevCard">Назад</button>':''}${!last?'<button class="primary" id="nextCard">Дальше</button>':'<button class="secondary" id="firstCard">К номинации</button>'}</div><div class="result-actions"><button class="primary" id="download">Сохранить открытку PNG</button><button class="secondary" id="share">Поделиться итогами</button><button class="secondary" id="restart">Пройти ещё раз</button></div><div id="saveFeedback" role="status"></div><p class="note">Шуточные итоги по твоим ответам, не статистика аккаунта.</p></div>`);
const bind=(id,cb)=>{const b=document.getElementById(id);if(b)b.onclick=cb};bind('prevCard',()=>transition(()=>{card--;showResult()}));bind('nextCard',()=>transition(()=>{card++;showResult()}));bind('firstCard',()=>transition(()=>{card=0;showResult()}));bind('restart',()=>transition(home));bind('download',()=>saveCard(false));bind('share',()=>saveCard(true))}
function loadArt(){return imgPromise||(imgPromise=new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>resolve(null);img.src='winter.webp'}))}
function lines(ctx,text,max){const out=[];let line="";for(const w of text.split(/\s+/)){const candidate=line?line+' '+w:w;if(line&&ctx.measureText(candidate).width>max){out.push(line);line=w}else line=candidate}if(line)out.push(line);return out}
async function postcard(){const t=getType(answers),canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1920;const x=canvas.getContext('2d');const grad=x.createLinearGradient(0,0,1080,1920);grad.addColorStop(0,'#2a1546');grad.addColorStop(1,'#6f4298');x.fillStyle=grad;x.fillRect(0,0,1080,1920);const img=await loadArt();if(img){const ratio=Math.max(1080/img.width,1120/img.height);const w=img.width*ratio,h=img.height*ratio;x.save();x.beginPath();x.rect(0,0,1080,1120);x.clip();x.drawImage(img,(1080-w)/2,(1120-h)*.65,w,h);x.restore()}const g=x.createLinearGradient(0,550,0,1350);g.addColorStop(0,'#25143800');g.addColorStop(.75,'#39204f');g.addColorStop(1,'#39204f');x.fillStyle=g;x.fillRect(0,550,1080,800);x.strokeStyle='#edc782';x.lineWidth=3;x.strokeRect(35,35,1010,1850);x.textAlign='center';x.fillStyle='#fff5df';x.font='bold 60px Georgia';x.fillText('woolbox ✦',540,126);x.font='28px Arial';x.fillText('КАК Я ПРОВЯЗАЛА 2026',540,188);x.fillStyle='#f6d48f';x.font='bold 32px Arial';x.fillText('МОЯ НОМИНАЦИЯ ГОДА',540,1040);let size=79;do{x.font=`bold ${size}px Georgia`;if(lines(x,t[0],910).length<=2)break;size-=4}while(size>47);let y=1140;for(const l of lines(x,t[0],910)){x.fillText(l,540,y);y+=size*1.13}x.fillStyle='#fff3ef';x.font='42px Arial';y+=20;for(const l of lines(x,t[1],870)){x.fillText(l,540,y);y+=56}y=Math.max(y+50,1450);x.fillStyle='#f6d48f';x.font='bold 30px Arial';x.fillText('ПРЕДСКАЗАНИЕ НА 2027',540,y);x.fillStyle='#fff3ef';x.font='36px Arial';y+=65;for(const l of lines(x,t[5],870)){x.fillText(l,540,y);y+=47}x.fillStyle='#eacb9b';x.font='28px Arial';x.fillText('#КакЯПровязала2026',540,1815);x.fillStyle='#dbc0e7';x.font='23px Arial';x.fillText('Шуточные итоги по моим ответам',540,1855);return canvas}
async function saveCard(share){const btn=document.getElementById(share?'share':'download'),fb=document.getElementById('saveFeedback');if(btn.disabled)return;btn.disabled=true;const old=btn.textContent;btn.textContent='Готовим открытку…';try{const canvas=await postcard(),blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'));if(!blob)throw Error('Не удалось создать PNG');const file=new File([blob],'woolbox-2026.png',{type:'image/png'});if(share&&navigator.canShare?.({files:[file]})){await navigator.share({files:[file],title:'Мои вязальные итоги 2026'});fb.textContent='Открытка готова!'}else{const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=file.name;document.body.append(a);a.click();a.remove();fb.innerHTML='<p class="save-hint">Если загрузка не открылась, нажми и удерживай открытку, чтобы сохранить её в фото.</p><img class="preview-png" alt="Твоя открытка WoolBox" src="'+url+'">';setTimeout(()=>URL.revokeObjectURL(url),180000)}}catch(e){if(e.name!=='AbortError')fb.textContent='Не получилось сохранить открытку. Попробуй ещё раз.'}finally{btn.disabled=false;btn.textContent=old}}
home();const prepareHamster=()=>warmSet('hamster',[0,1,2,3,4,5,6,7]);if('requestIdleCallback' in window){requestIdleCallback(prepareHamster,{timeout:1200})}else{setTimeout(prepareHamster,200)};const onViewportChange=()=>{const screen=stage.querySelector('.screen');if(screen)configureCharacter(screen);if(!screen?.classList.contains('result'))prepareHamster();};if(compactScene.addEventListener)compactScene.addEventListener('change',onViewportChange);else if(compactScene.addListener)compactScene.addListener(onViewportChange);
