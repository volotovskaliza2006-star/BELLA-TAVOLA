const menuItems = [
{id:1,cat:"antipasti",name:"Bruschetta classica",en:"Classic bruschetta",desc:"Підсмажений хліб, томати, базилік, часник та оливкова олія.",descEn:"Toasted bread, tomatoes, basil, garlic and olive oil.",price:185,img:"photo-1572695157366-5e585ab2b69f",tag:"Класика",tagEn:"Classic"},
{id:2,cat:"antipasti",name:"Burrata e pomodori",en:"Burrata & tomatoes",desc:"Ніжна бурата, стиглі томати, рукола та бальзамік.",descEn:"Creamy burrata, ripe tomatoes, arugula and balsamic.",price:325,img:"photo-1608039829572-78524f79c4c7",tag:"Популярне",tagEn:"Popular"},
{id:3,cat:"antipasti",name:"Carpaccio di manzo",en:"Beef carpaccio",desc:"Тонкі скибочки яловичини, пармезан, каперси та рукола.",descEn:"Thinly sliced beef, parmesan, capers and arugula.",price:295,img:"photo-1547592180-85f173990554"},
{id:4,cat:"antipasti",name:"Arancini",en:"Arancini",desc:"Хрусткі рисові кульки з моцарелою та томатним соусом.",descEn:"Crispy rice balls with mozzarella and tomato sauce.",price:195,img:"photo-1604908176997-125f25cc6f3d"},
{id:5,cat:"antipasti",name:"Tagliere italiano",en:"Italian sharing board",desc:"Добірка сирів, прошуто, оливок, меду та грісіні.",descEn:"Selection of cheeses, prosciutto, olives, honey and grissini.",price:390,img:"photo-1547592180-85f173990554"},
{id:6,cat:"pizza",name:"Margherita",en:"Margherita",desc:"Томатний соус, моцарела fior di latte, базилік.",descEn:"Tomato sauce, fior di latte mozzarella and basil.",price:285,img:"photo-1579751626657-72bc17010498",tag:"Класика",tagEn:"Classic"},
{id:7,cat:"pizza",name:"Diavola",en:"Diavola",desc:"Пікантна салямі, моцарела, томатний соус, чилі.",descEn:"Spicy salami, mozzarella, tomato sauce and chilli.",price:345,img:"photo-1513104890138-7c749659a591",tag:"Гостра",tagEn:"Spicy"},
{id:8,cat:"pizza",name:"Prosciutto e funghi",en:"Prosciutto & mushrooms",desc:"Прошуто котто, печериці, моцарела та орегано.",descEn:"Cooked prosciutto, mushrooms, mozzarella and oregano.",price:365,img:"photo-1571407970349-bc81e7e96d47"},
{id:9,cat:"pizza",name:"Quattro formaggi",en:"Four cheeses",desc:"Горгонзола, горіхова моцарела, пармезан, таледжо.",descEn:"Gorgonzola, mozzarella, parmesan and taleggio.",price:375,img:"photo-1579751626657-72bc17010498"},
{id:10,cat:"pizza",name:"Pizza tartufo",en:"Truffle pizza",desc:"Крем із трюфелем, гриби, моцарела та пармезан.",descEn:"Truffle cream, mushrooms, mozzarella and parmesan.",price:420,img:"photo-1571407970349-bc81e7e96d47",tag:"Особлива",tagEn:"Signature"},
{id:11,cat:"pasta",name:"Spaghetti carbonara",en:"Spaghetti carbonara",desc:"Спагеті, гуанчале, жовток, пекоріно романо, перець.",descEn:"Spaghetti, guanciale, egg yolk, pecorino romano and pepper.",price:315,img:"photo-1612874742237-6526221588e3",tag:"Хіт",tagEn:"Bestseller"},
{id:12,cat:"pasta",name:"Tagliatelle al ragù",en:"Tagliatelle al ragù",desc:"Домашня тальятеле з повільно томленим м'ясним рагу.",descEn:"Homemade tagliatelle with slow-cooked meat ragù.",price:335,img:"photo-1551183053-bf91a1d81141"},
{id:13,cat:"pasta",name:"Penne all'arrabbiata",en:"Penne arrabbiata",desc:"Пенне, томати, часник, чилі та свіжа петрушка.",descEn:"Penne, tomatoes, garlic, chilli and fresh parsley.",price:265,img:"photo-1473093295043-cdd812d0e601"},
{id:14,cat:"pasta",name:"Ravioli ricotta e spinaci",en:"Ricotta & spinach ravioli",desc:"Равіолі ручної роботи з рикотою, шпинатом і шавлією.",descEn:"Handmade ravioli with ricotta, spinach and sage.",price:325,img:"photo-1551183053-bf91a1d81141"},
{id:15,cat:"pasta",name:"Linguine ai frutti di mare",en:"Seafood linguine",desc:"Лінгвіні з морепродуктами, часником, винним соусом.",descEn:"Linguine with seafood, garlic and a delicate wine sauce.",price:425,img:"photo-1559847844-5315695dadae",tag:"Морський смак",tagEn:"Seafood"},
{id:16,cat:"salads",name:"Insalata caprese",en:"Caprese salad",desc:"Моцарела, томати, базилік, оливкова олія.",descEn:"Mozzarella, tomatoes, basil and olive oil.",price:245,img:"photo-1512621776951-a57141f2eefd"},
{id:17,cat:"salads",name:"Insalata verde",en:"Green salad",desc:"Мікс салату, авокадо, огірок, зелена заправка.",descEn:"Mixed greens, avocado, cucumber and green dressing.",price:235,img:"photo-1512621776951-a57141f2eefd"},
{id:18,cat:"salads",name:"Panzanella",en:"Panzanella",desc:"Томати, огірок, червона цибуля, хлібні грінки.",descEn:"Tomatoes, cucumber, red onion and toasted bread.",price:225,img:"photo-1540420773420-3366772f4999"},
{id:19,cat:"salads",name:"Insalata con pollo",en:"Chicken salad",desc:"Куряче філе, рукола, томати чері та пармезан.",descEn:"Chicken breast, arugula, cherry tomatoes and parmesan.",price:275,img:"photo-1512621776951-a57141f2eefd"},
{id:20,cat:"mains",name:"Pollo alla parmigiana",en:"Chicken parmigiana",desc:"Куряче філе, томатний соус, моцарела та пармезан.",descEn:"Chicken breast, tomato sauce, mozzarella and parmesan.",price:355,img:"photo-1569058242253-92a9c755a0ec"},
{id:21,cat:"mains",name:"Risotto ai funghi",en:"Mushroom risotto",desc:"Кремове різото з білими грибами та пармезаном.",descEn:"Creamy risotto with porcini mushrooms and parmesan.",price:325,img:"photo-1476124369491-e7cada6c6f4a"},
{id:22,cat:"mains",name:"Lasagna della casa",en:"House lasagna",desc:"Шари пасти, яловиче рагу, бешамель та пармезан.",descEn:"Layers of pasta, beef ragù, béchamel and parmesan.",price:345,img:"photo-1574894709920-11b28e7367e3",tag:"Домашня",tagEn:"Homemade"},
{id:23,cat:"desserts",name:"Tiramisù",en:"Tiramisù",desc:"Кава, савоярді, крем із маскарпоне та какао.",descEn:"Coffee, savoiardi, mascarpone cream and cocoa.",price:185,img:"photo-1571877227200-a0d98ea607e9",tag:"Хіт",tagEn:"Bestseller"},
{id:24,cat:"desserts",name:"Panna cotta",en:"Panna cotta",desc:"Вершкова панна-котта з ягідним кулі.",descEn:"Silky panna cotta with berry coulis.",price:165,img:"photo-1488477181946-6428a0291777"},
{id:25,cat:"desserts",name:"Cannoli siciliani",en:"Sicilian cannoli",desc:"Хрусткі трубочки з кремом із рикоти та фісташкою.",descEn:"Crisp pastry tubes with ricotta cream and pistachio.",price:195,img:"photo-1519915028121-7d3463d20b13"},
{id:26,cat:"desserts",name:"Torta al cioccolato",en:"Chocolate cake",desc:"Насичений шоколадний торт із ніжним кремом.",descEn:"Rich chocolate cake with a delicate cream.",price:175,img:"photo-1578985545062-69928b1d9587"},
{id:27,cat:"drinks",name:"Espresso",en:"Espresso",desc:"Насичена італійська кава, 30 мл.",descEn:"Rich Italian coffee, 30 ml.",price:65,img:"photo-1510707577719-ae7c14805e3a"},
{id:28,cat:"drinks",name:"Cappuccino",en:"Cappuccino",desc:"Еспресо з ніжною молочною піною, 180 мл.",descEn:"Espresso with silky milk foam, 180 ml.",price:85,img:"photo-1534778101976-62847782c213"},
{id:29,cat:"drinks",name:"Limonata fatta in casa",en:"Homemade lemonade",desc:"Домашній лимонад із лимоном, м'ятою та льодом, 400 мл.",descEn:"Homemade lemonade with lemon, mint and ice, 400 ml.",price:105,img:"photo-1513558161293-cdaf765edfd4"},
{id:30,cat:"drinks",name:"Acqua frizzante",en:"Sparkling water",desc:"Мінеральна газована вода, 500 мл.",descEn:"Sparkling mineral water, 500 ml.",price:75,img:"photo-1523362628745-0c100150b504"}
];
const categories=[
{id:"all",uk:"Усе меню",en:"All menu"},{id:"antipasti",uk:"Закуски",en:"Antipasti"},{id:"pizza",uk:"Піца",en:"Pizza"},{id:"pasta",uk:"Паста",en:"Pasta"},{id:"salads",uk:"Салати",en:"Salads"},{id:"mains",uk:"Основні",en:"Mains"},{id:"desserts",uk:"Десерти",en:"Desserts"},{id:"drinks",uk:"Напої",en:"Drinks"}
];
const translations={
en:{
announcement:"A taste of Italy — now in the heart of Kyiv",navMenu:"Menu",navStory:"Our story",navReviews:"Reviews",navContacts:"Contacts",cart:"Cart",heroEyebrow:"AUTHENTIC ITALIAN CUISINE",heroTitle:"Where<br><em>Italy tastes like home.</em>",heroText:"Homemade pasta, oven-baked pizza and long dinners in the warm atmosphere of a true trattoria.",heroButton:"Explore the menu",heroMore:"Our story",heroNote:"Made with love, served from the heart",introKicker:"BENVENUTI A BELLA TAVOLA",introTitle:"More than dinner.<br><em>A little journey to Italy.</em>",introText:"We believe the best moments happen around a shared table. We choose simple seasonal ingredients, cherish traditional recipes and add a generous pinch of Italian spirit.",menuEyebrow:"DAL NOSTRO MENU",menuTitle:"Flavours that bring us <em>together</em>",menuSubtitle:"Italian classics — from a light antipasto to a sweet finale.",searchPlaceholder:"Find a dish...",menuFootnote:"* Photos are illustrative. Prices are shown in Ukrainian hryvnias (₴).",storyEyebrow:"LA NOSTRA STORIA",storyTitle:"Italian soul.<br><em>A Kyiv address.</em>",storyText1:"BELLA TAVOLA is our idea of a little family trattoria, where nobody rushes and every dish has a story. The air smells of fresh basil, just-baked dough and good coffee.",storyText2:"Inspired by the cuisine of Italy's regions, we cook as if we had invited you into our own home.",storyLink:"Come visit us",value1Title:"Fresh ingredients",value1Text:"Seasonal and simple",value2Title:"Made with love",value2Text:"Freshly prepared for you",value3Title:"Warm hospitality",value3Text:"Like one big family",value4Title:"Taste of Italy",value4Text:"Tradition in every detail",reviewsEyebrow:"PAROLE DEI NOSTRI OSPITI",reviewsTitle:"Kind words from <em>our guests</em>",reviewsSub:"The best compliment is when you want to come back.",review1:"“Such a cosy place! The pasta is incredible and the tiramisù tastes like a little café in Rome.”",review2:"“Atmosphere, attentive service and pizza with a thin crispy crust. We'll definitely be back!”",review3:"“A lovely place for dinner with friends. Loved the classics and the interesting seasonal dishes.”",reviewVisit:"Restaurant guest",demoReviews:"Reviews on this website are for demonstration purposes.",bannerTitle:"Your seat at the<br><em>Italian table</em> is waiting.",bannerButton:"Choose something delicious",contactEyebrow:"CI TROVI QUI",contactTitle:"Let's meet <em>at the table.</em>",contactText:"Join us for lunch, stay for dinner or order your favourites to enjoy at home.",addressLabel:"ADDRESS",addressValue:"24 Verkhnii Val St, Kyiv",phoneLabel:"PHONE",hoursLabel:"OPENING HOURS",hoursValue:"Daily · 11:00–22:00",demoContacts:"Contact details and address are fictional and provided for demonstration.",footerText:"Come a little closer. The best stories begin around the table.",cartTitle:"Your cart",emptyCart:"Your cart is empty for now.",continueShopping:"Explore the menu ↗",total:"Total",checkout:"Proceed to checkout",demoCheckout:"Demo checkout — no order will actually be sent.",checkoutTitle:"Place your order",checkoutIntro:"Leave your details — this is a demo checkout and no order will be sent.",nameLabel:"Your name",telLabel:"Phone number",deliveryLabel:"Fulfilment method",delivery:"Delivery",pickup:"Pickup",addressInputLabel:"Delivery address",commentLabel:"Order comment (optional)",orderTotal:"Order total",confirmOrder:"Confirm order",successTitle:"Grazie mille!",successText:"Thank you! Your demo order has been placed on this page.",close:"Done",added:"Added to your cart",emptySearch:"No dishes found. Try another search.",remove:"Remove",item:"item",items:"items",items2:"items"
}};
let language="uk",activeCategory="all",cart={};
const $=s=>document.querySelector(s);
const money=n=>`${n.toLocaleString("uk-UA")} ₴`;
function dishImage(id){return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=850&q=82`}
function renderCategories(){
 $("#categoryList").innerHTML=categories.map(c=>`<button class="category-button ${activeCategory===c.id?"active":""}" data-category="${c.id}">${language==="uk"?c.uk:c.en}</button>`).join("");
 document.querySelectorAll(".category-button").forEach(b=>b.addEventListener("click",()=>{activeCategory=b.dataset.category;renderCategories();renderMenu()}));
}
function renderMenu(){
 const query=$("#menuSearch").value.trim().toLocaleLowerCase();
 const items=menuItems.filter(d=>(activeCategory==="all"||d.cat===activeCategory)&&(!query||(language==="uk"?`${d.name} ${d.desc}`:`${d.en} ${d.descEn}`).toLocaleLowerCase().includes(query)));
 $("#menuGrid").innerHTML=items.length?items.map((d,i)=>`<article class="menu-card" style="animation-delay:${Math.min(i,8)*.045}s"><div class="dish-image"><img src="${dishImage(d.img)}" alt="${language==="uk"?d.name:d.en}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=850&q=80'">${d.tag?`<span class="dish-tag">${language==="uk"?(d.tag):d.tagEn||d.tag}</span>`:""}</div><div class="dish-info"><div class="dish-top"><h3 class="dish-name">${language==="uk"?d.name:d.en}</h3><span class="dish-price">${money(d.price)}</span></div><p class="dish-description">${language==="uk"?d.desc:d.descEn}</p><button class="add-button" data-add="${d.id}">+ ${language==="uk"?"ДОДАТИ ДО КОШИКА":"ADD TO CART"}</button></div></article>`).join(""):`<p class="no-results">${t("emptySearch")}</p>`;
 document.querySelectorAll("[data-add]").forEach(b=>b.addEventListener("click",()=>addToCart(Number(b.dataset.add))));
}
function t(key){return (translations[language]||{})[key]||({"added":"Додано до кошика","emptySearch":"Страв не знайдено. Спробуйте інший запит."}[key]||key)}
function addToCart(id){cart[id]=(cart[id]||0)+1;updateCart();showToast(t("added"))}
function updateCart(){
 const count=Object.values(cart).reduce((a,b)=>a+b,0),total=menuItems.reduce((s,d)=>s+d.price*(cart[d.id]||0),0);
 $("#cartCount").textContent=count;$("#cartTotal").textContent=money(total);$("#modalTotal").textContent=money(total);
 $("#cartEmpty").style.display=count?"none":"block";$("#cartSummary").style.display=count?"block":"none";
 $("#cartItems").innerHTML=menuItems.filter(d=>cart[d.id]).map(d=>`<div class="cart-row"><div><strong>${language==="uk"?d.name:d.en}</strong><small>${money(d.price)} × ${cart[d.id]}</small><div class="quantity-control"><button data-qty="${d.id}" data-delta="-1" aria-label="Зменшити">−</button><span>${cart[d.id]}</span><button data-qty="${d.id}" data-delta="1" aria-label="Збільшити">+</button><button class="remove-item" data-remove="${d.id}">${language==="uk"?"Видалити":"Remove"}</button></div></div><span class="cart-row-price">${money(d.price*cart[d.id])}</span></div>`).join("");
 document.querySelectorAll("[data-qty]").forEach(b=>b.addEventListener("click",()=>{const id=Number(b.dataset.qty);cart[id]+=Number(b.dataset.delta);if(cart[id]<=0)delete cart[id];updateCart()}));
 document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{delete cart[Number(b.dataset.remove)];updateCart()}));
}
function openCart(){ $("#cartDrawer").classList.add("open");$("#cartOverlay").classList.add("open");$("#cartDrawer").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeCart(){ $("#cartDrawer").classList.remove("open");$("#cartOverlay").classList.remove("open");$("#cartDrawer").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function showToast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>el.classList.remove("show"),1800)}
// Зберігаємо початковий вміст один раз і поза DOM-атрибутами:
// це не дає перекладу перезаписати український оригінал під час повторних перемикань.
const originalI18n = new Map(
  [...document.querySelectorAll("[data-i18n]")].map(el => [el, el.innerHTML])
);
const originalPlaceholders = new Map(
  [...document.querySelectorAll("[data-i18n-placeholder]")].map(el => [el, el.placeholder])
);
function setLanguage(next){
  if(next !== "uk" && next !== "en") return;
  language = next;
  document.documentElement.lang = next;

  originalI18n.forEach((original, el) => {
    const key = el.dataset.i18n;
    const translated = translations[next]?.[key];
    el.innerHTML = next === "uk" ? original : (translated ?? original);
  });

  originalPlaceholders.forEach((original, el) => {
    const key = el.dataset.i18nPlaceholder;
    const translated = translations[next]?.[key];
    el.placeholder = next === "uk" ? original : (translated ?? original);
  });

  const switchButton = $("#languageSwitch");
  switchButton.textContent = next === "uk" ? "EN" : "UA";
  switchButton.setAttribute("aria-label", next === "uk" ? "Switch language to English" : "Перемкнути мову на українську");
  renderCategories();
  renderMenu();
  updateCart();
}
$("#languageSwitch").addEventListener("click",()=>setLanguage(language==="uk"?"en":"uk"));
$("#menuSearch").addEventListener("input",renderMenu);
$("#openCart").addEventListener("click",openCart);$("#closeCart").addEventListener("click",closeCart);$("#cartOverlay").addEventListener("click",closeCart);
$("#continueShopping").addEventListener("click",()=>{closeCart();$("#menu").scrollIntoView({behavior:"smooth"})});
$("#checkoutButton").addEventListener("click",()=>{$("#checkoutModal").classList.add("open");closeCart()});
$("#closeCheckout").addEventListener("click",()=>$("#checkoutModal").classList.remove("open"));
$("#checkoutModal").addEventListener("click",e=>{if(e.target.id==="checkoutModal")$("#checkoutModal").classList.remove("open")});
document.querySelectorAll('input[name="delivery"]').forEach(r=>r.addEventListener("change",()=>{$("#addressField").style.display=document.querySelector('input[name="delivery"]:checked').value==="delivery"?"block":"none"}));
$("#checkoutForm").addEventListener("submit",e=>{e.preventDefault();if(!Object.keys(cart).length)return;$("#checkoutForm").style.display="none";$("#successMessage").classList.add("show");});
$("#finishOrder").addEventListener("click",()=>{$("#checkoutModal").classList.remove("open");$("#checkoutForm").reset();$("#checkoutForm").style.display="block";$("#successMessage").classList.remove("show");cart={};updateCart()});
$("#mobileMenuButton").addEventListener("click",()=>{const nav=$("#mainNav");nav.classList.toggle("open");$("#mobileMenuButton").setAttribute("aria-expanded",nav.classList.contains("open"))});
document.querySelectorAll("#mainNav a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();$("#checkoutModal").classList.remove("open")}});
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
renderCategories();renderMenu();updateCart();
