// AUREON: демонстрационный интерфейс, пока без сервера и реальных игровых операций.
const tg = window.Telegram?.WebApp;
if (tg) { tg.ready(); tg.expand(); try { tg.setHeaderColor('#0b0b0c'); tg.setBackgroundColor('#0b0b0c'); } catch(e) {} }
const labels={home:'Главная страница AUREON.',cases:'Раздел «Кейсы» — следующий этап разработки.',upgrade:'Раздел «Апгрейд» будет подключён следующим.',collection:'Здесь появится инвентарь твоих предметов.',profile:'Здесь будут профиль, RP, ранг и достижения.'};
document.querySelectorAll('[data-go]').forEach(btn=>btn.addEventListener('click',()=>{
 const page=btn.dataset.go;
 document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('active',x.dataset.go===page));
 document.getElementById('message').textContent=labels[page]||'';
 if(tg?.HapticFeedback) tg.HapticFeedback.selectionChanged();
}));