/* ===== CONFIGURAÇÃO (edite aqui) =====================================
   WhatsApp: código do país + DDD + número, só dígitos. Ex.: 5515999998888 */
const CONFIG = {
  whatsapp: "5515999999999",
  msgPedido: "Olá! Quero fazer um pedido no Pobre Gourmet.",
  msgCardapio: "Olá! Pode me enviar o cardápio completo do Pobre Gourmet?"
};

/* Cardápio de EXEMPLO: troque nomes, descrições e fotos pelos pratos reais.
   "px" = ID de foto do Pexels (temporário). Para usar foto própria,
   troque px por  img: "assets/images/nome-da-foto.jpg"  */
const MENU = [
  { id:"m1", cat:"marmitas", nome:"Filé com legumes assados", desc:"Carne macia com legumes na manteiga e molho da casa.", px:299348, tag:"Mais pedida" },
  { id:"m2", cat:"marmitas", nome:"Prato executivo gourmet", desc:"Proteína, acompanhamentos e finalização de chef.", px:1327393 },
  { id:"m3", cat:"marmitas", nome:"Marmita fit colorida", desc:"Leve, equilibrada e cheia de sabor para o dia a dia.", px:1640771 },
  { id:"m4", cat:"marmitas", nome:"Cordeiro com polenta", desc:"Receita autoral para quem quer algo especial.", px:3659862 },
  { id:"p1", cat:"pizzas", nome:"Pizza individual artesanal", desc:"Massa fina, muito sabor, na medida de uma pessoa.", px:6223196, tag:"Novidade" },
  { id:"p2", cat:"pizzas", nome:"Pizza individual de calabresa", desc:"Clássica, bem recheada e pronta em minutos.", px:6223198, tag:"Novidade" },
  { id:"f1", cat:"freezer", nome:"Kit marmitas da semana", desc:"Várias opções para deixar o freezer abastecido.", px:1640775 },
  { id:"f2", cat:"freezer", nome:"Kit variado do chef", desc:"Seleção de pratos para experimentar de tudo.", px:1640777 }
];


/* Quais pratos saem em cada dia (EXEMPLO: ajuste com a rotina real).
   Chaves: 0=Domingo, 1=Segunda ... 6=Sábado. Valores: ids do MENU. */
const WEEK = {
  1:["m1","m3"], 2:["m2","m4"], 3:["m1","m3","p1"], 4:["m2","m4","p2"],
  5:["m1","m2","m3","p1","p2"], 6:["m1","m4","p1","f1","f2"], 0:["f1","f2"]
};
/* Horário de atendimento por dia [abre, fecha] em horas. null = fechado (EXEMPLO). */
const HOURS = { 0:null, 1:[9,18], 2:[9,18], 3:[9,18], 4:[9,18], 5:[9,18], 6:[9,14] };

const px = (id, w = 800) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const waLink = txt => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(txt)}`;
const imgOf = i => i.img || px(i.px, 700);

/* Links do WhatsApp */
$$("[data-wa]").forEach(a => {
  a.href = waLink(a.dataset.msg === "cardapio" ? CONFIG.msgCardapio : CONFIG.msgPedido);
  a.target = "_blank"; a.rel = "noopener";
});

/* Imagens (Pexels via data-px) e fallback para imagens locais */
$$("img[data-px]").forEach(i => { i.src = px(i.dataset.px, i.dataset.w || 800); });
$$("img").forEach(i => i.addEventListener("error", () => { i.style.visibility = "hidden"; }, { once: true }));

/* Cardápio */
const dishesEl = $("#dishes");
let cat = "todos";
const cart = {};

function renderMenu() {
  dishesEl.innerHTML = MENU.filter(i => cat === "todos" || i.cat === cat).map((i, n) => `
    <article class="dish" style="--i:${n}">
      <div class="ph"><img src="${imgOf(i)}" alt="${i.nome}" loading="lazy">${i.tag ? `<span class="tag">${i.tag}</span>` : ""}</div>
      <div class="bd"><h3>${i.nome}</h3><p>${i.desc}</p>
        <div class="row"><small>${avail(i)}</small><span data-ctrl="${i.id}"></span></div>
      </div>
    </article>`).join("");
  MENU.forEach(drawCtrl);
}
function drawCtrl(i) {
  $$(`[data-ctrl="${i.id}"]`).forEach(el => drawOne(i, el));
}
function drawOne(i, el) {
  const q = cart[i.id] || 0;
  el.innerHTML = q
    ? `<div class="qty"><button data-d="-1" data-id="${i.id}" aria-label="Remover um">−</button><b>${q}</b><button data-d="1" data-id="${i.id}" aria-label="Adicionar um">+</button></div>`
    : `<button class="add" data-d="1" data-id="${i.id}">Adicionar</button>`;
}
$("#tabs").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#tabs button").forEach(x => x.classList.toggle("on", x === b));
  cat = b.dataset.cat; renderMenu();
});
document.addEventListener("click", e => {
  const b = e.target.closest("[data-d]"); if (!b) return;
  const id = b.dataset.id, d = +b.dataset.d;
  if (d > 0) { flyToCart(b); navigator.vibrate && navigator.vibrate(10); }
  change(id, d);
  $$(`[data-ctrl="${id}"] .qty`).forEach(x => x.classList.add("pop"));
});

/* Carrinho */
/* Animação: miniatura do prato voa até o carrinho */
function flyToCart(b) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || b.closest("#drawer")) return;
  const card = b.closest(".dish, li"), img = card && card.querySelector("img");
  if (!img || !img.src) return;
  const a = img.getBoundingClientRect(), t = $("#openCart").getBoundingClientRect();
  const sx = a.left + a.width / 2, sy = a.top + a.height / 2, tx = t.left + t.width / 2, ty = t.top + t.height / 2;
  const size = Math.min(84, Math.max(56, a.width * .6)), h = size / 2;
  const mx = (sx + tx) / 2, my = Math.min(sy, ty) - 90;
  const el = document.createElement("div");
  el.className = "fly";
  el.style.cssText = `width:${size}px;height:${size}px;background-image:url("${img.src}")`;
  document.body.appendChild(el);
  el.animate([
    { transform: `translate(${sx - h}px,${sy - h}px) scale(1)`, opacity: 1 },
    { transform: `translate(${mx - h}px,${my - h}px) scale(.8)`, opacity: 1, offset: .5 },
    { transform: `translate(${tx - h}px,${ty - h}px) scale(.18)`, opacity: .5 }
  ], { duration: 760, easing: "cubic-bezier(.45,.05,.3,1)" }).onfinish = () => {
    el.remove();
    const c = $("#openCart"); c.classList.remove("hit"); void c.offsetWidth; c.classList.add("hit");
  };
}

function change(id, d) {
  cart[id] = Math.max(0, (cart[id] || 0) + d);
  if (!cart[id]) delete cart[id];
  update(true);
}
function update(bump) {
  const total = Object.values(cart).reduce((a, b) => a + b, 0);
  $("#cartCount").textContent = total; $("#barCount").textContent = total;
  $("#cartbar").classList.toggle("show", total > 0);
  if (bump) { const bd = $("#cartCount"); bd.classList.remove("bump"); void bd.offsetWidth; bd.classList.add("bump"); const bc = $("#barCount"); bc.classList.remove("bump"); void bc.offsetWidth; bc.classList.add("bump"); }
  MENU.forEach(drawCtrl);
  const items = MENU.filter(i => cart[i.id]);
  $("#cartList").innerHTML = items.length ? items.map(i => `
    <li><img src="${imgOf(i)}" alt=""><span class="nm">${i.nome}</span>
    <div class="qty"><button data-d="-1" data-id="${i.id}" aria-label="Remover um">−</button><b>${cart[i.id]}</b><button data-d="1" data-id="${i.id}" aria-label="Adicionar um">+</button></div></li>`).join("")
    : `<li class="empty">Seu pedido está vazio. Escolha algo no cardápio.</li>`;
  const modo = $("input[name=modo]:checked").value, nome = $("#cNome").value.trim(), end = $("#cEnd").value.trim();
  const extra = `\n\n${modo}${modo === "Entrega" && end ? ": " + end : ""}${nome ? "\nNome: " + nome : ""}`;
  const txt = items.length
    ? `Olá! Quero fazer este pedido no Pobre Gourmet:\n\n${items.map(i => `• ${cart[i.id]}x ${i.nome}`).join("\n")}\n\nPode confirmar valores e entrega?${extra}`
    : CONFIG.msgPedido;
  $("#sendOrder").href = waLink(txt);
}
const setDrawer = open => {
  document.body.classList.toggle("open", open);
  $("#drawer").setAttribute("aria-hidden", !open);
};
$("#openCart").onclick = () => setDrawer(true);
$("#cartbar").onclick = e => { e.preventDefault(); setDrawer(true); };
$("#closeCart").onclick = $("#scrim").onclick = () => setDrawer(false);
$("#clearCart").onclick = () => { Object.keys(cart).forEach(k => delete cart[k]); update(); };
document.addEventListener("keydown", e => { if (e.key === "Escape") setDrawer(false); });

/* Barra de navegação e animações de entrada */
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
}), { threshold: .12 }) : null;
$$(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));

$("#ano").textContent = new Date().getFullYear();

/* ===== Dia da semana, cardápio do dia e status ===== */
const DIAS = ["Domingo","Segunda","Terça","Quarta","Quinta","Sexta","Sábado"];
const ORDEM = [1,2,3,4,5,6,0];
const hoje = new Date().getDay();
let sel = hoje;

function avail(i) {
  if (WEEK[hoje].includes(i.id)) return '<span class="ok">● Disponível hoje</span>';
  const ds = ORDEM.filter(d => WEEK[d].includes(i.id));
  return ds.length ? "Sai: " + ds.map(d => DIAS[d].slice(0, 3)).join(", ") : "Sob consulta";
}
function renderWeek() {
  $("#days").innerHTML = ORDEM.map(d => {
    const n = WEEK[d].length;
    return `<button class="day${d === hoje ? " is-today" : ""}${d === sel ? " sel" : ""}" data-day="${d}">
      <span>${DIAS[d]}${d === hoje ? "<em>hoje</em>" : ""}</span><b>${n} ${n === 1 ? "opção" : "opções"}</b></button>`;
  }).join("");
  const h = HOURS[sel];
  const items = WEEK[sel].map(id => MENU.find(m => m.id === id));
  $("#dayDetail").innerHTML = `
    <h3>${sel === hoje ? "Hoje" : DIAS[sel]}${sel === hoje ? ` <small>${DIAS[sel]}</small>` : ""}</h3>
    <p class="hrs">${h ? `Atendimento: ${h[0]}h às ${h[1]}h` : "Sem atendimento neste dia"}</p>
    <ul>${items.map((i, n) => `<li style="--i:${n}"><img src="${imgOf(i)}" alt="" loading="lazy"><div><b>${i.nome}</b><span>${i.desc}</span></div><span data-ctrl="${i.id}"></span></li>`).join("")}</ul>`;
  MENU.forEach(drawCtrl);
}
$("#days").addEventListener("click", e => {
  const b = e.target.closest("[data-day]"); if (!b) return;
  const c = $("#days"), x = c.scrollLeft; sel = +b.dataset.day; renderWeek(); c.scrollLeft = x; centerDay(true);
});
function centerDay(smooth) {
  const c = $("#days"), s = $(".day.sel", c);
  if (!s || c.scrollWidth <= c.clientWidth) return;
  c.scrollTo({ left: s.offsetLeft - (c.clientWidth - s.offsetWidth) / 2, behavior: smooth ? "smooth" : "auto" });
}
function renderStatus() {
  const n = new Date(), h = HOURS[n.getDay()], t = n.getHours() + n.getMinutes() / 60;
  const open = !!h && t >= h[0] && t < h[1];
  $("#status").classList.toggle("off", !open);
  $("#statusTxt").textContent = open ? "Atendendo agora" : "Fora do horário";
}
$("#todayName").textContent = DIAS[hoje];

/* ===== Calculadora do freezer da semana ===== */
const calc = { pessoas: 2, dias: 5, ref: 1 };
const lim = { pessoas: [1, 12], dias: [1, 7], ref: [1, 2] };
function renderCalc() {
  Object.keys(calc).forEach(k => { $("#v-" + k).textContent = calc[k]; });
  const total = calc.pessoas * calc.dias * calc.ref;
  const tEl = $("#calcTotal"); tEl.textContent = total; tEl.classList.remove("tick"); void tEl.offsetWidth; tEl.classList.add("tick");
  $("#calcSend").href = waLink(`Olá! Quero montar o freezer da semana: ${calc.pessoas} pessoa(s), ${calc.dias} dia(s), ${calc.ref} refeição(ões) por dia = ${total} marmitas. Podem me sugerir um kit?`);
}
document.addEventListener("click", e => {
  const b = e.target.closest("[data-calc]"); if (!b) return;
  const k = b.dataset.calc;
  calc[k] = Math.min(lim[k][1], Math.max(lim[k][0], calc[k] + +b.dataset.s));
  renderCalc();
});

/* ===== Entrega / retirada no pedido ===== */
$$("input[name=modo]").forEach(r => r.addEventListener("change", () => {
  $("#endWrap").hidden = $("input[name=modo]:checked").value === "Retirada"; update();
}));
["#cNome", "#cEnd"].forEach(s => $(s).addEventListener("input", () => update()));

renderMenu(); renderWeek(); renderCalc(); renderStatus(); update(); centerDay();
setInterval(renderStatus, 60000);
