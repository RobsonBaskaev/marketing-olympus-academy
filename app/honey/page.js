import HoneyShop from "./honey-shop";
import {routeMetadata,canonicalUrl} from "../lib/seo.mjs";

export const metadata=routeMetadata("honey","Высота 2200 — натуральный мёд Кавказа","Редкие сорта натурального кавказского мёда: альпийский, горный, луговой, каштановый. Высокогорные пасеки 1800–2500 м, небольшие партии, подарочные наборы.");

const offer=(name,price,description)=>({"@type":"Product",name,description,brand:{"@type":"Brand",name:"Высота 2200"},offers:{"@type":"Offer",price,priceCurrency:"RUB",availability:"https://schema.org/InStock",url:canonicalUrl("honey")}});
const honeySchema={"@context":"https://schema.org","@graph":[
 {"@type":"ItemList",name:"Сорта мёда «Высота 2200»",itemListElement:[
  offer("Альпийский мёд, 500 г",1590,"Нежный цветочный мёд с высокогорных лугов Кавказа."),
  offer("Горный мёд, 500 г",1790,"Насыщенный травянистый мёд диких медоносов каменистых склонов."),
  offer("Луговой мёд, 500 г",1490,"Мягкий солнечный мёд предгорных лугов."),
  offer("Каштановый мёд, 500 г",1990,"Терпкий благородный мёд каштановых лесов с долгим послевкусием."),
  offer("Подарочный набор, 3 × 200 г",4490,"Три сорта кавказского мёда в премиальной подарочной коробке с карточкой происхождения."),
  offer("Дегустационный набор, 3 × 150 г",2490,"Три банки по 150 г, чтобы найти свой сорт.")]},
 {"@type":"FAQPage",mainEntity:[
  {"@type":"Question",name:"Как понять, что мёд натуральный?",acceptedAnswer:{"@type":"Answer",text:"Натуральный мёд пахнет травами и цветами, а не сахарным сиропом, со временем кристаллизуется и различается от партии к партии. На каждой банке мы указываем сорт, район сбора и сезон."}},
  {"@type":"Question",name:"Почему мёд засахаривается?",acceptedAnswer:{"@type":"Answer",text:"Кристаллизация — естественное свойство натурального мёда. Чтобы вернуть жидкую текстуру, прогрейте банку на водяной бане не выше 40 °C."}},
  {"@type":"Question",name:"Как хранить мёд?",acceptedAnswer:{"@type":"Answer",text:"В тёмном месте при температуре до 25 °C с плотно закрытой крышкой. Холодильник не нужен."}},
  {"@type":"Question",name:"Какие сроки и доставка?",acceptedAnswer:{"@type":"Answer",text:"Отправляем в течение 1–2 дней после подтверждения заказа, доставка по России занимает 2–7 дней. Каждая банка едет в жёсткой защитной упаковке."}},
  {"@type":"Question",name:"Можно ли оформить заказ как подарок?",acceptedAnswer:{"@type":"Answer",text:"Да: подарочная коробка, карточка происхождения и открытка с вашим текстом — скажите об этом при подтверждении заказа."}}]}]};

export default function Page(){
 return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(honeySchema)}}/><HoneyShop/></>;
}
