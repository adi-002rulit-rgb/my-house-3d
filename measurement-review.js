/* ADKH House: non-destructive architectural measurement checklist. */
(()=>{
"use strict";
const items=[
["P0","Лестница","Высота между чистыми полами","3,74 м в модели","Измерить на объекте"],
["P0","Лестница","Третий марш, 6 ступеней","≈25,97 см на подступенок в модели","Пересчитать по настоящим вертикальным и горизонтальным замерам"],
["P0","Лестница","Нижний, средний марши и забежные ступени","5 + 3 ступени и по 3 на поворотах — модель","Измерить проступи, подъём и внутреннюю ширину"],
["P1","Лестница","Чистая ширина марша","1,05 м в модели","Измерить между готовыми поверхностями"],
["P1","Проёмы","Левый проём у лестницы","0,95 × 2,99 м в модели","Сверить ширину, высоту и перемычку"],
["P1","Окна","Окно над лестницей","Низ 1,82 м, верх 3,52 м в модели","Сверить отметки от чистого пола"],
["P1","Окна","Два окна зала и окно кухни","Ширины 2,30 + 2,30 и 3,00 м в модели","Сверить размеры и высоты"],
["P1","Проёмы","Дверь кладовой","1,12 × 2,20 м в модели","Проверить свободное открывание около ступеней"],
["P1","Конструкция","Толщина плиты второго этажа","0,18 м в модели","Измерить толщину и отметку низа"],
["P2","Здание","Габариты дома","19,03 × 11,40 м по плану","Сверить с реальными размерами"],
["P2","Здание","Перепад двор / первый этаж","≈0,60 м — визуальная оценка","Измерить отметки"],
["P2","Санузел","Площадь ванной","8,88 м² по плану / 9,38 м² в экспликации","Разрешить расхождение"],
["P2","Спальня","Западное окно","≈1,65 м предварительно","Уточнить ширину и расположение"]
];
const bar=document.getElementById("clientQuickBar");
if(!bar)return;
const css=document.createElement("style");
css.textContent=[
'#measurementBackdrop[hidden]{display:none!important}',
'#measurementBackdrop{position:fixed;inset:0;z-index:220;background:#06101bd9;display:grid;place-items:center;padding:12px;backdrop-filter:blur(9px)}',
'#measurementModal{width:min(780px,100%);max-height:calc(100dvh - 24px);display:flex;flex-direction:column;background:#142633;border:1px solid #d8bc8c99;border-radius:19px;box-shadow:0 20px 75px #0009;color:#fbf3e5;font:13px system-ui}',
'#measurementModal .header{padding:19px 20px;display:flex;justify-content:space-between;align-items:start;gap:15px;border-bottom:1px solid #ffffff28}',
'#measurementModal h2{margin:0;font-size:21px}#measurementModal p{line-height:1.5;color:#d0d8d8;margin:6px 0}',
'#measurementModal .warning{margin:14px 20px;border-left:3px solid #e5b76a;background:#ffffff0a;padding:11px 13px;color:#f5d6a2;line-height:1.5}',
'#measurementModal .filters{display:flex;align-items:center;gap:8px;padding:0 20px 12px;flex-wrap:wrap}',
'#measurementModal button,#measurementModal select{border:1px solid #ffffff47;border-radius:9px;background:#294557;color:white;padding:9px 11px;font:inherit;cursor:pointer}',
'#measurementModal button:focus-visible,#measurementModal select:focus-visible{outline:2px solid #e8c18a}',
'#measurementModal .count{margin-left:auto;color:#c7d2d4}',
'#measurementModal .list{overflow:auto;min-height:0;padding:0 20px 12px;display:grid;gap:8px}',
'#measurementModal .item{padding:12px 13px;border:1px solid #ffffff23;border-radius:11px;background:#ffffff08;display:flex;gap:12px;justify-content:space-between;align-items:center}',
'#measurementModal .item.reviewed{opacity:.55}#measurementModal .item strong{display:block;font-size:13px}',
'#measurementModal .item p{font-size:12px}#measurementModal .item small{color:#e6cba3;font-size:11px}',
'#measurementModal .item label{display:flex;align-items:center;gap:6px;white-space:nowrap;font-size:11px}',
'#measurementModal input{accent-color:#d2b17c;width:17px;height:17px}',
'#measurementModal footer{padding:12px 20px;border-top:1px solid #ffffff27;display:flex;align-items:center;justify-content:space-between;gap:8px}',
'#measurementModal footer span{font-size:11px;color:#c8d0d1}',
'@media(max-width:600px){#measurementModal .item{display:block}#measurementModal .item label{margin-top:9px}#measurementModal .warning{margin:10px}#measurementModal .list{padding:0 10px 10px}#measurementModal .header,#measurementModal .filters,#measurementModal footer{padding:11px}#measurementModal .count{width:100%}}'
].join('');
document.head.append(css);
function make(tag,klass,value){const el=document.createElement(tag);if(klass)el.className=klass;if(value!==undefined)el.textContent=value;return el;}
const launch=make("button",null,"◫ Замеры");launch.id="measurementReviewLaunch";launch.type="button";launch.title="Сверка размеров перед строительством";launch.setAttribute("aria-expanded","false");bar.append(launch);
const backdrop=make("div");backdrop.id="measurementBackdrop";backdrop.hidden=true;
const modal=make("section");modal.id="measurementModal";modal.setAttribute("role","dialog");modal.setAttribute("aria-modal","true");modal.setAttribute("aria-labelledby","measurementHeading");backdrop.append(modal);
const head=make("div","header");
const intro=make("div");const title=make("h2",null,"Сверка размеров дома");title.id="measurementHeading";intro.append(title,make("p",null,"Первый этаж · ориентировочная 3D-концепция"));
const close=make("button",null,"✕ Закрыть");close.type="button";head.append(intro,close);
const warning=make("div","warning","Важно: подступенки третьего марша в модели около 26 см — это сигнал несогласованной геометрии, а не разрешение на строительство. Требуется обмер и профессиональный перерасчёт лестницы.");
const filters=make("div","filters");
const select=make("select");select.setAttribute("aria-label","Приоритет замеров");
for(const [value,label] of [["all","Все пункты"],["P0","Критичные · P0"],["P1","Важно · P1"],["P2","Уточнить · P2"],["todo","Не просмотрено"]]){const o=make("option",null,label);o.value=value;select.append(o);}
const copy=make("button",null,"Скопировать список");copy.type="button";
const count=make("span","count");count.setAttribute("aria-live","polite");
filters.append(select,copy,count);
const list=make("div","list");list.setAttribute("role","list");
const foot=make("footer");foot.append(make("span",null,"Отметка значит «просмотрено», не «размер подтверждён»."));
const clear=make("button",null,"Сбросить отметки");clear.type="button";foot.append(clear);
modal.append(head,warning,filters,list,foot);document.body.append(backdrop);
const key="adkh.house.measurement.review.v1";let reviewed={};
try{const val=JSON.parse(localStorage.getItem(key)||"{}");if(val&&typeof val==="object"&&!Array.isArray(val))reviewed=val;}catch(_){}
function render(){
 list.replaceChildren();let visible=0;
 items.forEach((item,i)=>{
  if(select.value!=="all"&&select.value!==item[0]&&!(select.value==="todo"&&!reviewed[i]))return;
  visible++;const row=make("div","item"+(reviewed[i]?" reviewed":""));row.setAttribute("role","listitem");
  const desc=make("div");desc.append(make("strong",null,item[0]+" · "+item[1]+" · "+item[2]),make("p",null,"Модель: "+item[3]),make("small",null,"Проверить: "+item[4]));
  const label=make("label");const checkbox=make("input");checkbox.type="checkbox";checkbox.checked=Boolean(reviewed[i]);
  checkbox.addEventListener("change",()=>{reviewed[i]=checkbox.checked;try{localStorage.setItem(key,JSON.stringify(reviewed));}catch(_){}render();});
  label.append(checkbox,document.createTextNode("Просмотрено"));row.append(desc,label);list.append(row);
 });
 if(!visible)list.append(make("p",null,"В этом разделе нет пунктов."));
 count.textContent="Просмотрено "+items.filter((_,i)=>reviewed[i]).length+" / "+items.length;
}
let previous=null;
function open(){previous=document.activeElement;backdrop.hidden=false;launch.setAttribute("aria-expanded","true");render();close.focus();}
function hide(){backdrop.hidden=true;launch.setAttribute("aria-expanded","false");if(previous&&previous.focus)previous.focus();}
launch.addEventListener("click",open);close.addEventListener("click",hide);
backdrop.addEventListener("click",e=>{if(e.target===backdrop)hide();});
document.addEventListener("keydown",e=>{
 if(backdrop.hidden)return;
 if(e.key==="Escape"){e.preventDefault();hide();}
 if(e.key==="Tab"){
  const nodes=[...modal.querySelectorAll("button,select,input")].filter(n=>n.getClientRects().length);
  if(e.shiftKey&&document.activeElement===nodes[0]){e.preventDefault();nodes[nodes.length-1].focus();}
  else if(!e.shiftKey&&document.activeElement===nodes[nodes.length-1]){e.preventDefault();nodes[0].focus();}
 }
});
select.addEventListener("change",render);
clear.addEventListener("click",()=>{reviewed={};try{localStorage.removeItem(key);}catch(_){}render();});
copy.addEventListener("click",async()=>{
 const text="ADKH House — замеры\n\n"+items.map(x=>x[0]+" · "+x[1]+" · "+x[2]+"\nМодель: "+x[3]+"\nПроверить: "+x[4]).join("\n\n");
 try{await navigator.clipboard.writeText(text);copy.textContent="Скопировано ✓";}catch(_){copy.textContent="Не удалось скопировать";}
 setTimeout(()=>{copy.textContent="Скопировать список";},1800);
});
})();
