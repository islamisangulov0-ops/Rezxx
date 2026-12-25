(function(){
var IMG='Screenshot_20261225-220907.jpg';
var PROFILE='';
var css=document.createElement('style');
css.textContent='.pf{display:grid;gap:14px;margin-top:26px}@media(min-width:860px){.pf{grid-template-columns:1.1fr .9fr}}.pfc{border:1px solid var(--line);border-radius:18px;background:var(--panel);padding:14px;overflow:hidden}.pfc img{width:100%;border-radius:12px}.pfc .cp{font-size:12px;color:var(--muted);padding:10px 4px 2px}.pfs{display:grid;grid-template-columns:repeat(3,1fr);margin-top:12px;border:1px solid var(--line);border-radius:12px;overflow:hidden}.pfs div{padding:12px 8px;text-align:center;border-right:1px solid var(--line)}.pfs div:last-child{border-right:0}.pfs b{display:block;font-size:19px;font-weight:600}.pfs span{font-size:11px;color:var(--muted)}.pfl{border:1px solid var(--line);border-radius:18px;background:var(--panel);overflow:hidden}.pfl div{padding:16px 18px;border-bottom:1px solid var(--line)}.pfl div:last-child{border-bottom:0}.pfl b{display:block;font-size:15px;margin-bottom:3px}.pfl span{font-size:13px;color:var(--muted)}';
document.head.appendChild(css);
var link=PROFILE?'<a class="btn g sm" style="margin-top:12px" href="'+PROFILE+'" target="_blank" rel="noopener">Открыть профиль на Playerok ↗</a>':'';
var s=document.createElement('section');
s.id='proof';
s.innerHTML='<div class="wrap"><span class="eyebrow">Отзывы и профиль</span><h2>Меня можно <span class="grad">проверить</span></h2><p class="lead">Это мой профиль на Playerok. Рейтинг и отзывы там видны каждому, а все вопросы до покупки можно задать мне в Telegram.</p>'
+'<div class="pf"><div class="pfc"><img src="'+IMG+'" alt="Профиль Rezzx на Playerok" loading="lazy" decoding="async" onerror="this.remove()"><div class="pfs"><div><b>5.0</b><span>рейтинг</span></div><div><b>999</b><span>отзывов</span></div><div><b>2025</b><span>на Playerok с ноября</span></div></div><div class="cp">Профиль Rezzx на Playerok'+'</div>'+link+'</div>'
+'<div class="pfl"><div><b>Сначала вопросы, потом оплата</b><span>Напиши в Telegram и уточни всё до покупки. Никакой спешки.</span></div><div><b>Одна понятная цена</b><span>4 000 ₽ за весь курс. Без скрытых доплат и «апсейлов».</span></div><div><b>Без обещаний лёгких денег</b><span>Результат зависит от тебя. Курс даёт знания и пошаговый план.</span></div><div><b>Материалы после оплаты</b><span>Оплачиваешь, присылаешь чек, и я отправляю курс.</span></div></div></div></div>';
var p=document.getElementById('program');
if(p)p.parentNode.insertBefore(s,p);
})();
(function(){
var U='https://t.me/gartsc';
var st=document.createElement('style');
st.textContent='.pfx{display:flex;align-items:center;justify-content:space-between;gap:14px;margin-top:14px;padding:18px;border:1px solid var(--line2);border-radius:18px;background:radial-gradient(ellipse 70% 100% at 0 0,rgba(124,58,237,.22),transparent 70%),var(--panel)}.pfx b{display:block;font-size:16px}.pfx span{font-size:13px;color:var(--muted)}.pfx .btn{flex:none}';
document.head.appendChild(st);
var w=document.querySelector('#proof .wrap');
if(w){var d=document.createElement('div');d.className='pfx';d.innerHTML='<div><b>Пруфы и отзывы</b><span>Скриншоты и отзывы в Telegram</span></div><a class="btn w sm" href="'+U+'" target="_blank" rel="noopener">Открыть ↗</a>';w.appendChild(d)}
var c=document.querySelector('footer .col:last-child');
if(c){var a=document.createElement('a');a.href=U;a.target='_blank';a.rel='noopener';a.textContent='Пруфы и отзывы';c.appendChild(a)}
})();
(function(){
var IMG2='ИМЯ_ФАЙЛА.jpg';
var st=document.createElement('style');
st.textContent='.sx{margin-top:14px;border:1px solid var(--line);border-radius:18px;background:var(--panel);padding:14px;display:grid;gap:14px}@media(min-width:860px){.sx{grid-template-columns:1fr 1fr;align-items:center}}.sx img{width:100%;border-radius:12px}.sx .sn{display:grid;grid-template-columns:1fr 1fr;border:1px solid var(--line);border-radius:12px;overflow:hidden}.sx .sn div{padding:16px 12px;text-align:center;border-right:1px solid var(--line)}.sx .sn div:last-child{border-right:0}.sx .sn b{display:block;font-size:22px;font-weight:600}.sx .sn span{font-size:11.5px;color:var(--muted)}.sx .tt{font-size:12px;color:var(--muted);margin-top:10px}';
document.head.appendChild(st);
var w=document.querySelector('#proof .wrap');
if(w){
 var d=document.createElement('div');d.className='sx';
 d.innerHTML='<div><img src="'+encodeURI(IMG2)+'" alt="Статистика продаж" loading="lazy" decoding="async" onerror="this.remove()"><div class="tt">Статистика за всё время</div></div><div class="sn"><div><b>1 732</b><span>заказа</span></div><div><b>311 560 ₽</b><span>подтверждённые продажи</span></div></div>';
 var p=w.querySelector('.pfx');
 if(p)w.insertBefore(d,p);else w.appendChild(d);
}
})();
(function(){
var U='https://t.me/Rezxx_ru';
var st=document.createElement('style');
st.textContent='.ch{display:flex;flex-direction:column;gap:16px;padding:24px 20px;border:1px solid var(--line2);border-radius:22px;background:radial-gradient(ellipse 70% 100% at 100% 0,rgba(96,165,250,.2),transparent 70%),var(--panel)}@media(min-width:760px){.ch{flex-direction:row;align-items:center;justify-content:space-between;padding:28px}}.ch h2{font-size:clamp(22px,5.4vw,30px);margin:12px 0 8px}.ch p{color:var(--muted);font-size:14.5px;max-width:520px}.ch .btn{flex:none}';
document.head.appendChild(st);
var f=document.getElementById('faq');
if(f){var s=document.createElement('section');s.innerHTML='<div class="wrap"><div class="ch"><div><span class="eyebrow">Telegram-канал</span><h2>Подписывайся на <span class="grad">Rezxx</span></h2><p>Выкладываю полезную информацию про Playerok: разборы, советы и новости.</p></div><a class="btn w" href="'+U+'" target="_blank" rel="noopener">Подписаться →</a></div></div>';f.parentNode.insertBefore(s,f)}
var c=document.querySelector('footer .col:last-child');
if(c){var a=document.createElement('a');a.href=U;a.target='_blank';a.rel='noopener';a.textContent='Telegram-канал';c.appendChild(a)}
})();
