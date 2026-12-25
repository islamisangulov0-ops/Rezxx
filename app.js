document.documentElement.classList.add('js');
(function(){
var TG='https://t.me/Rezxx_x?text='+encodeURIComponent('Привет! Хочу купить курс по Playerok');
function links(){document.querySelectorAll('[data-tg]').forEach(function(a){a.href=TG})}
links();
var sb=document.getElementById('starbtn');if(sb)sb.remove();

var b=document.getElementById('burger'),m=document.getElementById('mnav');
b.onclick=function(){m.classList.toggle('open')};
m.querySelectorAll('a').forEach(function(a){a.onclick=function(){m.classList.remove('open')}});

var D=[
['m','01','Модуль 01','Старт на Playerok','Регистрация, настройка профиля и первые шаги на площадке.','01_glavny_banner.png'],
['m','02','Модуль 02','Выбор ниши','Как найти нишу и понять, что пользуется спросом.','03_realny_zarabotok.png'],
['m','03','Модуль 03','Оформление лотов','Названия, описания и картинки, которые привлекают покупателей.','04_svoi_magazin.png'],
['m','04','Модуль 04','Продажи и общение','Как общаться с покупателями и доводить сделки до конца.','02_obuchenie_s_nulya.png'],
['b','B1','Бонус','Шаблоны описаний','Готовые заготовки для описаний твоих лотов.','bonus_shablony_opisaniy.png'],
['b','B2','Бонус','Чек-лист запуска','Список шагов, чтобы ничего не забыть при старте.','bonus_chek_list_zapuska.png'],
['b','B3','Бонус','Частые ошибки','Разбор ошибок новичков, чтобы не повторять их.','bonus_chastye_oshibki.png']
];
var cg=document.getElementById('cg');
cg.innerHTML=D.map(function(d){
 var st=d[0]=='b'?' style="aspect-ratio:27/10"':'';
 return '<article class="cd" data-k="'+d[0]+'"><div class="ph"'+st+'><span class="badge mono">'+d[2]+'</span><span class="no mono">'+d[1]+'</span><img src="'+d[5]+'" alt="" loading="lazy" decoding="async" onerror="this.remove()"></div><div class="bd"><h3>'+d[3]+'</h3><p>'+d[4]+'</p><a class="lk" data-tg href="'+TG+'" target="_blank" rel="noopener">Купить курс →</a></div></article>';
}).join('');
links();
var fb=document.querySelectorAll('#filters button');
fb.forEach(function(x){x.onclick=function(){
 fb.forEach(function(y){y.classList.remove('on')});x.classList.add('on');
 var f=x.getAttribute('data-f');
 cg.querySelectorAll('.cd').forEach(function(c){c.hidden=!(f=='all'||c.getAttribute('data-k')==f)});
}});

var rv=document.querySelectorAll('.rv');
function show(){rv.forEach(function(e){e.classList.add('in')})}
if('IntersectionObserver' in window){
 var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
 rv.forEach(function(e){io.observe(e)});setTimeout(show,4000);
}else show();

var s=document.createElement('style');
s.textContent='#pg{position:fixed;top:0;left:0;height:2px;width:0;z-index:100;background:linear-gradient(90deg,#a78bfa,#60a5fa)}@keyframes pl{50%{box-shadow:0 0 26px rgba(167,139,250,.55)}}.btn.w{animation:pl 3s ease-in-out infinite}';
document.head.appendChild(s);
var pg=document.createElement('div');pg.id='pg';document.body.appendChild(pg);
var tk=0;
addEventListener('scroll',function(){if(tk)return;tk=1;requestAnimationFrame(function(){
 var h=document.documentElement.scrollHeight-innerHeight;
 pg.style.width=(h>0?scrollY/h*100:0)+'%';tk=0})},{passive:true});

var t=document.getElementById('tilt');
if(t){
 t.addEventListener('pointermove',function(e){
  var r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  t.style.transform='rotateY('+(x*14)+'deg) rotateX('+(-y*14)+'deg)';
 });
 t.addEventListener('pointerleave',function(){t.style.transform=''});
}

var c=document.getElementById('stars'),x=c.getContext('2d'),lw=0;
function ds(){
 if(innerWidth==lw)return;lw=innerWidth;
 c.width=innerWidth;c.height=innerHeight;
 for(var i=0;i<110;i++){
  x.globalAlpha=.15+Math.random()*.6;
  x.fillStyle=i%5?'#fff':'#a78bfa';
  x.beginPath();x.arc(Math.random()*c.width,Math.random()*c.height,Math.random()*1.2+.2,0,6.3);x.fill();
 }
}
ds();addEventListener('resize',ds);
})();
var fx=document.createElement('style');
fx.textContent='.wrap{width:100%!important;max-width:1120px!important;margin-left:auto!important;margin-right:auto!important;padding-left:18px!important;padding-right:18px!important}.hd{display:flex!important;justify-content:space-between!important;align-items:center!important;width:100%!important}.lg{flex:none!important;white-space:nowrap}.hr{margin-left:auto!important;flex:none!important}.mnav{padding-left:18px!important;padding-right:18px!important}';
document.head.appendChild(fx);
