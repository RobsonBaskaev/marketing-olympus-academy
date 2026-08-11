"use client";
import {useEffect,useRef,useState} from "react";

const CONTACT_EMAIL="robson.baskaev@gmail.com";
const fmt=v=>v.toLocaleString("ru-RU");
const TONES={
 alpine:{a:"#f2bc45",b:"#d8931f",c:"#f8d67f"},
 mountain:{a:"#d8931f",b:"#a96a12",c:"#ecb24e"},
 meadow:{a:"#f6c84f",b:"#e2a327",c:"#fbe093"},
 chestnut:{a:"#a35f1a",b:"#5f3408",c:"#c4832e"},
};
const sorts=[
 {id:"alpine",no:"01",name:"Альпийский",notes:"Нежный · Цветочный · Лёгкий",story:"Разнотравье лугов выше 2000 метров: светлый, прозрачный, с тонким цветочным финалом.",weight:"500 г",price:1590},
 {id:"mountain",no:"02",name:"Горный",notes:"Насыщенный · Травянистый · Глубокий",story:"Дикие медоносы каменистых склонов: плотный характер и долгое тёплое послевкусие.",weight:"500 г",price:1790},
 {id:"meadow",no:"03",name:"Луговой",notes:"Мягкий · Солнечный · Ароматный",story:"Июльские предгорные луга: душистый и солнечный, самый уютный к чаю и завтракам.",weight:"500 г",price:1490},
 {id:"chestnut",no:"04",name:"Каштановый",notes:"Терпкий · Благородный · Долгое послевкусие",story:"Каштановые леса черноморских предгорий: тёмный, взрослый вкус с лёгкой горчинкой.",weight:"500 г",price:1990},
];
const sets=[
 {id:"gift",name:"Подарочный набор",weight:"3 × 200 г",price:4490},
 {id:"tasting",name:"Дегустационный набор",weight:"3 × 150 г",price:2490},
];
const catalog=Object.fromEntries([...sorts,...sets].map(p=>[p.id,p]));
const questions=[
 {k:"taste",t:"Какой вкус предпочитаете?",o:["Нежный","Насыщенный","Необычный"]},
 {k:"aim",t:"Для чего выбираете?",o:["Для себя","К чаю","К завтракам","В подарок"]},
 {k:"prio",t:"Что важнее?",o:["Аромат","Насыщенность","Редкость"]},
];
const pairs=[
 {k:"cheese",t:"Мёд + сыр",d:"Каштановый — к выдержанным и голубым сырам"},
 {k:"tea",t:"Мёд + чай",d:"Горный — к чёрному чаю и горным травам"},
 {k:"nuts",t:"Мёд + орехи",d:"Альпийский — к грецкому ореху и миндалю"},
 {k:"bread",t:"Мёд + хлеб",d:"Луговой — к тёплому хлебу и сливочному маслу"},
 {k:"yogurt",t:"Мёд + йогурт",d:"Альпийский — к йогурту и мягкому творогу"},
];
const trust=[
 {k:"nat",t:"100% натуральный"},
 {k:"pure",t:"Без добавок"},
 {k:"batch",t:"Небольшие партии"},
 {k:"direct",t:"С пасеки напрямую"},
];
const why=[
 ["I","Место","Собран в горных районах Кавказа."],
 ["II","Вкус","Каждый сорт имеет собственный характер."],
 ["III","Партия","Небольшие сезонные сборы."],
 ["IV","Происхождение","Вы знаете, откуда приехала ваша банка."],
];
const reviews=[
 {q:"Заказывала в подарок, но одну банку оставила себе. Каштановый — это отдельный разговор: терпкий, взрослый, ничего общего с магазинным.",a:"Екатерина · Москва"},
 {q:"Открыли горный за завтраком — и всё, банка закончилась за неделю. Пахнет травами, а не сахаром.",a:"Дмитрий · Санкт-Петербург"},
 {q:"Дарил набор партнёрам на Новый год. Коробку открывали при мне — реакция дороже любых слов.",a:"Артур · Краснодар"},
];
const faq=[
 ["Как понять, что мёд натуральный?","Натуральный мёд пахнет травами и цветами, а не сиропом, со временем кристаллизуется и немного различается от партии к партии — как вино разных лет. На каждой банке мы указываем сорт, район сбора и сезон."],
 ["Почему мёд засахаривается?","Кристаллизация — естественное свойство настоящего мёда: так ведут себя природные сахара без промышленной обработки. Если хотите вернуть жидкую текстуру, прогрейте банку на водяной бане не выше 40 °C — вкус и польза сохранятся."],
 ["Как хранить мёд правильно?","В тёмном месте при температуре до 25 °C, с плотно закрытой крышкой и сухой ложкой. Холодильник не нужен: мёд — один из немногих продуктов, которые не портятся сами по себе."],
 ["Какие сроки и доставка?","Отправляем в течение 1–2 дней после подтверждения заказа. Доставка по России занимает 2–7 дней, каждая банка едет в жёсткой защитной упаковке."],
 ["Можно ли оформить заказ как подарок?","Да. Соберём набор в подарочную коробку, вложим карточку происхождения и открытку с вашим текстом — просто скажите об этом при подтверждении заказа."],
];
const whyText={alpine:"лёгкий цветочный вкус без тяжёлой сладости",meadow:"самый душистый и солнечный характер",mountain:"плотный травянистый вкус с глубоким послевкусием",chestnut:"редкий терпкий вкус с благородной горчинкой"};
const aimText={"Для себя":"его хочется открывать не спеша, ложка за ложкой","К чаю":"он лучше всего раскрывается в паре с чаем","К завтракам":"он создан для неторопливых завтраков","В подарок":"такую банку приятно вручить лично"};

function JarArt({p,tone,no,name,x=0,y=0,s=1}){
 const body="M48 98 Q43 104 43 116 L43 252 Q43 288 79 288 L141 288 Q177 288 177 252 L177 116 Q177 104 172 98 Z";
 return <g transform={`translate(${x} ${y}) scale(${s})`}>
  <defs><linearGradient id={p+"h"} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={tone.c}/><stop offset=".24" stopColor={tone.a}/><stop offset="1" stopColor={tone.b}/></linearGradient></defs>
  <ellipse cx="110" cy="292" rx="82" ry="9" fill="#241a12" opacity=".15"/>
  <path d={body} fill={`url(#${p}h)`}/>
  <path d={body} fill="none" stroke="#241a12" strokeOpacity=".1"/>
  <ellipse cx="110" cy="112" rx="58" ry="10" fill={tone.c} opacity=".55"/>
  <rect x="54" y="114" width="15" height="158" rx="7.5" fill="#fff" opacity=".22"/>
  <rect x="154" y="120" width="7" height="144" rx="3.5" fill="#fff" opacity=".13"/>
  <rect x="40" y="64" width="140" height="36" rx="10" fill="#241a12"/>
  <rect x="47" y="70" width="126" height="3" rx="1.5" fill="#4a3826" opacity=".8"/>
  <rect x="40" y="88" width="140" height="4" rx="2" fill="#0f0a06" opacity=".55"/>
  <rect x="61" y="156" width="98" height="98" rx="5" fill="#f8f2e3"/>
  <rect x="61" y="156" width="98" height="98" rx="5" fill="none" stroke="#d9cbaa"/>
  <rect x="66.5" y="161.5" width="87" height="87" rx="3" fill="none" stroke="#b9974f" strokeOpacity=".55"/>
  <text x="110" y="190" textAnchor="middle" fontFamily="'Playfair Display',serif" fontStyle="italic" fontWeight="600" fontSize="22" fill="#2b2016">№ {no}</text>
  <line x1="82" y1="200" x2="138" y2="200" stroke="#b9974f" opacity=".7"/>
  <text x="110" y="218" textAnchor="middle" fontFamily="Manrope,sans-serif" fontWeight="800" fontSize="11.5" letterSpacing="1" fill="#2b2016">{name.toUpperCase()}</text>
  <text x="110" y="237" textAnchor="middle" fontFamily="Manrope,sans-serif" fontWeight="600" fontSize="8.5" letterSpacing="3" fill="#8a765a">КАВКАЗ</text>
 </g>;
}

function Dipper({x,y,r=0,s=1}){
 return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
  <rect x="-5" y="-124" width="10" height="100" rx="5" fill="#8a5a2b"/>
  <ellipse cx="0" cy="-18" rx="30" ry="9" fill="#a06c33"/>
  <ellipse cx="0" cy="-6" rx="26" ry="8" fill="#8a5a2b"/>
  <ellipse cx="0" cy="5" rx="22" ry="7" fill="#a06c33"/>
  <ellipse cx="0" cy="15" rx="17" ry="6" fill="#8a5a2b"/>
 </g>;
}

function Sprig({x,y,s=1,r=0,f="#24402f",o=1}){
 return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
  <path d="M0 0 Q-6 -46 -2 -92" stroke={f} strokeWidth="3" fill="none" strokeLinecap="round"/>
  <path d="M-3 -30 Q-20 -36 -26 -52 Q-8 -50 -3 -38 Z" fill={f}/>
  <path d="M-4 -52 Q12 -58 18 -74 Q0 -72 -4 -60 Z" fill={f}/>
  <path d="M-3 -72 Q-18 -78 -22 -92 Q-6 -90 -2 -80 Z" fill={f}/>
  <circle cx="-2" cy="-96" r="4" fill={f}/>
 </g>;
}

function HeroScene(){
 return <svg className="hy-scene" viewBox="0 0 760 640" role="img" aria-label="Банка горного мёда на камне, за ней — Кавказские горы в тёплом вечернем свете">
  <defs>
   <linearGradient id="hsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#f7ead0"/><stop offset=".55" stopColor="#f2d9a4"/><stop offset="1" stopColor="#eac07c"/></linearGradient>
   <radialGradient id="hsGlow"><stop offset="0" stopColor="#fbe7ad" stopOpacity=".95"/><stop offset="1" stopColor="#fbe7ad" stopOpacity="0"/></radialGradient>
   <linearGradient id="hsFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cbc6b0"/><stop offset="1" stopColor="#a8a68f"/></linearGradient>
   <linearGradient id="hsMid" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a9a76"/><stop offset="1" stopColor="#61775a"/></linearGradient>
   <linearGradient id="hsNear" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3f5d47"/><stop offset="1" stopColor="#28422f"/></linearGradient>
   <linearGradient id="hsMead" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5c7a4e"/><stop offset="1" stopColor="#3a5734"/></linearGradient>
   <radialGradient id="hsVin" cx=".5" cy=".42" r=".78"><stop offset=".6" stopColor="#2b2016" stopOpacity="0"/><stop offset="1" stopColor="#2b2016" stopOpacity=".24"/></radialGradient>
   <filter id="hsGrain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0"/></filter>
  </defs>
  <rect width="760" height="470" fill="url(#hsSky)"/>
  <circle cx="584" cy="130" r="165" fill="url(#hsGlow)"/>
  <circle cx="584" cy="130" r="42" fill="#fbeec4"/>
  <path d="M0 274 L70 226 L128 258 L214 158 L268 216 L330 184 L404 252 L470 210 L548 168 L610 238 L676 200 L760 258 L760 332 L0 332 Z" fill="url(#hsFar)"/>
  <path d="M196 179 L214 158 L233 179 L226 173 L219 184 L211 172 L204 183 Z" fill="#f5f1e3" opacity=".95"/>
  <path d="M533 184 L548 168 L564 185 L557 178 L551 189 L543 177 Z" fill="#f5f1e3" opacity=".92"/>
  <path d="M58 234 L70 226 L82 233 L75 230 L68 237 Z" fill="#f5f1e3" opacity=".8"/>
  <path d="M0 330 Q120 268 250 300 Q360 326 470 288 Q590 248 700 296 L760 316 L760 410 L0 410 Z" fill="url(#hsMid)"/>
  <path d="M0 402 Q150 336 300 372 Q450 406 570 360 Q660 328 760 368 L760 480 L0 480 Z" fill="url(#hsNear)"/>
  <path d="M0 640 L0 470 Q200 430 420 452 Q600 468 760 446 L760 640 Z" fill="url(#hsMead)"/>
  <g><ellipse cx="135" cy="486" rx="22" ry="4" fill="#2b2016" opacity=".2"/><ellipse cx="170" cy="490" rx="19" ry="3.5" fill="#2b2016" opacity=".18"/><rect x="122" y="478" width="4" height="8" fill="#4a3826"/><rect x="144" y="478" width="4" height="8" fill="#4a3826"/><rect x="118" y="452" width="34" height="27" rx="2" fill="#e2d3b3"/><rect x="116" y="447" width="38" height="7" rx="2" fill="#5b4732"/><rect x="130" y="470" width="10" height="3" rx="1.5" fill="#5b4732"/><rect x="158" y="482" width="4" height="7" fill="#4a3826"/><rect x="176" y="482" width="4" height="7" fill="#4a3826"/><rect x="155" y="459" width="28" height="24" rx="2" fill="#d8c6a4"/><rect x="153" y="454" width="32" height="6" rx="2" fill="#5b4732"/><rect x="164" y="475" width="9" height="3" rx="1.5" fill="#5b4732"/></g>
  <g fill="#f4e9c8" opacity=".8"><circle cx="210" cy="500" r="2.6"/><circle cx="262" cy="520" r="2"/><circle cx="330" cy="505" r="2.6"/><circle cx="470" cy="512" r="2"/><circle cx="545" cy="498" r="2.6"/><circle cx="620" cy="516" r="2"/><circle cx="152" cy="528" r="2"/><circle cx="688" cy="502" r="2.6"/></g>
  <g fill="#e3b64f" opacity=".75"><circle cx="240" cy="512" r="2"/><circle cx="500" cy="521" r="2.4"/><circle cx="660" cy="508" r="2"/></g>
  <ellipse cx="392" cy="596" rx="220" ry="38" fill="#5f5546"/>
  <path d="M188 592 Q196 548 260 540 Q330 520 430 524 Q540 528 574 552 Q600 566 596 592 Q560 612 392 616 Q230 612 188 592 Z" fill="#7d705e"/>
  <path d="M240 560 Q320 542 430 546" stroke="#93866f" strokeWidth="5" fill="none" opacity=".5" strokeLinecap="round"/>
  <JarArt p="hj" tone={TONES.mountain} no="02" name="Горный" x={276} y={262}/>
  <Dipper x={566} y={468} r={26}/>
  <rect x="562" y="478" width="6" height="44" rx="3" fill="#d8931f" opacity=".9"/>
  <circle className="hy-drop" cx="565" cy="480" r="5.5" fill="#d8931f"/>
  <ellipse cx="565" cy="560" rx="17" ry="5" fill="#d8931f" opacity=".85"/>
  <Sprig x={72} y={636} s={1.3}/>
  <Sprig x={130} y={640} s={.85} r={9} f="#2f4f39" o=".85"/>
  <Sprig x={700} y={640} s={1.15} r={-9}/>
  <Sprig x={652} y={644} s={.7} r={6} f="#2f4f39" o=".8"/>
  <g fill="#e3b64f">{[[120,120],[210,214],[656,118],[640,300],[92,318],[700,222]].map(([x,y],i)=><circle key={i} className="hy-poll" style={{animationDelay:`${i*1.3}s`}} cx={x} cy={y} r={i%2?2:3} opacity=".55"/>)}</g>
  <rect width="760" height="640" fill="url(#hsVin)"/>
  <rect width="760" height="640" filter="url(#hsGrain)" opacity=".05"/>
 </svg>;
}

function Panorama(){
 return <svg className="hy-pan" viewBox="0 0 1440 620" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Высокогорная долина Кавказа: луга, тропа и пасека вдалеке">
  <defs>
   <linearGradient id="pnSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#48644d"/><stop offset=".45" stopColor="#96a97c"/><stop offset="1" stopColor="#f2d692"/></linearGradient>
   <linearGradient id="pnFar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9aa688"/><stop offset="1" stopColor="#7d8d71"/></linearGradient>
   <radialGradient id="pnVin" cx=".5" cy=".45" r=".85"><stop offset=".6" stopColor="#122018" stopOpacity="0"/><stop offset="1" stopColor="#122018" stopOpacity=".38"/></radialGradient>
   <filter id="pnGrain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0"/></filter>
  </defs>
  <rect width="1440" height="420" fill="url(#pnSky)"/>
  <ellipse cx="770" cy="360" rx="480" ry="150" fill="#f6dd9c" opacity=".65"/>
  <path d="M0 302 L110 240 L210 288 L340 190 L420 248 L480 150 L560 226 L640 262 L780 186 L890 258 L1000 218 L1120 190 L1230 262 L1330 232 L1440 282 L1440 380 L0 380 Z" fill="url(#pnFar)"/>
  <path d="M458 178 L480 150 L503 172 L494 165 L486 179 L476 164 L467 180 Z" fill="#f3efe2" opacity=".92"/>
  <path d="M760 197 L780 186 L801 198 L792 193 L784 203 L774 192 Z" fill="#f3efe2" opacity=".85"/>
  <path d="M1102 199 L1120 190 L1139 200 L1130 196 L1122 205 L1112 195 Z" fill="#f3efe2" opacity=".8"/>
  <path d="M0 384 Q200 318 420 352 Q640 384 860 340 Q1100 296 1290 348 L1440 376 L1440 460 L0 460 Z" fill="#5d7854"/>
  <path d="M0 462 Q240 396 520 430 Q800 462 1050 420 Q1260 388 1440 428 L1440 540 L0 540 Z" fill="#3a573f"/>
  <path d="M0 620 L0 520 Q300 478 720 496 Q1100 510 1440 488 L1440 620 Z" fill="#2e4a34"/>
  <path d="M560 620 Q660 574 760 544 Q850 518 908 488 L916 494 Q862 528 772 556 Q680 586 620 620 Z" fill="#e5d1a0" opacity=".8"/>
  <g>
   <ellipse cx="952" cy="486" rx="24" ry="5" fill="#14241a" opacity=".32"/><rect x="938" y="478" width="4" height="8" fill="#3d2f1f"/><rect x="962" y="478" width="4" height="8" fill="#3d2f1f"/><rect x="934" y="452" width="36" height="28" rx="2" fill="#e6d7b2"/><rect x="931" y="446" width="42" height="8" rx="2" fill="#54412c"/><rect x="947" y="470" width="11" height="3.5" rx="1.75" fill="#54412c"/>
   <ellipse cx="1006" cy="474" rx="21" ry="4.5" fill="#14241a" opacity=".3"/><rect x="994" y="467" width="4" height="7" fill="#3d2f1f"/><rect x="1015" y="467" width="4" height="7" fill="#3d2f1f"/><rect x="990" y="444" width="32" height="25" rx="2" fill="#dbcaa2"/><rect x="987" y="438" width="38" height="7" rx="2" fill="#54412c"/><rect x="1001" y="461" width="10" height="3.5" rx="1.75" fill="#54412c"/>
   <ellipse cx="902" cy="464" rx="18" ry="4" fill="#14241a" opacity=".28"/><rect x="892" y="457" width="4" height="7" fill="#3d2f1f"/><rect x="910" y="457" width="4" height="7" fill="#3d2f1f"/><rect x="888" y="436" width="28" height="22" rx="2" fill="#cfbf97"/><rect x="885" y="431" width="34" height="6" rx="2" fill="#54412c"/><rect x="898" y="450" width="9" height="3" rx="1.5" fill="#54412c"/>
  </g>
  <g fill="#e9d9a8" opacity=".7"><circle cx="180" cy="560" r="3"/><circle cx="330" cy="584" r="2.4"/><circle cx="520" cy="566" r="3"/><circle cx="960" cy="588" r="2.4"/><circle cx="1240" cy="570" r="3"/><circle cx="80" cy="596" r="2.4"/></g>
  <g fill="#c9a94e" opacity=".6"><circle cx="260" cy="574" r="2.2"/><circle cx="620" cy="590" r="2.6"/><circle cx="1100" cy="592" r="2.2"/></g>
  <rect width="1440" height="620" fill="url(#pnVin)"/>
  <rect width="1440" height="620" filter="url(#pnGrain)" opacity=".05"/>
 </svg>;
}

function GiftScene(){
 return <svg className="hy-scene" viewBox="0 0 640 500" role="img" aria-label="Открытая подарочная коробка с тремя банками мёда, карточкой происхождения и деревянной ложкой">
  <defs>
   <radialGradient id="gfBg" cx=".5" cy=".3" r=".9"><stop offset="0" stopColor="#f6ecd6"/><stop offset="1" stopColor="#e7d8bb"/></radialGradient>
   <linearGradient id="gfWood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#b08d5f"/><stop offset="1" stopColor="#96744a"/></linearGradient>
   <filter id="gfGrain"><feTurbulence type="fractalNoise" baseFrequency=".8" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0"/></filter>
  </defs>
  <rect width="640" height="500" fill="url(#gfBg)"/>
  <rect y="356" width="640" height="144" fill="url(#gfWood)"/>
  <g stroke="#7d5c38" strokeWidth="2" opacity=".45"><line x1="0" y1="392" x2="640" y2="388"/><line x1="0" y1="432" x2="640" y2="430"/><line x1="0" y1="470" x2="640" y2="468"/></g>
  <rect y="356" width="640" height="16" fill="#2b2016" opacity=".12"/>
  <ellipse cx="320" cy="446" rx="212" ry="26" fill="#2b2016" opacity=".2"/>
  <g transform="rotate(-9 320 180)">
   <rect x="150" y="128" width="340" height="98" rx="10" fill="#2c2117"/>
   <rect x="162" y="140" width="316" height="74" rx="6" fill="none" stroke="#b9974f" strokeOpacity=".5"/>
   <text x="320" y="184" textAnchor="middle" fontFamily="'Playfair Display',serif" fontStyle="italic" fontWeight="600" fontSize="26" fill="#b9974f" opacity=".5">Высота 2200</text>
  </g>
  <path d="M172 268 Q212 240 252 262 Q292 236 332 258 Q372 234 412 256 Q448 236 468 262 L468 320 L172 320 Z" fill="#f6eddb"/>
  <JarArt p="g1" tone={TONES.alpine} no="01" name="Альпийский" x={194} y={132} s={.42}/>
  <JarArt p="g2" tone={TONES.meadow} no="03" name="Луговой" x={274} y={116} s={.42}/>
  <JarArt p="g3" tone={TONES.chestnut} no="04" name="Каштановый" x={354} y={132} s={.42}/>
  <rect x="160" y="250" width="320" height="190" rx="12" fill="#241a12"/>
  <rect x="172" y="262" width="296" height="166" rx="8" fill="none" stroke="#b9974f" strokeOpacity=".55"/>
  <path d="M172 250 Q206 262 240 252 Q274 264 308 253 Q342 264 376 253 Q410 264 444 252 L468 250 L468 262 L172 262 Z" fill="#f0e4cc" opacity=".95"/>
  <text x="320" y="352" textAnchor="middle" fontFamily="'Playfair Display',serif" fontStyle="italic" fontWeight="600" fontSize="24" fill="#e8d9ba">Высота 2200</text>
  <text x="320" y="376" textAnchor="middle" fontFamily="Manrope,sans-serif" fontWeight="700" fontSize="10" letterSpacing="3" fill="#b9974f">МЁД КАВКАЗА</text>
  <rect x="306" y="250" width="28" height="190" fill="#b9974f" opacity=".9"/>
  <path d="M320 244 L300 226 Q320 232 320 244 Z M320 244 L340 226 Q320 232 320 244 Z" fill="#a3823d"/>
  <circle cx="320" cy="246" r="7" fill="#8f7136"/>
  <g transform="rotate(7 504 332)">
   <rect x="452" y="292" width="104" height="80" rx="4" fill="#ead9b6"/>
   <rect x="452" y="292" width="104" height="80" rx="4" fill="none" stroke="#c9b183"/>
   <text x="466" y="316" fontFamily="'Playfair Display',serif" fontStyle="italic" fontWeight="600" fontSize="17" fill="#5f4a2c">№ 02</text>
   <g fill="#b39a6d"><rect x="466" y="328" width="66" height="3.5" rx="1.75"/><rect x="466" y="338" width="52" height="3.5" rx="1.75"/><rect x="466" y="348" width="60" height="3.5" rx="1.75"/></g>
   <text x="466" y="366" fontFamily="Manrope,sans-serif" fontWeight="700" fontSize="7.5" letterSpacing="1.6" fill="#8a765a">ПРОИСХОЖДЕНИЕ</text>
  </g>
  <Dipper x={122} y={432} r={104} s={.95}/>
  <rect width="640" height="500" filter="url(#gfGrain)" opacity=".045"/>
 </svg>;
}

function FinalScene(){
 return <svg className="hy-pan" viewBox="0 0 1440 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <defs>
   <linearGradient id="fsSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#16281d"/><stop offset=".45" stopColor="#2c452f"/><stop offset=".78" stopColor="#7a7040"/><stop offset="1" stopColor="#d9a352"/></linearGradient>
   <radialGradient id="fsGlow"><stop offset="0" stopColor="#f4cf8a" stopOpacity=".9"/><stop offset="1" stopColor="#f4cf8a" stopOpacity="0"/></radialGradient>
   <filter id="fsGrain"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 .5 0"/></filter>
  </defs>
  <rect width="1440" height="700" fill="url(#fsSky)"/>
  <circle cx="720" cy="470" r="200" fill="url(#fsGlow)"/>
  <circle cx="720" cy="470" r="52" fill="#f7dfa6" opacity=".9"/>
  <path d="M0 430 L200 330 L360 404 L560 288 L740 396 L920 316 L1120 408 L1290 340 L1440 400 L1440 520 L0 520 Z" fill="#3c4c38" opacity=".85"/>
  <path d="M0 520 Q260 448 560 480 Q880 512 1160 462 Q1320 436 1440 470 L1440 620 L0 620 Z" fill="#1b2c20"/>
  <path d="M0 700 L0 600 Q400 560 800 578 Q1140 592 1440 570 L1440 700 Z" fill="#122018"/>
  <rect width="1440" height="700" filter="url(#fsGrain)" opacity=".05"/>
 </svg>;
}

function FinalStill(){
 return <svg className="hy-final-still" viewBox="0 0 440 260" aria-hidden="true">
  <ellipse cx="220" cy="244" rx="192" ry="12" fill="#000" opacity=".32"/>
  <g transform="rotate(-8 320 120)"><rect x="240" y="92" width="172" height="52" rx="7" fill="#241a12"/><rect x="248" y="100" width="156" height="36" rx="4" fill="none" stroke="#b9974f" strokeOpacity=".5"/></g>
  <path d="M246 152 Q266 136 286 150 Q306 134 326 148 Q346 134 362 150 L362 176 L246 176 Z" fill="#f0e4cc" opacity=".9"/>
  <rect x="238" y="150" width="138" height="92" rx="8" fill="#2c2117"/>
  <rect x="246" y="158" width="122" height="76" rx="5" fill="none" stroke="#b9974f" strokeOpacity=".5"/>
  <text x="307" y="202" textAnchor="middle" fontFamily="'Playfair Display',serif" fontStyle="italic" fontWeight="600" fontSize="15" fill="#b9974f" opacity=".85">Высота 2200</text>
  <JarArt p="fj" tone={TONES.mountain} no="02" name="Горный" x={40} y={-22} s={.9}/>
 </svg>;
}

function PairIcon({k}){
 const s={stroke:"#2b2016",strokeWidth:2.4,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"};
 if(k==="cheese")return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M14 72 L74 44 Q104 58 104 72 L104 84 Q60 96 14 84 Z" fill="#f2d98b" {...s}/><circle cx="44" cy="72" r="5" fill="#dcbb62"/><circle cx="66" cy="80" r="4" fill="#dcbb62"/><circle cx="86" cy="71" r="3.4" fill="#dcbb62"/><path d="M34 36 Q48 26 62 36 Q70 42 64 50" stroke="#c67c1e" strokeWidth="3.2" fill="none" strokeLinecap="round"/><circle cx="63" cy="58" r="3.2" fill="#c67c1e"/></svg>;
 if(k==="tea")return <svg viewBox="0 0 120 120" aria-hidden="true"><ellipse cx="58" cy="94" rx="34" ry="6" {...s}/><path d="M30 56 L86 56 Q86 84 58 84 Q30 84 30 56 Z" fill="#fff8ea" {...s}/><path d="M86 60 Q100 62 96 72 Q92 80 82 78" {...s}/><ellipse cx="58" cy="60" rx="22" ry="4.5" fill="#c98a3a"/><path d="M48 40 Q44 32 48 24 M62 42 Q58 32 62 22" stroke="#2b2016" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity=".45"/></svg>;
 if(k==="nuts")return <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="44" cy="62" r="22" fill="#d8b174" {...s}/><path d="M44 44 Q36 54 44 62 Q52 70 44 80 M32 56 Q40 60 34 70" stroke="#8a5a2b" strokeWidth="2.4" fill="none" strokeLinecap="round"/><circle cx="82" cy="70" r="17" fill="#e3c185" {...s}/><path d="M82 57 Q76 64 82 70 Q88 76 82 83" stroke="#8a5a2b" strokeWidth="2.2" fill="none" strokeLinecap="round"/><path d="M58 30 Q66 24 74 30" stroke="#c67c1e" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>;
 if(k==="bread")return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M20 74 Q18 46 60 44 Q102 46 100 74 Q100 88 60 88 Q20 88 20 74 Z" fill="#e0b877" {...s}/><path d="M40 56 Q46 62 42 70 M58 54 Q64 60 60 68 M76 56 Q82 62 78 70" stroke="#a97b3d" strokeWidth="2.6" fill="none" strokeLinecap="round"/><path d="M46 32 Q56 26 66 32" stroke="#c67c1e" strokeWidth="3" fill="none" strokeLinecap="round"/></svg>;
 return <svg viewBox="0 0 120 120" aria-hidden="true"><path d="M24 58 L96 58 Q96 90 60 90 Q24 90 24 58 Z" fill="#fffdf6" {...s}/><path d="M38 66 Q50 74 62 66 Q74 58 82 66" stroke="#d9cbaa" strokeWidth="3" fill="none" strokeLinecap="round"/><path d="M60 24 L60 52" stroke="#c67c1e" strokeWidth="4" strokeLinecap="round"/><circle cx="60" cy="58" r="4" fill="#c67c1e"/></svg>;
}

function TrustIcon({k}){
 const s={stroke:"#22402e",strokeWidth:2,fill:"none",strokeLinecap:"round",strokeLinejoin:"round"};
 if(k==="nat")return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M22 5 Q10 6 7 14 Q5 20 6 23 Q14 22 18 16 Q22 10 22 5 Z" {...s}/><path d="M6 23 Q11 15 18 10" {...s}/></svg>;
 if(k==="pure")return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 Q21 12 21 17 Q21 24 14 24 Q7 24 7 17 Q7 12 14 3 Z" {...s}/><path d="M11 17 L13.5 19.5 L18 14" {...s}/></svg>;
 if(k==="batch")return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M14 3 L19 6 V12 L14 15 L9 12 V6 Z" {...s}/><path d="M7 15 L12 18 V24 L7 27 L2 24 V18 Z" transform="translate(1 -2)" {...s}/><path d="M21 15 L26 18 V24 L21 27 L16 24 V18 Z" transform="translate(-1 -2)" {...s}/></svg>;
 return <svg viewBox="0 0 28 28" aria-hidden="true"><path d="M6 24 V13 Q6 6 14 6 Q22 6 22 13 V24 Z" {...s}/><path d="M6 19 H22 M6 14 H22" {...s}/><path d="M12 24 Q12 21 14 21 Q16 21 16 24" {...s}/></svg>;
}

function Hex(){
 return <svg className="hy-hex" width="70" height="14" viewBox="0 0 70 14" aria-hidden="true"><g fill="none" stroke="#b9974f" strokeWidth="1.2"><path d="M12 1 L18 4.5 V10.5 L12 14 L6 10.5 V4.5 Z" transform="translate(0 -.5)"/><path d="M35 1 L41 4.5 V10.5 L35 14 L29 10.5 V4.5 Z" transform="translate(0 -.5)"/><path d="M58 1 L64 4.5 V10.5 L58 14 L52 10.5 V4.5 Z" transform="translate(0 -.5)"/></g></svg>;
}

export default function HoneyShop(){
 const mainRef=useRef(null);
 const[cart,setCart]=useState({});
 const[drawer,setDrawer]=useState(false);
 const[quiz,setQuiz]=useState({});
 const[quizWarn,setQuizWarn]=useState(false);
 const[rec,setRec]=useState(null);
 const[form,setForm]=useState({name:"",phone:""});
 const[copied,setCopied]=useState(false);
 const[scrolled,setScrolled]=useState(false);
 const count=Object.values(cart).reduce((a,b)=>a+b,0);
 const total=Object.entries(cart).reduce((a,[id,q])=>a+catalog[id].price*q,0);
 const add=id=>{setCart(c=>({...c,[id]:(c[id]||0)+1}));setDrawer(true);setCopied(false)};
 const inc=(id,d)=>{setCart(c=>{const q=(c[id]||0)+d,n={...c};if(q<=0)delete n[id];else n[id]=q;return n});setCopied(false)};
 useEffect(()=>{const h=()=>setScrolled(window.scrollY>480);h();window.addEventListener("scroll",h,{passive:true});return()=>window.removeEventListener("scroll",h)},[]);
 useEffect(()=>{const h=e=>{if(e.key==="Escape")setDrawer(false)};window.addEventListener("keydown",h);return()=>window.removeEventListener("keydown",h)},[]);
 useEffect(()=>{
  if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const node=mainRef.current;if(!node)return;
  node.classList.add("hy-anim");
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("hy-in");io.unobserve(e.target)}}),{threshold:.14});
  node.querySelectorAll("[data-hy]").forEach(el=>io.observe(el));
  return()=>io.disconnect();
 },[]);
 const recommend=()=>{
  if(!quiz.taste||!quiz.aim||!quiz.prio){setQuizWarn(true);setRec(null);return}
  let id;
  if(quiz.prio==="Редкость"||quiz.taste==="Необычный")id="chestnut";
  else if(quiz.taste==="Насыщенный")id="mountain";
  else id=quiz.prio==="Аромат"?"meadow":"alpine";
  setRec({id,gift:quiz.aim==="В подарок",reason:`У этого сорта ${whyText[id]}, и ${aimText[quiz.aim]}.`});
 };
 const ready=count>0&&form.name.trim().length>1&&form.phone.trim().length>4;
 const orderBody=()=>["Заказ со страницы «Высота 2200» — мёд Кавказа.","",...Object.entries(cart).map(([id,q])=>`— ${catalog[id].name} (${catalog[id].weight}) × ${q} = ${fmt(catalog[id].price*q)} ₽`),"",`Итого: ${fmt(total)} ₽`,"",`Имя: ${form.name}`,`Телефон или Telegram: ${form.phone}`].join("\n");
 const mailtoHref=`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Заказ мёда — Высота 2200")}&body=${encodeURIComponent(orderBody())}`;
 const copy=async()=>{try{await navigator.clipboard.writeText(`Кому: ${CONTACT_EMAIL}\n\n${orderBody()}`);setCopied(true)}catch{setCopied(false)}};
 return <main id="main-content" className="hy" ref={mainRef}>
  <header className={"hy-top"+(scrolled?" hy-top-sc":"")}>
   <a className="hy-brand" href="#top"><span aria-hidden="true">В</span><b>Высота 2200</b><i>мёд кавказского терруара</i></a>
   <nav className="hy-links" aria-label="Разделы страницы">
    <a href="#sorta">Сорта</a><a href="#podbor">Подбор</a><a href="#pairing">Сочетания</a><a href="#paseka">Пасека</a><a href="#podarki">Подарки</a><a href="#faq">FAQ</a>
   </nav>
   <div className="hy-top-act">
    <button type="button" className="hy-cart" onClick={()=>setDrawer(true)}>Корзина{count>0&&<b>{count}</b>}</button>
    <a className="hy-btn hy-btn-dark hy-btn-s" href="#sorta">Выбрать мёд</a>
   </div>
  </header>

  <section className="hy-hero" id="top">
   <div className="hy-hero-txt" data-hy>
    <p className="hy-kick">Кавказ · высокогорные пасеки · небольшие партии</p>
    <h1>Вкус<br/>настоящей<br/>природы</h1>
    <p className="hy-sub">Редкие сорта натурального мёда<br/>с характером кавказского терруара.</p>
    <div className="hy-cta">
     <a className="hy-btn hy-btn-amber" href="#sorta">Выбрать мёд</a>
     <a className="hy-btn hy-btn-ghost" href="#podarki">Подобрать в подарок</a>
    </div>
   </div>
   <div className="hy-hero-art" data-hy><HeroScene/></div>
  </section>
  <ul className="hy-trust" data-hy>{trust.map(t=><li key={t.k}><TrustIcon k={t.k}/>{t.t}</li>)}</ul>

  <section className="hy-sec" id="sorta">
   <header className="hy-shead" data-hy><p className="hy-kick">Коллекция</p><h2>Наши сорта</h2><Hex/><p className="hy-lead">Каждый сорт — свой вкус, аромат и место происхождения.</p></header>
   <div className="hy-grid">
    {sorts.map((s,i)=><article className="hy-card" data-hy style={{transitionDelay:`${i*90}ms`}} key={s.id}>
     <div className="hy-card-art"><svg className="hy-jar" viewBox="0 0 220 300" role="img" aria-label={`Банка мёда «${s.name}»`}><JarArt p={"c"+s.id} tone={TONES[s.id]} no={s.no} name={s.name}/></svg></div>
     <span className="hy-no">№ {s.no}</span>
     <h3>{s.name}</h3>
     <p className="hy-notes">{s.notes}</p>
     <p className="hy-story">{s.story}</p>
     <div className="hy-buy"><span className="hy-w">{s.weight}</span><span className="hy-price">{fmt(s.price)} ₽</span></div>
     <button type="button" className="hy-btn hy-btn-dark hy-wide" onClick={()=>add(s.id)}>Выбрать</button>
    </article>)}
   </div>
  </section>

  <section className="hy-sec hy-sand" id="podbor">
   <header className="hy-shead" data-hy><p className="hy-kick">Подбор</p><h2>Какой мёд подойдёт именно вам?</h2><Hex/><p className="hy-lead">Три вопроса — и мы назовём ваш сорт.</p></header>
   <div className="hy-quiz" data-hy>
    {questions.map(q=><fieldset key={q.k}><legend>{q.t}</legend><div className="hy-opts">{q.o.map(o=><button type="button" key={o} className={quiz[q.k]===o?"on":""} aria-pressed={quiz[q.k]===o} onClick={()=>{setQuiz(v=>({...v,[q.k]:o}));setQuizWarn(false);setRec(null)}}>{o}</button>)}</div></fieldset>)}
    <div className="hy-quiz-act">
     <button type="button" className="hy-btn hy-btn-amber" onClick={recommend}>Подобрать мой мёд</button>
     {quizWarn&&<span className="hy-warn" role="status">Ответьте на все три вопроса</span>}
    </div>
    {rec&&<aside className="hy-rec" role="status">
     <svg className="hy-jar" viewBox="0 0 220 300" aria-hidden="true"><JarArt p={"r"+rec.id} tone={TONES[rec.id]} no={catalog[rec.id].no} name={catalog[rec.id].name}/></svg>
     <div>
      <p className="hy-kick">Ваш сорт</p>
      <h3>{catalog[rec.id].name}</h3>
      <p className="hy-story">{rec.reason}</p>
      <div className="hy-buy"><span className="hy-w">{catalog[rec.id].weight}</span><span className="hy-price">{fmt(catalog[rec.id].price)} ₽</span></div>
      <div className="hy-rec-act">
       <button type="button" className="hy-btn hy-btn-dark" onClick={()=>add(rec.id)}>Выбрать</button>
       {rec.gift&&<a className="hy-btn hy-btn-ghost" href="#podarki">Смотреть подарочные наборы</a>}
      </div>
     </div>
    </aside>}
   </div>
  </section>

  <section className="hy-sec" id="pairing">
   <header className="hy-shead" data-hy><p className="hy-kick">Honey pairing</p><h2>Мёд как высокая гастрономия</h2><Hex/><p className="hy-lead">Пять сочетаний, с которых стоит начать.</p></header>
   <div className="hy-pair" data-hy>
    {pairs.map(p=><figure key={p.k}><div className="hy-arch"><PairIcon k={p.k}/></div><figcaption><b>{p.t}</b><span>{p.d}</span></figcaption></figure>)}
   </div>
  </section>

  <section className="hy-origin" id="paseka">
   <Panorama/>
   <div className="hy-origin-in">
    <div className="hy-origin-txt" data-hy>
     <p className="hy-kick hy-kick-gold">Происхождение</p>
     <h2>Там, где заканчивается дорога,<br/>начинается настоящий мёд.</h2>
     <p>Наши пасеки находятся вдали от больших городов — среди гор, лугов и дикорастущих медоносов Кавказа.</p>
    </div>
    <dl className="hy-stats" data-hy>
     <div><dt>1800–2500 м</dt><dd>высота пасек</dd></div>
     <div><dt>июнь–август</dt><dd>период сбора</dd></div>
     <div><dt>небольшие партии</dt><dd>ручная фасовка</dd></div>
    </dl>
   </div>
  </section>

  <section className="hy-sec hy-sand" id="podarki">
   <header className="hy-shead" data-hy><p className="hy-kick">Подарки</p><h2>Подарок, который хочется<br/>открыть сразу</h2><Hex/></header>
   <div className="hy-gift">
    <div className="hy-gift-art" data-hy><GiftScene/></div>
    <div className="hy-gift-info" data-hy>
     <h3>Подарочный набор</h3>
     <ul>{["3 сорта мёда","премиальная коробка","карточка происхождения","подарочная упаковка"].map(t=><li key={t}>{t}</li>)}</ul>
     <p className="hy-price hy-price-xl">4 490 ₽</p>
     <button type="button" className="hy-btn hy-btn-amber hy-btn-xl" onClick={()=>add("gift")}>Подарить</button>
     <p className="hy-mini">Для близких · друзей · коллег · деловых подарков</p>
    </div>
   </div>
   <aside className="hy-tasting" data-hy>
    <div><h3>Дегустационный набор</h3><p>Три банки по 150 г — альпийский, луговой и каштановый, чтобы найти свой.</p></div>
    <div className="hy-tasting-buy"><span className="hy-w">3 × 150 г</span><span className="hy-price">2 490 ₽</span><button type="button" className="hy-btn hy-btn-dark" onClick={()=>add("tasting")}>Попробовать всё</button></div>
   </aside>
  </section>

  <section className="hy-sec" id="why">
   <header className="hy-shead" data-hy><p className="hy-kick">Честная конкретика</p><h2>Почему это не просто мёд</h2><Hex/></header>
   <div className="hy-why" data-hy>
    {why.map(([n,t,d])=><article key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></article>)}
   </div>
  </section>

  <section className="hy-sec hy-sand" id="reviews">
   <header className="hy-shead" data-hy><p className="hy-kick">Отзывы</p><h2>Что говорят наши клиенты</h2><Hex/></header>
   <div className="hy-reviews" data-hy>
    {reviews.map(r=><blockquote key={r.a}><p>«{r.q}»</p><footer>{r.a}</footer></blockquote>)}
   </div>
  </section>

  <section className="hy-sec" id="faq">
   <header className="hy-shead" data-hy><p className="hy-kick">FAQ</p><h2>Вопросы и ответы</h2><Hex/></header>
   <div className="hy-faq" data-hy>
    {faq.map(([q,a])=><details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}
   </div>
  </section>

  <section className="hy-final">
   <FinalScene/>
   <div className="hy-final-in" data-hy>
    <FinalStill/>
    <h2>Оставьте себе<br/>кусочек Кавказа.</h2>
    <p>Или подарите его тому,<br/>кому хочется подарить что-то настоящее.</p>
    <div className="hy-cta">
     <a className="hy-btn hy-btn-amber" href="#sorta">Выбрать мёд</a>
     <a className="hy-btn hy-btn-light" href="#podarki">Выбрать подарок</a>
    </div>
   </div>
  </section>

  <footer className="hy-foot">
   <div><b>Высота 2200</b><span>натуральный мёд кавказского терруара</span></div>
   <div><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><span>Кавказ · сезонный сбор · небольшие партии</span></div>
   <div><span>Концепт-витрина мастерской</span><a href="../">«Маркетинг Олимп»</a></div>
  </footer>

  <div className={"hy-sticky"+(scrolled?" on":"")}>
   {count>0?<button type="button" className="hy-btn hy-btn-amber hy-wide" onClick={()=>setDrawer(true)}>Оформить заказ · {fmt(total)} ₽</button>:<a className="hy-btn hy-btn-amber hy-wide" href="#sorta">Выбрать мёд</a>}
  </div>

  <div className={"hy-veil"+(drawer?" on":"")} onClick={()=>setDrawer(false)} aria-hidden="true"/>
  <aside className={"hy-drawer"+(drawer?" on":"")} role="dialog" aria-label="Ваш заказ">
   <header><h3>Ваш заказ</h3><button type="button" onClick={()=>setDrawer(false)} aria-label="Закрыть корзину">✕</button></header>
   {count===0?<p className="hy-empty">Пока пусто. Добавьте сорт из коллекции — банка окажется здесь.</p>:<>
    <ul className="hy-items">{Object.entries(cart).map(([id,q])=><li key={id}>
     <div><b>{catalog[id].name}</b><span>{catalog[id].weight} · {fmt(catalog[id].price)} ₽</span></div>
     <div className="hy-qty"><button type="button" onClick={()=>inc(id,-1)} aria-label={`Убрать одну позицию «${catalog[id].name}»`}>−</button><span>{q}</span><button type="button" onClick={()=>inc(id,1)} aria-label={`Добавить ещё одну позицию «${catalog[id].name}»`}>+</button></div>
    </li>)}</ul>
    <p className="hy-total"><span>Итого</span><b>{fmt(total)} ₽</b></p>
    <div className="hy-fields">
     <label>Имя<input value={form.name} onChange={e=>{setForm({...form,name:e.target.value});setCopied(false)}} placeholder="Как к вам обращаться"/></label>
     <label>Телефон или Telegram<input value={form.phone} onChange={e=>{setForm({...form,phone:e.target.value});setCopied(false)}} placeholder="+7 ··· ··· или @···"/></label>
    </div>
    <a className={"hy-btn hy-btn-amber hy-btn-xl hy-wide"+(ready?"":" off")} aria-disabled={!ready} href={ready?mailtoHref:undefined}>Отправить заказ</a>
    <button type="button" className="hy-copy" disabled={!ready} onClick={copy}>{copied?"✓ Скопировано":"Скопировать текст заказа"}</button>
    <p className="hy-mini">Заказ придёт нам письмом: подтвердим наличие партии, доставку и способ оплаты в ответ. Без предоплаты на сайте.</p>
   </>}
  </aside>
 </main>;
}
