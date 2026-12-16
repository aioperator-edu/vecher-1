/* Карточки модулей #modules (04.12, её запрос): логотипы и цвета брендов у инструментов; результат инфографикой вместо текста; картинка целиком 3:2. Подключать только на русской странице. */
(function(){
const SI='/vecher-1/site/assets/stack/si/';
const ST='/vecher-1/site/assets/stack/';
const GEM='linear-gradient(135deg,#4796E3 10%,#9177C7 55%,#CA6673 95%)';
const IG='linear-gradient(45deg,#FEDA75 0%,#FA7E1E 25%,#D62976 55%,#962FBF 80%,#4F5BD5 100%)';
const svgI=(p)=>'data:image/svg+xml;utf8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>');
const ICON={
  search: svgI('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
  plug: svgI('<path d="M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0z M12 18v4"/>'),
  server: svgI('<rect x="3" y="4" width="18" height="7" rx="2"/><rect x="3" y="13" width="18" height="7" rx="2"/><path d="M7 7.5h.01M7 16.5h.01"/>'),
  clock: svgI('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
};
// логотип: {m: маска(url), bg: цвет/градиент} | {img: url} | {e: эмодзи} ; c = брендовый цвет для чипа
const T={
 'Claude':{m:SI+'claude.svg',bg:'#D97757',c:'#D97757'},
 'Claude Code':{img:ST+'claude-code.svg',c:'#D97757'},
 'Claude Projects':{m:SI+'claude.svg',bg:'#D97757',c:'#D97757'},
 'Routines':{m:SI+'claude.svg',bg:'#D97757',c:'#D97757'},
 'content-system':{m:SI+'claude.svg',bg:'#D97757',c:'#D97757'},
 'Gemini':{m:SI+'googlegemini.svg',bg:GEM,c:'#8E75B2'},
 'Gemini Gems':{m:SI+'googlegemini.svg',bg:GEM,c:'#8E75B2'},
 'ChatGPT':{m:SI+'openai.svg',bg:'#0b0c0e',c:'#10A37F'},
 'GPT Image':{m:SI+'openai.svg',bg:'#0b0c0e',c:'#10A37F'},
 'Perplexity':{m:SI+'perplexity.svg',bg:'#20808D',c:'#20808D'},
 'Deep Research':{m:ICON.search,bg:'#4285F4',c:'#4285F4'},
 'Parallel AI':{img:ST+'parallel.svg',c:'#15161a'},
 'NotebookLM':{img:ST+'notebooklm.svg',c:'#15161a'},
 'MCP':{m:ICON.plug,bg:'#15161a',c:'#15161a'},
 'Gmail':{m:SI+'gmail.svg',bg:'#EA4335',c:'#EA4335'},
 'Calendar':{m:SI+'googlecalendar.svg',bg:'#4285F4',c:'#4285F4'},
 'Telegram':{m:SI+'telegram.svg',bg:'#26A5E4',c:'#26A5E4'},
 'GitHub':{m:SI+'github.svg',bg:'#181717',c:'#181717'},
 'Vercel':{m:SI+'vercel.svg',bg:'#000',c:'#000'},
 'Supabase':{m:SI+'supabase.svg',bg:'#3FCF8E',c:'#3FCF8E'},
 'Nano Banana Pro':{e:'🍌',c:'#F2C200'},
 '21st.dev':{txt:'21',c:'#15161a'},
 'Higgsfield':{img:ST+'higgsfield.png',c:'#15161a'},
 'Kling':{img:ST+'kling.svg',c:'#18C3A8'},
 'Midjourney':{img:ST+'midjourney.svg',c:'#15161a'},
 'Playwright':{e:'🎭',c:'#2EAD33'},
 'ManyChat':{img:ST+'manychat.png',c:'#0084FF'},
 'Instagram DM':{m:SI+'instagram.svg',bg:IG,c:'#D62976'},
 'Kimi / OpenClaw':{img:ST+'openclaw.svg',c:'#E5484D'},
 'свой сервер':{m:ICON.server,bg:'#15161a',c:'#15161a'},
 'Google':{m:SI+'google.svg',bg:'#4285F4',c:'#4285F4'},
 'Meta Ads':{img:ST+'meta.svg',c:'#0467DF'},
};
const logo=(n)=>{const t=T[n]||{};
  if(t.img) return `<i class="kt-l"><img src="${t.img}" alt=""></i>`;
  if(t.m) return `<i class="kt-l"><b style="-webkit-mask-image:url('${t.m}');mask-image:url('${t.m}');background:${t.bg}"></b></i>`;
  if(t.e) return `<i class="kt-l kt-e">${t.e}</i>`;
  if(t.txt) return `<i class="kt-l kt-t">${t.txt}</i>`;
  return '';};
const col=(n)=>(T[n]||{}).c||'#15161a';
const ok='<s class="kt-ok">✓</s>', no='<s class="kt-no">✕</s>';
// Инфографика результата: только то, что написано в тексте результата модуля на сайте
const INFO={
 0:{big:'1 вечер',sub:'до первого результата',h:`<div class="kt-row">${['все главные нейросети','рабочее место настроено','первый результат'].map(t=>`<span class="kt-it">${ok}<em>${t}</em></span>`).join('')}</div>`},
 1:{big:'команда',sub:'AI-сотрудник под каждую задачу',h:`<div class="kt-row">${[['Gmail','почта'],['Calendar','календарь'],['Telegram','сообщения'],['GitHub','код']].map(([n,t])=>`<span class="kt-it kt-ag">${logo(n)}<em>${t}</em></span>`).join('')}</div>`},
 2:{big:'часы',sub:'а не недели',h:`<div class="kt-bars"><div class="kt-bar hl"><em>С AI</em><span><i style="--w:14%"></i></span><b>пара часов</b></div><div class="kt-bar"><em>Вручную</em><span><i style="--w:100%"></i></span><b>недели</b></div></div><div class="kt-row kt-sm">${['кто клиент','какая боль','какой продукт'].map(t=>`<span class="kt-it">${ok}<em>${t}</em></span>`).join('')}</div>`},
 3:{big:'оффер',sub:'по формуле Хормози',h:`<div class="kt-steps">${['ДНК клиента','Линейка с ценами','Оффер'].map((t,i)=>`<span class="kt-st"><s>${i+1}</s><em>${t}</em></span>`).join('<i class="kt-ar">→</i>')}</div>`},
 4:{big:'сайт с квизом',sub:'описал словами — готово',h:`<div class="kt-row">${['программисты','конструкторы','фрилансеры'].map(t=>`<span class="kt-it kt-x">${no}<em>${t}</em></span>`).join('')}<span class="kt-it kt-y">${ok}<em>сайт с квизом</em></span></div>`},
 5:{big:'16',sub:'форматов контента',h:`<div class="kt-g16">${Array.from({length:16},(_,i)=>`<i style="--d:${i*40}ms"></i>`).join('')}</div><div class="kt-row kt-sm">${['посты','сторис','рилсы','статьи','письма'].map(t=>`<span class="kt-tag">${t}</span>`).join('')}<span class="kt-tag kt-more">и другие</span></div>`},
 6:{big:'без фотографа',sub:'дизайнера и монтажёра',h:`<div class="kt-row">${['фото','видео','карусели','AI-аватар'].map(t=>`<span class="kt-it">${ok}<em>${t}</em></span>`).join('')}</div><div class="kt-row kt-sm">${['фотограф','дизайнер','монтажёр'].map(t=>`<span class="kt-it kt-x">${no}<em>${t}</em></span>`).join('')}</div>`},
 7:{big:'по расписанию',sub:'контент выходит сам',h:`<div class="kt-week">${[['Пн','instagram',2],['Вт','telegram',0],['Ср','instagram',1],['Чт','telegram',0],['Пт','instagram',2],['Сб','instagram',1],['Вс','telegram',0]].map(([d,p,f],i)=>`<span style="--d:${i*60}ms"><em>${d}</em><i class="f${f} kt-wp"><b style="-webkit-mask-image:url('${SI}${p}.svg');mask-image:url('${SI}${p}.svg')"></b></i></span>`).join('')}</div><div class="kt-row kt-sm"><span class="kt-tag">${logo('Instagram DM').replace('kt-l','kt-l kt-l12')}Instagram</span><span class="kt-tag">${logo('Telegram').replace('kt-l','kt-l kt-l12')}Telegram</span><span class="kt-tag"><i class="kt-dot f0"></i>пост</span><span class="kt-tag"><i class="kt-dot f1"></i>рилс</span><span class="kt-tag"><i class="kt-dot f2"></i>карусель</span></div>`},
 8:{big:'заявки',sub:'воронка работает за тебя',h:`<div class="kt-steps">${['Подписчик','Бот прогревает','Заявка'].map((t,i)=>`<span class="kt-st"><s>${i+1}</s><em>${t}</em></span>`).join('<i class="kt-ar">→</i>')}</div>`},
 9:{big:'24/7',sub:'продажи, пока ты спишь',h:`<div class="kt-row">${['голос','текст','возражения','до покупки'].map(t=>`<span class="kt-it">${ok}<em>${t}</em></span>`).join('')}</div>`},
 10:{big:'без рекламы',sub:'трафик не выключается',h:`<div class="kt-row">${[['Google','поиск'],['Google','карты'],['ChatGPT','ответы ChatGPT']].map(([n,t])=>`<span class="kt-it">${n==='Google'&&t==='карты'?`<i class="kt-l"><b style="-webkit-mask-image:url('${SI}googlemaps.svg');mask-image:url('${SI}googlemaps.svg');background:#34A853"></b></i>`:logo(n)}<em>${t}</em>${ok}</span>`).join('')}</div>`},
 11:{big:'реклама',sub:'сама настраивается AI',h:`<div class="kt-steps">${['Креативы','Анализ','Оптимизация'].map((t,i)=>`<span class="kt-st"><s>${i+1}</s><em>${t}</em></span>`).join('<i class="kt-ar">→</i>')}<i class="kt-ar kt-loop">↺</i></div>`},
};
const BASE=`
.kt-l{display:inline-grid;place-items:center;width:16px;height:16px;flex:none;font-style:normal}
.kt-l img{width:100%;height:100%;object-fit:contain}
.kt-l b{display:block;width:100%;height:100%;-webkit-mask-size:contain;mask-size:contain;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-position:center;mask-position:center}
.kt-e{font-size:14px;line-height:1}
.kt-t{font:800 9px/1 Manrope,Inter,sans-serif;background:#15161a;color:#fff;border-radius:4px}
.mp-tools .kt-chip{display:inline-flex;align-items:center;gap:7px}
.kt-n{font-style:normal}
.kt-ok,.kt-no{text-decoration:none;font-weight:800;font-size:11px;display:inline-grid;place-items:center;width:16px;height:16px;border-radius:50%;flex:none}
.kt-ok{background:#ffd400;color:#15161a}.kt-no{background:#e6e8eb;color:#8a8f98}
.kt-info{margin:0 0 12px;border-radius:16px}
.kt-info .kt-row{display:flex;flex-wrap:wrap;gap:8px}
.kt-it{display:inline-flex;align-items:center;gap:6px}
.kt-it em,.kt-st em,.kt-bar em,.kt-tag{font-style:normal}
.kt-x em{text-decoration:line-through;opacity:.6}
.kt-bars{display:grid;gap:7px;margin-bottom:10px}
.kt-bar{display:grid;grid-template-columns:72px 1fr auto;align-items:center;gap:10px;font-size:12px}
.kt-bar span{height:10px;border-radius:6px;background:rgba(127,127,127,.18);overflow:hidden}
.kt-bar span i{display:block;height:100%;width:0;border-radius:6px;background:#9aa0a8;transition:width 1.1s cubic-bezier(.2,.8,.2,1)}
.kt-bar.hl span i{background:#ffd400}
.kt-in .kt-bar span i{width:var(--w)}
.kt-bar b{font-weight:700}
.kt-steps{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
.kt-st{display:inline-flex;align-items:center;gap:7px;padding:6px 10px 6px 6px;border-radius:999px}
.kt-st s{text-decoration:none;display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:#ffd400;color:#15161a;font:800 11px/1 Manrope,Inter,sans-serif}
.kt-ar{font-style:normal;opacity:.5}
.kt-g16{display:grid;grid-template-columns:repeat(16,1fr);gap:4px;margin-bottom:10px}
.kt-g16 i{height:14px;border-radius:4px;background:#ffd400;opacity:.25;transform:scale(.6);transition:all .4s var(--d) cubic-bezier(.2,.8,.2,1)}
.kt-in .kt-g16 i{opacity:1;transform:none}
.kt-tag{display:inline-flex;align-items:center;gap:5px;font-size:12px;padding:3px 9px;border-radius:999px}
.kt-week{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin-bottom:10px}
.kt-week span{display:grid;gap:5px;justify-items:center;font-size:11px;opacity:.3;transition:opacity .4s var(--d)}
.kt-in .kt-week span{opacity:1}
.kt-week i,.kt-dot{display:block;width:100%;height:16px;border-radius:5px}
.kt-dot{width:8px;height:8px;border-radius:50%}
.f0{background:#ffd400}.f1{background:#ff6b57}.f2{background:#5b8def}
.kt-sm{margin-top:2px}
.kt-big{display:grid;gap:2px}
.kt-big b{font:800 22px/1 Manrope,Inter,sans-serif;letter-spacing:-.01em}
.kt-big small{font-size:11px;opacity:.65}
.kt-info{display:grid;grid-template-columns:auto 1fr;gap:14px 18px;align-items:center}
@media (max-width:640px){.kt-info{grid-template-columns:1fr}}
@media (max-width:640px){.kt-bar{grid-template-columns:60px 1fr auto}.kt-g16{grid-template-columns:repeat(8,1fr)}}
`;
const V6=`
/* 6 · Ровно по её запросу: белые карточки как есть; 1) логотипы и цвета брендов у инструментов; 2) результат инфографикой вместо текста (без повтора); 3) картинка целиком 3:2, без растяжения и обрезки */
#modules article.mp-mod{align-items:start!important}
#modules .mp-mod__ph{align-self:start!important;width:100%!important;height:auto!important;aspect-ratio:3/2;overflow:hidden}
#modules .mp-mod__ph img{width:100%!important;height:100%!important;object-fit:cover}
.mp-tools .kt-chip{background:#fff;border:1px solid color-mix(in srgb,var(--b) 40%,#e3e6ea);color:#15161a;font-size:12px}
.mp-tools .kt-chip .kt-l{width:16px;height:16px}
#modules .mp-res{display:none!important}
.kt-info{background:none;border-radius:0;padding:0;color:#15161a;font-size:13px;grid-template-columns:auto 1fr;gap:10px 22px}
.kt-info .kt-lbl{grid-column:1/-1;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase;color:#8a8f98}
.kt-info .kt-big b{font:700 30px/1 Unbounded,sans-serif;color:#15161a;justify-self:start}
.kt-info .kt-big small{font-size:12px;color:#6b7078;opacity:1}
.kt-info .kt-it,.kt-info .kt-st,.kt-info .kt-tag{background:none;padding:0}
.kt-info .kt-row{gap:8px 16px}
.kt-info .kt-st{padding:0}
`;

function run(){
  const cards=[...document.querySelectorAll('#modules article.mp-mod')];
  if(!cards.length) return;
  const st=document.createElement('style'); st.id='kt-style'; st.textContent=BASE+V6; document.head.appendChild(st);
  cards.forEach(c=>{
    const n=parseInt((c.querySelector('.mp-mod__n')||{}).textContent?.replace(/\D/g,''),10);
    const tl=c.querySelector('.mp-tools');
    if(tl) [...tl.children].filter(x=>!x.classList.contains('ag-chip')).forEach(s=>{const name=s.textContent.trim(); s.classList.add('kt-chip'); s.style.setProperty('--b',col(name)); s.innerHTML=logo(name)+'<em class="kt-n">'+name+'</em>';});
    const inf=INFO[n]; const res=c.querySelector('.mp-res');
    if(inf&&res){const d=document.createElement('div'); d.className='kt-info';
      d.innerHTML=`<span class="kt-lbl">Результат</span><div class="kt-big"><b>${inf.big}</b><small>${inf.sub}</small></div><div class="kt-body">${inf.h}</div>`;
      res.parentNode.insertBefore(d,res);}
  });
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('kt-in');io.unobserve(e.target);}}),{threshold:.35}); cards.forEach(c=>io.observe(c));}
  else cards.forEach(c=>c.classList.add('kt-in'));
}
if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
