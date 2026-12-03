// AUREON demo UI. Random case results are intentionally disabled until server integration.
const tg=window.Telegram?.WebApp;
if(tg){tg.ready();tg.expand();try{tg.setHeaderColor('#0b0b0c');tg.setBackgroundColor('#0b0b0c')}catch(e){}}
const cases=[
 {id:'bronze',name:'Bronze',price:500,symbol:'♢',p:[70,25,5,0,0,0]},
 {id:'silver',name:'Silver',price:1000,symbol:'◇',p:[40,40,17,3,0,0]},
 {id:'gold',name:'Gold',price:2000,symbol:'✧',p:[20,35,30,13,2,0]},
 {id:'platinum',name:'Platinum',price:3500,symbol:'❖',p:[0,15,35,35,13,2]},
 {id:'mythic',name:'Mythic',price:6000,symbol:'✦',p:[0,0,10,35,45,10]},
 {id:'divine',name:'Divine',price:10000,symbol:'♛',p:[0,0,0,10,40,50]}
];
const rarities=['Common','Rare','Epic','Legendary','Mythic','Divine'];
const grid=document.getElementById('case-grid'),details=document.getElementById('case-details');
function renderCases(){grid.innerHTML=cases.map(c=>`<article class="case-card"><div class="case-symbol">${c.symbol}</div><h3>${c.name}</h3><p>Кейс AUREON</p><div class="case-price">${c.price.toLocaleString('ru-RU')} AUR</div><button data-case="${c.id}">Посмотреть шансы</button></article>`).join('');
grid.querySelectorAll('[data-case]').forEach(b=>b.addEventListener('click',()=>showCase(b.dataset.case)));}
function showCase(id){const c=cases.find(x=>x.id===id);details.hidden=false;details.innerHTML=`<h3>${c.name} case — вероятности</h3>${rarities.map((r,i)=>`<div class="chance-row"><span>${r}</span><span>${c.p[i]}%</span></div>`).join('')}<button class="open-button" disabled>Открытие появится после подключения сервера</button><div class="demo-result">Это предварительный просмотр шансов. Списание AUR и случайный результат пока не выполняются.</div>`;details.scrollIntoView({behavior:'smooth',block:'nearest'});}
renderCases();
const pages=['home','cases','upgrade','collection','profile'];
const copy={upgrade:'Здесь появится безопасный экран апгрейда с показом шанса и подтверждением перед попыткой.',collection:'Здесь будет твоя коллекция предметов и отдельные экземпляры дубликатов.',profile:'Здесь будут профиль, RP, ранг, достижения и рейтинги.'};
function navigate(page){pages.forEach(p=>{const el=document.getElementById(p+'-page');if(el)el.hidden=p!==page;});if(page!=='home'&&page!=='cases'){document.getElementById('other-page').hidden=false;document.getElementById('other-title').textContent=page==='upgrade'?'Апгрейд':page==='collection'?'Коллекция':'Профиль';document.getElementById('other-copy').textContent=copy[page];}else document.getElementById('other-page').hidden=true;document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.go===page));if(tg?.HapticFeedback)tg.HapticFeedback.selectionChanged();}
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>navigate(b.dataset.go)));