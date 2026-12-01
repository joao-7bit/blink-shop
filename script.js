/* DADOS BASE DO CATÁLOGO */
const DEFAULT_STORE_COLOR = "#d8ff45";
const DEFAULT_STORE_LOGO = new URL("assets/blink-shop-logo.png", document.currentScript.src).href;
const DEMO_STORE_ID = "blinkshop-demo";
const PRODUCT_MEDIA_DB = "blink-shop-product-media";
const PRODUCT_MEDIA_STORE = "product-media";
const MAX_PRODUCT_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_PRODUCT_VIDEO_BYTES = 20 * 1024 * 1024;
const MAX_PRODUCT_VIDEO_SECONDS = 30;
const SIZES = ["P","M","G"];
const SHOE_SIZES = ["38","39","40","41","42","43"];

const initialProducts = [
  {id:101,name:"Camiseta preta Nike",price:89.90,emoji:"👕",imgKey:"nike",cat:"Camisas",rating:4.7,sizes:SIZES,description:"Camiseta preta lisa com logo Nike."},
  {id:102,name:"Camisa amarela do Brasil",price:349.90,emoji:"👕",imgKey:"brasil",cat:"Camisas",rating:4.9,sizes:SIZES,description:"Camisa da seleção em amarelo, com detalhes verdes e escudo da CBF."},
  {id:103,name:"Camisa preta da seleção",price:399.90,emoji:"👕",imgKey:"selecao",cat:"Camisas",rating:4.9,sizes:SIZES,description:"Camisa preta com estampa gráfica e detalhes dourados."},
  {id:104,name:"Óculos Oakley prateado",price:259.90,emoji:"👓",imgKey:"oakley",cat:"Óculos",rating:4.8,description:"Armação prateada sem aro inferior."},
  {id:105,name:"Óculos de armação preta",price:149.90,emoji:"👓",imgKey:"preto",cat:"Óculos",rating:4.6,description:"Armação preta em estilo retangular."},
  {id:106,name:"Óculos esportivo",price:79.90,emoji:"🕶️",imgKey:"esportivo",cat:"Óculos",rating:4.5,description:"Lente ampla com hastes pretas e azuis."},
  {id:107,name:"Headset sem fio com LED ciano",price:199.90,emoji:"🎧",imgKey:"headsetLed",cat:"Headsets",rating:4.7,description:"Over-ear sem fio com anel de luz na lateral."},
  {id:108,name:"Headset gamer Knup azul",price:99.90,emoji:"🎧",imgKey:"headsetKnup",cat:"Headsets",rating:4.5,description:"Headset gamer com microfone e LEDs azuis."},
  {id:109,name:"Headphone sem fio preto",price:179.90,emoji:"🎧",imgKey:"headphone",cat:"Headsets",rating:4.6,description:"Over-ear sem fio com acabamento liso."},
  {id:110,name:"Nike Air Max Plus Preto e Azul",price:899.90,emoji:"👟",imgKey:"tenisPreto1",cat:"Tênis",rating:4.8,sizes:SHOE_SIZES,description:"Tênis Nike preto com detalhes em azul."},
  {id:111,name:"Nike P-6000 Preto",price:749.90,emoji:"👟",imgKey:"tenisPreto2",cat:"Tênis",rating:4.8,sizes:SHOE_SIZES,description:"Tênis Nike preto com sola branca."},
  {id:112,name:"Nike Air Max 90 Preto",price:799.90,emoji:"👟",imgKey:"tenisPreto3",cat:"Tênis",rating:4.8,sizes:SHOE_SIZES,description:"Tênis Nike preto com detalhes brancos."},
  {id:113,name:"Chapéu Bucket Preto",price:79.90,emoji:"🧢",imgKey:"novo01",cat:"Bonés",rating:4.7,description:"Chapéu bucket preto com cordão."},
  {id:114,name:"Boné New York Branco",price:99.90,emoji:"🧢",imgKey:"novo02",cat:"Bonés",rating:4.8,description:"Boné branco com logo New York."},
  {id:115,name:"Boné Nike Branco",price:89.90,emoji:"🧢",imgKey:"novo03",cat:"Bonés",rating:4.8,description:"Boné branco Nike com aba preta."},
  {id:116,name:"Chapéu Bucket Branco",price:89.90,emoji:"🧢",imgKey:"novo04",cat:"Bonés",rating:4.6,description:"Chapéu bucket branco."},
  {id:117,name:"Boné Preto",price:79.90,emoji:"🧢",imgKey:"novo05",cat:"Bonés",rating:4.6,description:"Boné preto de aba curva."},
  {id:118,name:"Bucket Flamengo",price:99.90,emoji:"🧢",imgKey:"novo06",cat:"Bonés",rating:4.8,description:"Chapéu bucket preto com detalhes do Flamengo."},
  {id:119,name:"Boné Esportivo Preto e Vermelho",price:89.90,emoji:"🧢",imgKey:"novo07",cat:"Bonés",rating:4.7,description:"Boné esportivo preto com detalhes vermelhos."},
  {id:120,name:"Placa-mãe para PC Gamer",price:799.90,emoji:"🖥️",imgKey:"novo08",cat:"Peças de PC",rating:4.7,description:"Placa-mãe para montagem de computador."},
  {id:121,name:"Gabinete Gamer RGB",price:399.90,emoji:"🖥️",imgKey:"novo09",cat:"Computadores",rating:4.7,description:"Gabinete preto com iluminação RGB."},
  {id:122,name:"Gabinete Gamer Aquário",price:999.90,emoji:"🖥️",imgKey:"novo10",cat:"Computadores",rating:4.8,description:"Gabinete estilo aquário com ventoinhas iluminadas."},
  {id:123,name:"Gabinete Gamer Branco",price:699.90,emoji:"🖥️",imgKey:"novo11",cat:"Computadores",rating:4.7,description:"Gabinete branco com painel lateral transparente."},
  {id:124,name:"Gabinete Gamer Preto e Vermelho",price:449.90,emoji:"🖥️",imgKey:"novo12",cat:"Computadores",rating:4.6,description:"Gabinete gamer preto com detalhes vermelhos."},
  {id:125,name:"Processador Intel Core i7",price:1799.90,emoji:"🧩",imgKey:"novo13",cat:"Peças de PC",rating:4.8,description:"Processador Intel Core i7."},
  {id:126,name:"Processador Intel Core i9 X-Series",price:2499.90,emoji:"🧩",imgKey:"novo14",cat:"Peças de PC",rating:4.8,description:"Processador Intel Core i9 X-Series."},
  {id:127,name:"Processador Intel Core Ultra",price:1799.90,emoji:"🧩",imgKey:"novo15",cat:"Peças de PC",rating:4.8,description:"Processador Intel Core Ultra."},
  {id:128,name:"Memória RAM",price:199.90,emoji:"🧩",imgKey:"novo16",cat:"Peças de PC",rating:4.6,description:"Módulo de memória RAM para computador."},
  {id:129,name:"Placa de Vídeo GeForce RTX 1",price:2899.90,emoji:"🎮",imgKey:"novo17",cat:"Peças de PC",rating:4.8,description:"Placa de vídeo GeForce RTX."},
  {id:130,name:"Placa de Vídeo GeForce RTX 2",price:3499.90,emoji:"🎮",imgKey:"novo18",cat:"Peças de PC",rating:4.8,description:"Placa de vídeo GeForce RTX."},
  {id:131,name:"Placa de Vídeo GeForce RTX 3",price:4299.90,emoji:"🎮",imgKey:"novo19",cat:"Peças de PC",rating:4.8,description:"Placa de vídeo GeForce RTX."},
  {id:132,name:"Placa de Vídeo GeForce RTX",price:12999.90,emoji:"🎮",imgKey:"lote2_01",cat:"Peças de PC",rating:4.9,description:"Placa de vídeo GeForce RTX."},
  {id:133,name:"Smartphone Gamer RedMagic Azul",price:5499.90,emoji:"📱",imgKey:"lote2_02",cat:"Celulares",rating:4.8,description:"Smartphone gamer RedMagic com detalhes azuis."},
  {id:134,name:"Smartphone Gamer RedMagic Preto",price:4999.90,emoji:"📱",imgKey:"lote2_03",cat:"Celulares",rating:4.8,description:"Smartphone gamer RedMagic preto."},
  {id:135,name:"Smartphone Gamer RedMagic Branco",price:4999.90,emoji:"📱",imgKey:"lote2_04",cat:"Celulares",rating:4.8,description:"Smartphone gamer RedMagic branco."},
  {id:136,name:"Smartphone Gamer RedMagic Preto e Vermelho",price:5299.90,emoji:"📱",imgKey:"lote2_05",cat:"Celulares",rating:4.8,description:"Smartphone gamer RedMagic preto com detalhes vermelhos."},
  {id:137,name:"Webcam USB",price:179.90,emoji:"📷",imgKey:"lote2_06",cat:"Periféricos",rating:4.6,description:"Webcam USB com suporte ajustável."},
  {id:138,name:"Mouse Gamer RGB",price:149.90,emoji:"🖱️",imgKey:"lote2_07",cat:"Periféricos",rating:4.7,description:"Mouse gamer com iluminação RGB."},
  {id:139,name:"Teclado Gamer RGB",price:229.90,emoji:"⌨️",imgKey:"lote2_08",cat:"Periféricos",rating:4.7,description:"Teclado gamer com iluminação RGB."},
  {id:140,name:"Teclado Gamer Preto e Vermelho",price:189.90,emoji:"⌨️",imgKey:"lote2_09",cat:"Periféricos",rating:4.6,description:"Teclado gamer preto com detalhes vermelhos."},
  {id:141,name:"Teclado Gamer RGB Compacto",price:249.90,emoji:"⌨️",imgKey:"lote2_10",cat:"Periféricos",rating:4.7,description:"Teclado gamer compacto com iluminação RGB."},
  {id:142,name:"Mochila Preta com Bolsos",price:299.90,emoji:"🎒",imgKey:"lote2_11",cat:"Mochilas",rating:4.7,description:"Mochila preta com vários compartimentos."},
  {id:143,name:"Mochila Cinza Clara",price:349.90,emoji:"🎒",imgKey:"lote2_12",cat:"Mochilas",rating:4.7,description:"Mochila cinza clara para uso diário."},
  {id:144,name:"Mochila Preta Minimalista",price:399.90,emoji:"🎒",imgKey:"lote2_13",cat:"Mochilas",rating:4.7,description:"Mochila preta de design minimalista."},
  {id:145,name:"Mochila Cinza Compacta",price:299.90,emoji:"🎒",imgKey:"lote2_14",cat:"Mochilas",rating:4.6,description:"Mochila cinza compacta."},
  {id:146,name:"iPhone Preto",price:4999.90,emoji:"📱",imgKey:"lote3_01",cat:"Celulares",rating:4.8,description:"iPhone preto com três câmeras traseiras."},
  {id:147,name:"Smartphone Dourado Premium",price:7999.90,emoji:"📱",imgKey:"lote3_02",cat:"Celulares",rating:4.8,description:"Smartphone dourado de edição premium."},
  {id:148,name:"Smartphone Branco com Tela Colorida",price:2499.90,emoji:"📱",imgKey:"lote3_03",cat:"Celulares",rating:4.7,description:"Smartphone branco com tela colorida."},
  {id:149,name:"Smartphone Cinza",price:2299.90,emoji:"📱",imgKey:"lote3_04",cat:"Celulares",rating:4.7,description:"Smartphone cinza com tela ampla."}
];




/* ESTADO DO APP E ARMAZENAMENTO LOCAL */
function load(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem("blink_" + key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

let products = load("products", initialProducts);
let favorites = load("favorites", []);
let cart = load("cart", []);
let orders = load("orders", []);
let addresses = load("addresses", []);
let reviews = load("reviews", {});
let notifications = load("notifications", []);
let chats = load("chats", {
  "Loja BlinkShop": [
    {text:"Olá! 👋 Sou o assistente virtual da BlinkShop. Posso ajudar com pedidos, entregas, produtos e cupons. O que você precisa?",mine:false,date:"Agora"}
  ],
  "Suporte": [
    {text:"Você está no suporte BlinkShop. Envie sua dúvida e vou indicar o caminho certo. Este atendimento é automático e demonstrativo.",mine:false,date:"Agora"}
  ]
});
let accountUsers = load("accounts", []);
if(!Array.isArray(accountUsers)) accountUsers = [];
const savedAccount = load("accountSession", null);
let currentAccount = savedAccount &&
  typeof savedAccount.name === "string" &&
  typeof savedAccount.email === "string" &&
  ["cliente","vendedor"].includes(savedAccount.role)
    ? savedAccount
    : null;
if(currentAccount?.role === "vendedor" && !currentAccount.storeId) {
  currentAccount.storeId = sellerStoreId(currentAccount);
  localStorage.setItem("blink_accountSession",JSON.stringify(currentAccount));
}
let authMode = "login";
let pendingStoreLogoData = "";
let storeLogoReadToken = 0;
let productMediaDbPromise = null;
let pendingProductMedia = null;
let pendingProductMediaPreviewUrl = "";
let removeProductMediaOnSave = false;
let productMediaValidationToken = 0;
let productMediaValidationPending = false;
const productMediaUrls = new Map();

/* Quem já tinha produtos salvos recebe os novos sem perder nada */
initialProducts.forEach(item => {
  const saved = products.find(p => p.id === item.id);
  if(!saved) products.push(item);
  else if(item.imgKey) saved.imgKey = item.imgKey;
});

const initialProductIds = new Set(initialProducts.map(product => product.id));
const legacySellerAccounts = accountUsers.filter(user => user?.role === "vendedor");
products.forEach(product => {
  if(product.storeId) return;
  if(initialProductIds.has(product.id)) {
    product.storeId = DEMO_STORE_ID;
  } else if(currentAccount?.role === "vendedor") {
    product.storeId = currentAccount.storeId;
  } else if(legacySellerAccounts.length === 1) {
    product.storeId = accountProfile(legacySellerAccounts[0]).storeId;
  } else {
    product.storeId = DEMO_STORE_ID;
  }
});

let category = "Todas";
let currentProduct = null;
let selectedSize = null;
let selectedStoreId = null;
let activeChat = "Loja BlinkShop";
const typingChats = new Map();
let couponRate = 0;
let editingId = null;
const TRACKING_STEPS = [
  "Pedido confirmado",
  "Preparando o pacote",
  "Saiu da sede BlinkShop no Brasil",
  "Em trânsito internacional",
  "Saiu para entrega",
  "Pedido entregue"
];
const HEADQUARTERS = [-15.793889, -47.882778];
let deliveryMap = null;
let deliveryMarker = null;
let deliveryRoute = null;
let headquartersMarker = null;
let deliveryCoordinates = null;
let trackingMap = null;
let activeTrackingOrderId = null;
let worldSearchController = null;
let worldSearchDebounceTimer = null;

/* UTILITÁRIOS COMPARTILHADOS */
const $ = id => document.getElementById(id);

const money = value => Number(value).toLocaleString("pt-BR", {
  style:"currency",
  currency:"BRL"
});

function safe(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#39;"
  })[char]);
}

function classifyProductMedia(file) {
  const extension = file.name.toLowerCase().match(/\.[^.]+$/)?.[0] || "";
  const types = [
    {mime:"image/jpeg", kind:"image", extensions:[".jpg",".jpeg"]},
    {mime:"image/png", kind:"image", extensions:[".png"]},
    {mime:"image/webp", kind:"image", extensions:[".webp"]},
    {mime:"video/mp4", kind:"video", extensions:[".mp4"]},
    {mime:"video/webm", kind:"video", extensions:[".webm"]},
    {mime:"video/quicktime", kind:"video", extensions:[".mov"]}
  ];
  return types.find(type => type.mime === file.type || type.extensions.includes(extension)) || null;
}

function getVideoDuration(file) {
  return new Promise((resolve,reject) => {
    const video = document.createElement("video");
    const url = URL.createObjectURL(file);
    const timeout = setTimeout(() => finish(new Error("Não foi possível verificar a duração do vídeo.")),10000);
    let completed = false;

    function finish(error,duration) {
      if(completed) return;
      completed = true;
      clearTimeout(timeout);
      video.onloadedmetadata = null;
      video.onerror = null;
      video.removeAttribute("src");
      URL.revokeObjectURL(url);
      if(error) reject(error);
      else resolve(duration);
    }

    video.preload = "metadata";
    video.onloadedmetadata = () => finish(null,video.duration);
    video.onerror = () => finish(new Error("Não foi possível ler este vídeo. Escolha outro arquivo."));
    video.src = url;
  });
}

const hasSizes = p => Array.isArray(p.sizes) && p.sizes.length > 0;
const storedProductMediaUrl = p => p.mediaId ? productMediaUrls.get(p.mediaId) || "" : "";
const photo = p => p.mediaType === "video"
  ? null
  : p.mediaType === "image"
    ? storedProductMediaUrl(p) || null
    : p.imgKey ? IMG[p.imgKey] || null : null;
const productVideo = p => p.mediaType === "video" ? storedProductMediaUrl(p) : "";
const productHasMedia = p => Boolean(photo(p) || productVideo(p));
const art = p => {
  const video = productVideo(p);
  if(video) return `<video src="${safe(video)}" controls preload="metadata" playsinline aria-label="Vídeo de ${safe(p.name)}"></video>`;
  const image = photo(p);
  return image ? `<img src="${safe(image)}" alt="${safe(p.name)}">` : safe(p.emoji);
};
const sameLine = (item, id, size) => item.id === id && (item.size || "") === (size || "");

products = products.filter(p => p.mediaId || !p.imgKey || photo(p));
favorites = favorites.filter(id => products.some(p => p.id === id));
cart = cart.filter(item => products.some(p => p.id === item.id));

function save() {
  const data = {
    products, favorites, cart, orders, addresses,
    reviews, notifications, chats
  };

  Object.entries(data).forEach(([key,value]) => {
    localStorage.setItem("blink_" + key, JSON.stringify(value));
  });
}

function openProductMediaDatabase() {
  if(!window.indexedDB) {
    throw new Error("Este navegador não oferece armazenamento para fotos e vídeos de produtos.");
  }
  if(!productMediaDbPromise) {
    productMediaDbPromise = new Promise((resolve,reject) => {
      const request = indexedDB.open(PRODUCT_MEDIA_DB,1);
      request.onupgradeneeded = () => {
        const database = request.result;
        if(!database.objectStoreNames.contains(PRODUCT_MEDIA_STORE)) {
          database.createObjectStore(PRODUCT_MEDIA_STORE,{keyPath:"id"});
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error("Não foi possível abrir o armazenamento de mídia."));
      request.onblocked = () => reject(new Error("O armazenamento de mídia está ocupado em outra aba."));
    }).catch(error => {
      productMediaDbPromise = null;
      throw error;
    });
  }
  return productMediaDbPromise;
}

async function storeProductMedia(record) {
  const database = await openProductMediaDatabase();
  return new Promise((resolve,reject) => {
    const transaction = database.transaction(PRODUCT_MEDIA_STORE,"readwrite");
    transaction.objectStore(PRODUCT_MEDIA_STORE).put(record);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Não foi possível salvar a mídia do produto."));
    transaction.onabort = () => reject(transaction.error || new Error("O salvamento da mídia do produto foi cancelado."));
  });
}

async function readProductMedia() {
  const database = await openProductMediaDatabase();
  return new Promise((resolve,reject) => {
    const transaction = database.transaction(PRODUCT_MEDIA_STORE,"readonly");
    const request = transaction.objectStore(PRODUCT_MEDIA_STORE).getAll();
    let records = [];
    request.onsuccess = () => { records = request.result || []; };
    request.onerror = () => reject(request.error || new Error("Não foi possível ler as mídias dos produtos."));
    transaction.oncomplete = () => resolve(records);
    transaction.onerror = () => reject(transaction.error || new Error("Não foi possível ler as mídias dos produtos."));
    transaction.onabort = () => reject(transaction.error || new Error("A leitura das mídias foi cancelada."));
  });
}

async function deleteStoredProductMedia(mediaId) {
  const database = await openProductMediaDatabase();
  return new Promise((resolve,reject) => {
    const transaction = database.transaction(PRODUCT_MEDIA_STORE,"readwrite");
    transaction.objectStore(PRODUCT_MEDIA_STORE).delete(mediaId);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error || new Error("Não foi possível remover a mídia antiga."));
    transaction.onabort = () => reject(transaction.error || new Error("A remoção da mídia antiga foi cancelada."));
  });
}

async function restoreProductMedia() {
  if(!products.some(product => product.mediaId)) return;
  const records = await readProductMedia();
  const mediaById = new Map(records.map(record => [record.id,record]));
  products.forEach(product => {
    const record = mediaById.get(product.mediaId);
    if(record && record.blob instanceof Blob) {
      productMediaUrls.set(product.mediaId,URL.createObjectURL(record.blob));
    }
  });
  renderProducts();
  renderFavorites();
  renderAdmin();
  if(editingId !== null) showExistingProductMedia();
  if(currentProduct && $("detail").classList.contains("active")) {
    openDetail(currentProduct.id);
  }
}

function showProductMediaPreview(url,kind,name) {
  const image = $("productMediaPreviewImage");
  const video = $("productMediaPreviewVideo");
  image.hidden = kind !== "image";
  video.hidden = kind !== "video";
  image.removeAttribute("src");
  video.pause();
  video.removeAttribute("src");
  if(kind === "image") image.src = url;
  else {
    video.src = url;
    video.load();
  }
  $("productMediaPreviewName").textContent = name || "";
  $("productMediaPreviewRow").hidden = false;
}

function clearProductMediaPreview() {
  const image = $("productMediaPreviewImage");
  const video = $("productMediaPreviewVideo");
  image.removeAttribute("src");
  image.hidden = true;
  video.pause();
  video.removeAttribute("src");
  video.load();
  video.hidden = true;
  $("productMediaPreviewName").textContent = "";
  $("productMediaPreviewRow").hidden = true;
}

function setProductMediaMessage(text,isError = false) {
  $("productMediaMessage").textContent = text;
  $("productMediaMessage").classList.toggle("error",isError);
}

function showExistingProductMedia() {
  const product = products.find(item => item.id === editingId);
  const url = product?.mediaId ? productMediaUrls.get(product.mediaId) : "";
  if(url) showProductMediaPreview(url,product.mediaType,product.mediaName);
}

async function handleProductMediaChange() {
  const validationToken = ++productMediaValidationToken;
  productMediaValidationPending = false;
  if(pendingProductMediaPreviewUrl) URL.revokeObjectURL(pendingProductMediaPreviewUrl);
  pendingProductMediaPreviewUrl = "";
  pendingProductMedia = null;
  removeProductMediaOnSave = false;
  clearProductMediaPreview();
  $("productMediaMessage").classList.remove("error");

  const file = $("productMedia").files?.[0];
  if(!file) {
    setProductMediaMessage("Escolha uma foto ou vídeo do computador ou celular.");
    showExistingProductMedia();
    return;
  }

  const info = classifyProductMedia(file);
  if(!info) {
    $("productMedia").value = "";
    setProductMediaMessage("Use uma imagem PNG, JPG ou WebP, ou um vídeo MP4, WebM ou MOV.",true);
    showExistingProductMedia();
    return;
  }

  const maximum = info.kind === "video" ? MAX_PRODUCT_VIDEO_BYTES : MAX_PRODUCT_IMAGE_BYTES;
  if(file.size > maximum) {
    $("productMedia").value = "";
    const limit = info.kind === "video" ? "20 MB" : "8 MB";
    setProductMediaMessage(`O arquivo excede o limite de ${limit}. Escolha outro arquivo.`,true);
    showExistingProductMedia();
    return;
  }

  if(info.kind === "video") {
    productMediaValidationPending = true;
    setProductMediaMessage("Verificando a duração do vídeo...");
    try {
      const duration = await getVideoDuration(file);
      if(validationToken !== productMediaValidationToken || $("productMedia").files?.[0] !== file) return;
      productMediaValidationPending = false;
      if(!Number.isFinite(duration) || duration > MAX_PRODUCT_VIDEO_SECONDS) {
        $("productMedia").value = "";
        setProductMediaMessage("O vídeo deve ter no máximo 30 segundos. Escolha outro arquivo.",true);
        showExistingProductMedia();
        return;
      }
    } catch(error) {
      if(validationToken !== productMediaValidationToken || $("productMedia").files?.[0] !== file) return;
      productMediaValidationPending = false;
      $("productMedia").value = "";
      setProductMediaMessage(error.message || "Não foi possível validar o vídeo.",true);
      showExistingProductMedia();
      return;
    }
  }

  pendingProductMedia = {
    file,
    kind:info.kind,
    mimeType:info.mime
  };
  pendingProductMediaPreviewUrl = URL.createObjectURL(file);
  showProductMediaPreview(pendingProductMediaPreviewUrl,info.kind,file.name);
  setProductMediaMessage(info.kind === "video"
    ? "Vídeo pronto (até 30 segundos). Ele será salvo neste navegador."
    : "Foto pronta. Ela será salva neste navegador.");
}

function clearProductMediaSelection() {
  productMediaValidationToken++;
  productMediaValidationPending = false;
  if(pendingProductMediaPreviewUrl) URL.revokeObjectURL(pendingProductMediaPreviewUrl);
  pendingProductMediaPreviewUrl = "";
  pendingProductMedia = null;
  $("productMedia").value = "";
  removeProductMediaOnSave = true;
  clearProductMediaPreview();
  setProductMediaMessage(editingId === null
    ? "A mídia foi removida do formulário."
    : "A mídia atual será removida quando você salvar.");
}

function toast(message) {
  const box = $("toast");
  box.textContent = message;
  box.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    box.classList.remove("show");
  }, 2600);
}

/* NAVEGAÇÃO ENTRE AS TELAS */
function showPage(id) {
  if(!currentAccount && id !== "account") id = "account";
  if(id === "admin" && currentAccount && currentAccount.role !== "vendedor") {
    id = "home";
    toast("O painel da loja está disponível para contas de vendedor.");
  }

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  $(id).classList.add("active");
  $("accountButton").classList.toggle("active", id === "account");
  document.querySelectorAll(".nav-button[data-page]").forEach(button => {
    const active = button.dataset.page === id;
    button.classList.toggle("active", active);
    if(active) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  });

  if(id === "cart") {
    renderCart();
    renderSavedAddresses();
    initializeAddressSearch();
    initializeDeliveryMap();
    if(addresses.length) useSavedAddress($("savedAddressSelect").value);
    else newAddress();
  }
  if(id === "favorites") renderFavorites();
  if(id === "orders") {
    renderOrders();
    if(activeTrackingOrderId !== null) showOrderTracking(activeTrackingOrderId);
  }
  if(id === "notifications") renderNotifications();
  if(id === "chat") renderChat();
  if(id === "admin") renderAdmin();
  if(id === "account") renderAccount();
  if(id === "home") {
    if(selectedStoreId) {
      renderCategories();
      renderProducts();
    } else {
      renderStoreDirectory();
    }
  }

  window.scrollTo({top:0,behavior:"smooth"});
}

/* CADASTRO E PERFIL LOCAL DE CLIENTE OU VENDEDOR */
function setAuthMode(mode) {
  authMode = mode === "register" ? "register" : "login";
  const registering = authMode === "register";
  if(!registering) clearSellerStoreLogo();
  $("authLoginTab").classList.toggle("active", !registering);
  $("authRegisterTab").classList.toggle("active", registering);
  $("authLoginTab").setAttribute("aria-selected", String(!registering));
  $("authRegisterTab").setAttribute("aria-selected", String(registering));
  $("authNameRow").hidden = !registering;
  $("authName").required = registering;
  $("accountRoleGroup").hidden = !registering;
  document.querySelectorAll('input[name="accountRole"]').forEach(input => {
    input.required = registering;
  });
  $("authConfirmRow").hidden = !registering;
  $("authConfirmPassword").required = registering;
  $("authPassword").autocomplete = registering ? "new-password" : "current-password";
  $("accountSubmit").textContent = registering ? "Criar conta" : "Entrar";
  $("accountMessage").textContent = "";
  updateSellerField();
}

function updateSellerField() {
  const isSeller = authMode === "register" &&
    document.querySelector('input[name="accountRole"]:checked')?.value === "vendedor";
  $("sellerStoreRow").hidden = !isSeller;
  $("authStoreName").required = isSeller;
}

function normalizeStoreColor(color) {
  return typeof color === "string" && /^#[0-9a-f]{6}$/i.test(color)
    ? color
    : DEFAULT_STORE_COLOR;
}

function normalizeStoreLogo(logo) {
  return typeof logo === "string" &&
    logo.length <= 1000000 &&
    /^data:image\/png;base64,[a-z0-9+/]+={0,2}$/i.test(logo)
      ? logo
      : "";
}

function accentColors(color) {
  const rgb = color.slice(1).match(/.{2}/g).map(value => parseInt(value, 16));
  const linear = rgb.map(value => value / 255).map(value =>
    value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4)
  );
  const luminance = 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
  return {
    rgb:rgb.join(","),
    foreground:luminance > 0.179 ? "#111111" : "#ffffff",
    contrast:(luminance + 0.05) / 0.053 >= 3 ? color : "#f4f5ef"
  };
}

function applyStoreBranding() {
  const seller = currentAccount?.role === "vendedor";
  const color = seller ? normalizeStoreColor(currentAccount.storeColor) : DEFAULT_STORE_COLOR;
  const logo = seller ? normalizeStoreLogo(currentAccount.storeLogo) : "";
  const storeName = seller ? currentAccount.storeName || "" : "";
  const colors = accentColors(color);

  document.documentElement.style.setProperty("--neo", color);
  document.documentElement.style.setProperty("--neo-rgb", colors.rgb);
  document.documentElement.style.setProperty("--neo-foreground", colors.foreground);
  document.documentElement.style.setProperty("--neo-contrast", colors.contrast);
  $("brandLogo").src = logo || DEFAULT_STORE_LOGO;
  $("brandLogo").alt = logo && storeName ? `Logo da loja ${storeName}` : "Logo Blink Shop";
  $("brandLink").setAttribute(
    "aria-label",
    storeName ? `${storeName} - início` : "Blink Shop - início"
  );
}

async function prepareStoreLogo(file) {
  const allowedTypes = ["image/png","image/jpeg","image/webp"];
  if(!allowedTypes.includes(file.type)) {
    throw new Error("Escolha uma imagem PNG, JPG ou WebP.");
  }
  if(file.size > 3 * 1024 * 1024) {
    throw new Error("A logo deve ter no máximo 3 MB.");
  }

  const source = await new Promise((resolve,reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if(typeof reader.result !== "string") {
        reject(new Error("Não foi possível ler a imagem selecionada."));
        return;
      }
      resolve(reader.result);
    };
    reader.onerror = () => reject(new Error("Falha ao ler a imagem selecionada."));
    reader.readAsDataURL(file);
  });
  const image = new Image();
  await new Promise((resolve,reject) => {
    image.onload = resolve;
    image.onerror = () => reject(new Error("O arquivo selecionado não é uma imagem válida."));
    image.src = source;
  });

  const scale = Math.min(1, 256 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if(!context) throw new Error("Não foi possível preparar a prévia da logo.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/png");
}

async function handleSellerLogoChange() {
  const file = $("authStoreLogo").files?.[0];
  const token = ++storeLogoReadToken;
  const message = $("sellerLogoMessage");
  pendingStoreLogoData = "";
  $("sellerLogoPreviewRow").hidden = true;
  message.classList.remove("error");

  if(!file) {
    message.textContent = "Escolha uma imagem do computador ou celular. PNG, JPG ou WebP de até 3 MB; ela será salva somente neste navegador.";
    return;
  }

  message.textContent = "Preparando a imagem...";
  try {
    const logo = await prepareStoreLogo(file);
    if(token !== storeLogoReadToken) return;
    pendingStoreLogoData = logo;
    $("sellerLogoPreview").src = logo;
    $("sellerLogoPreviewRow").hidden = false;
    message.textContent = "Prévia pronta. A logo será salva somente neste navegador.";
  } catch(error) {
    if(token !== storeLogoReadToken) return;
    $("authStoreLogo").value = "";
    message.textContent = error instanceof Error
      ? error.message
      : "Não foi possível preparar a logo.";
    message.classList.add("error");
  }
}

function clearSellerStoreLogo() {
  storeLogoReadToken++;
  pendingStoreLogoData = "";
  $("authStoreLogo").value = "";
  $("sellerLogoPreviewRow").hidden = true;
  $("sellerLogoPreview").removeAttribute("src");
  $("sellerLogoMessage").textContent =
    "Escolha uma imagem do computador ou celular. PNG, JPG ou WebP de até 3 MB; ela será salva somente neste navegador.";
  $("sellerLogoMessage").classList.remove("error");
}

function renderAccount() {
  const signedIn = currentAccount !== null;
  applyStoreBranding();
  $("accountAuthView").hidden = signedIn;
  $("accountProfile").hidden = !signedIn;
  $("sellerNavButton").hidden = !signedIn || currentAccount.role !== "vendedor";
  $("accountButtonLabel").textContent = signedIn
    ? currentAccount.name.trim().split(/\s+/)[0]
    : "Entrar";
  $("accountButton").setAttribute(
    "aria-label",
    signedIn ? `Minha conta: ${currentAccount.name}` : "Entrar ou criar uma conta"
  );

  if(!signedIn) {
    setAuthMode(authMode);
    return;
  }

  const isSeller = currentAccount.role === "vendedor";
  $("accountRoleBadge").textContent = isSeller ? "Vendedor" : "Cliente";
  $("accountProfileName").textContent = currentAccount.name;
  $("accountProfileEmail").textContent = currentAccount.email;
  $("accountStoreRowProfile").hidden = !isSeller;
  $("accountProfileStore").textContent = currentAccount.storeName || "";
  const storeLogo = normalizeStoreLogo(currentAccount.storeLogo);
  $("accountStoreBrandPreview").hidden = !isSeller;
  $("accountProfileStoreLogo").hidden = !storeLogo;
  if(storeLogo) {
    $("accountProfileStoreLogo").src = storeLogo;
    $("accountProfileStoreLogo").alt = `Logo da loja ${currentAccount.storeName || ""}`.trim();
  }
  const storeColor = normalizeStoreColor(currentAccount.storeColor);
  $("accountStoreColorSwatch").style.backgroundColor = storeColor;
  $("accountStoreColorLabel").textContent = storeColor;
  $("accountProfileDescription").textContent = isSeller
    ? "Sua loja começa sem produtos. Publique seus anúncios na aba Vender; eles ficam separados do catálogo de outras lojas neste navegador."
    : "Sua conta de cliente fica salva somente neste navegador.";

  renderAccountSwitcher();
}

function renderAccountSwitcher() {
  const list = $("accountSwitcherList");
  if(!list) return;

  const otherAccounts = accountUsers.filter(user =>
    user && typeof user.email === "string" && typeof user.name === "string"
  );
  $("accountCountLabel").textContent = `${otherAccounts.length} ${otherAccounts.length === 1 ? "conta" : "contas"}`;

  list.innerHTML = otherAccounts.map(user => {
    const active = currentAccount?.email.toLowerCase() === user.email.toLowerCase();
    const initial = user.name.trim().charAt(0).toUpperCase() || "?";
    return `
      <button class="account-switcher-item ${active ? "active" : ""}" type="button"
        data-email="${safe(user.email)}" onclick="switchAccount(this.dataset.email)" ${active ? 'aria-current="true"' : ""}>
        <span class="account-switcher-avatar">${safe(initial)}</span>
        <span class="account-switcher-copy">
          <strong>${safe(user.name)}</strong>
          <small>${safe(user.email)} · ${user.role === "vendedor" ? "Vendedor" : "Cliente"}</small>
        </span>
        <span>${active ? "ATIVA" : "USAR"}</span>
      </button>
    `;
  }).join("");
}

function switchAccount(email) {
  const user = accountUsers.find(item =>
    item && typeof item.email === "string" &&
    item.email.toLowerCase() === String(email).trim().toLowerCase()
  );
  if(!user) {
    toast("Esta conta não foi encontrada.");
    return;
  }
  if(currentAccount?.email?.toLowerCase() === user.email.toLowerCase()) {
    toast("Esta conta já está ativa.");
    return;
  }

  currentAccount = accountProfile(user);
  localStorage.setItem("blink_accountSession", JSON.stringify(currentAccount));
  renderAccount();
  renderStoreDirectory();
  showPage(currentAccount.role === "vendedor" ? "admin" : "home");
  toast(`Você trocou para ${currentAccount.name}.`);
}

function addAnotherAccount() {
  localStorage.removeItem("blink_accountSession");
  currentAccount = null;
  authMode = "login";
  $("authEmail").value = "";
  $("authPassword").value = "";
  $("accountMessage").textContent = "";
  renderAccount();
  showPage("account");
  toast("Escolha uma conta salva ou cadastre uma nova.");
}

function bytesToHex(bytes) {
  return Array.from(bytes, byte => byte.toString(16).padStart(2, "0")).join("");
}

function hexToBytes(hex) {
  if(typeof hex !== "string" || !/^(?:[0-9a-f]{2})+$/i.test(hex)) {
    throw new Error("Cadastro local inválido. Faça um novo cadastro.");
  }
  return new Uint8Array(hex.match(/.{2}/g).map(byte => parseInt(byte, 16)));
}

async function hashAccountPassword(password, saltHex) {
  if(!window.crypto?.subtle || !window.crypto?.getRandomValues) {
    throw new Error("Este navegador não oferece suporte ao cadastro demonstrativo.");
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const digest = await crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: hexToBytes(saltHex),
    iterations: 120000,
    hash: "SHA-256"
  }, key, 256);

  return bytesToHex(new Uint8Array(digest));
}

function accountProfile(user) {
  return {
    name: user.name,
    email: user.email,
    role: user.role,
    storeId: user.role === "vendedor" ? sellerStoreId(user) : "",
    storeName: user.storeName || "",
    storeLogo: normalizeStoreLogo(user.storeLogo),
    storeColor: normalizeStoreColor(user.storeColor)
  };
}

function sellerStoreId(user) {
  if(user.storeId) return user.storeId;
  return `seller-${String(user.email || "").trim().toLowerCase()}`;
}

function createStoreId() {
  const suffix = window.crypto?.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `store-${suffix}`;
}

async function submitAccount(event) {
  event.preventDefault();
  const message = $("accountMessage");
  const submitButton = $("accountSubmit");
  const email = $("authEmail").value.trim().toLowerCase();
  const password = $("authPassword").value;
  message.textContent = "";
  submitButton.disabled = true;
  submitButton.textContent = "Aguarde...";

  try {
    if(!window.crypto?.subtle || !window.crypto?.getRandomValues) {
      throw new Error("Este navegador não oferece suporte ao cadastro demonstrativo.");
    }
    if(!Array.isArray(accountUsers)) {
      throw new Error("Não foi possível ler os cadastros deste navegador.");
    }

    if(authMode === "register") {
      const name = $("authName").value.trim();
      const role = document.querySelector('input[name="accountRole"]:checked')?.value;
      const storeName = $("authStoreName").value.trim();
      const storeLogoFile = $("authStoreLogo").files?.[0];

      if(accountUsers.some(user =>
        user && typeof user.email === "string" && user.email.toLowerCase() === email
      )) {
        throw new Error("Este e-mail já possui cadastro neste navegador.");
      }
      if(role !== "cliente" && role !== "vendedor") {
        throw new Error("Escolha se deseja se cadastrar como cliente ou vendedor.");
      }
      if(role === "vendedor" && storeName.length < 2) {
        throw new Error("Informe o nome da sua loja.");
      }
      if(role === "vendedor" && storeLogoFile && !pendingStoreLogoData) {
        throw new Error("Aguarde a preparação da logo ou escolha outra imagem.");
      }
      if($("authConfirmPassword").value !== password) {
        throw new Error("As senhas não conferem.");
      }

      const salt = bytesToHex(crypto.getRandomValues(new Uint8Array(16)));
      const user = {
        name,
        email,
        role,
        storeId: role === "vendedor" ? createStoreId() : "",
        storeName: role === "vendedor" ? storeName : "",
        storeLogo: role === "vendedor" ? pendingStoreLogoData : "",
        storeColor: role === "vendedor"
          ? normalizeStoreColor($("authStoreColor").value)
          : DEFAULT_STORE_COLOR,
        salt,
        passwordHash: await hashAccountPassword(password, salt),
        createdAt: new Date().toISOString()
      };
      const updatedUsers = [...accountUsers,user];
      localStorage.setItem("blink_accounts", JSON.stringify(updatedUsers));
      accountUsers = updatedUsers;
      currentAccount = accountProfile(user);
      localStorage.setItem("blink_accountSession", JSON.stringify(currentAccount));
      clearSellerStoreLogo();
      renderAccount();
      renderStoreDirectory();
      showPage(role === "vendedor" ? "admin" : "home");
      toast("Conta demonstrativa criada.");
      return;
    }

    const user = accountUsers.find(item =>
      item && typeof item.email === "string" && item.email.toLowerCase() === email
    );
    if(!user || typeof user.salt !== "string" || typeof user.passwordHash !== "string") {
      throw new Error("E-mail ou senha inválidos.");
    }

    const passwordHash = await hashAccountPassword(password, user.salt);
    if(passwordHash !== user.passwordHash) {
      throw new Error("E-mail ou senha inválidos.");
    }

    currentAccount = accountProfile(user);
    localStorage.setItem("blink_accountSession", JSON.stringify(currentAccount));
    renderAccount();
    renderStoreDirectory();
    showPage(currentAccount.role === "vendedor" ? "admin" : "home");
    toast("Você entrou na sua conta.");
  } catch(error) {
    message.textContent = error instanceof Error
      ? error.message
      : "Não foi possível concluir a operação neste navegador.";
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = authMode === "register" ? "Criar conta" : "Entrar";
  }
}

function logoutAccount() {
  localStorage.removeItem("blink_accountSession");
  currentAccount = null;
  selectedStoreId = null;
  category = "Todas";
  authMode = "login";
  renderAccount();
  showPage("account");
  toast("Você saiu da conta.");
}

/* CATÁLOGO, AVALIAÇÕES E FAVORITOS */
function averageRating(id) {
  const list = reviews[id] || [];
  if(!list.length) {
    return products.find(p => p.id === id)?.rating || 0;
  }

  return list.reduce((sum,r) => sum + r.stars,0) / list.length;
}

function productsForStore(storeId) {
  return products.filter(product => product.storeId === storeId);
}

function getStoresWithProducts() {
  const stores = new Map([
    [DEMO_STORE_ID,{
      id:DEMO_STORE_ID,
      name:"BlinkShop",
      logo:DEFAULT_STORE_LOGO,
      color:DEFAULT_STORE_COLOR,
      description:"Catálogo de demonstração"
    }]
  ]);

  accountUsers.filter(user => user?.role === "vendedor").forEach(user => {
    const id = sellerStoreId(user);
    stores.set(id,{
      id,
      name:user.storeName || "Loja do vendedor",
      logo:normalizeStoreLogo(user.storeLogo) || DEFAULT_STORE_LOGO,
      color:normalizeStoreColor(user.storeColor),
      description:"Loja independente"
    });
  });

  if(currentAccount?.role === "vendedor" && !stores.has(currentAccount.storeId)) {
    stores.set(currentAccount.storeId,{
      id:currentAccount.storeId,
      name:currentAccount.storeName || "Loja do vendedor",
      logo:normalizeStoreLogo(currentAccount.storeLogo) || DEFAULT_STORE_LOGO,
      color:normalizeStoreColor(currentAccount.storeColor),
      description:"Loja independente"
    });
  }

  return Array.from(stores.values())
    .map(store => ({...store,count:productsForStore(store.id).length}))
    .filter(store => store.count > 0);
}

function renderStoreDirectory() {
  const stores = getStoresWithProducts();
  $("storeDirectory").innerHTML = stores.map(store => `
    <article class="store-card" style="--store-accent:${safe(store.color)}">
      <img class="store-card-logo" src="${safe(store.logo)}" alt="Logo da loja ${safe(store.name)}">
      <div class="store-card-info">
        <h3>${safe(store.name)}</h3>
        <p>${safe(store.description)}</p>
        <small>${store.count} ${store.count === 1 ? "produto" : "produtos"}</small>
      </div>
      <button class="primary" type="button" data-open-store="${safe(store.id)}">Ver loja</button>
    </article>
  `).join("") || '<div class="empty">Nenhuma loja publicou produtos ainda.</div>';
}

function showStore(storeId) {
  const store = getStoresWithProducts().find(item => item.id === storeId);
  if(!store) {
    toast("Esta loja ainda não tem produtos publicados.");
    showStores();
    return;
  }

  selectedStoreId = store.id;
  category = "Todas";
  $("storeDirectoryView").hidden = true;
  $("storeCatalogView").hidden = false;
  $("storeCatalogTitle").textContent = `Produtos da ${store.name}`;
  $("activeStoreHeader").innerHTML = `
    <img class="active-store-logo" src="${safe(store.logo)}" alt="Logo da loja ${safe(store.name)}">
    <div>
      <span class="eyebrow">LOJA</span>
      <h2>${safe(store.name)}</h2>
      <p class="muted">${store.count} ${store.count === 1 ? "produto publicado" : "produtos publicados"}</p>
    </div>
  `;
  renderCategories();
  renderProducts();
  window.scrollTo({top:0,behavior:"smooth"});
}

function showStores() {
  selectedStoreId = null;
  category = "Todas";
  $("storeCatalogView").hidden = true;
  $("storeDirectoryView").hidden = false;
  renderStoreDirectory();
  renderCategories();
  window.scrollTo({top:0,behavior:"smooth"});
}

function makeCard(p) {
  const sized = hasSizes(p);
  const isFavorite = favorites.includes(p.id);
  const mediaClass = photo(p) ? "has-img" : productVideo(p) ? "has-video" : "";

  return `
    <article class="product-card" data-product-id="${p.id}">
      <div class="product-art ${mediaClass}">
        <span>${art(p)}</span>
        <button class="favorite-button" type="button"
          aria-label="${isFavorite ? "Remover" : "Adicionar"} ${safe(p.name)} ${isFavorite ? "dos" : "aos"} favoritos"
          aria-pressed="${isFavorite}"
          onclick="toggleFavorite(${p.id})">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" fill="${isFavorite ? "currentColor" : "none"}"/></svg>
        </button>
      </div>

      <div class="product-info">
        <h3>${safe(p.name)}</h3>
        <div class="product-rating">
          ★ ${averageRating(p.id).toFixed(1)}
          · ${(reviews[p.id] || []).length} avaliações
        </div>
        ${sized ? `<small class="muted">Tamanhos ${p.sizes.map(safe).join(", ")}</small>` : ""}

        <div class="product-price">${money(p.price)}</div>

        <div class="product-actions">
          <button onclick="${sized ? `openDetail(${p.id})` : `addCart(${p.id})`}">
            ${sized ? "Escolher" : "Comprar"}
          </button>
          <button onclick="openDetail(${p.id})">Detalhes</button>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  const storeProducts = selectedStoreId ? productsForStore(selectedStoreId) : [];
  const categories = [
    "Todas",
    ...new Set(storeProducts.map(p => p.cat))
  ];

  $("categories").innerHTML = categories.map(cat => `
    <button class="${category === cat ? "active" : ""}" data-category="${safe(cat)}">
      ${safe(cat)}
    </button>
  `).join("");
}

function setCategory(value) {
  category = value;
  renderCategories();
  renderProducts();
}

function renderProducts() {
  if(!selectedStoreId) {
    $("storeCatalogView").hidden = true;
    $("storeDirectoryView").hidden = false;
    renderStoreDirectory();
    return;
  }

  if(!getStoresWithProducts().some(store => store.id === selectedStoreId)) {
    showStores();
    return;
  }

  const term = $("search").value.toLowerCase().trim();
  const sort = $("sortBy").value;

  let list = productsForStore(selectedStoreId).filter(p =>
    (category === "Todas" || p.cat === category) &&
    (p.name + " " + p.cat + " " + (p.description || "") + " " + (p.brand || ""))
      .toLowerCase().includes(term)
  );

  if(sort === "low") list.sort((a,b) => a.price - b.price);
  if(sort === "high") list.sort((a,b) => b.price - a.price);
  if(sort === "rating") list.sort((a,b) => averageRating(b.id) - averageRating(a.id));
  if(sort === "az") list.sort((a,b) => a.name.localeCompare(b.name,"pt-BR"));

  $("products").innerHTML = list.map(makeCard).join("") ||
    '<div class="empty">Nenhum produto encontrado.</div>';
}

/* CARRINHO: cada tamanho é uma linha com quantidade própria */

function addCart(id, size = null) {
  const p = products.find(x => x.id === id);
  if(!p) return;

  if(hasSizes(p) && !size) {
    openDetail(id);
    toast("Escolha um tamanho primeiro.");
    return;
  }

  const item = cart.find(x => sameLine(x, id, size));

  if(item) item.qty++;
  else cart.push({id, size:size || null, qty:1});

  save();
  updateCount();
  toast("Produto adicionado ao carrinho! 🛒");
}

function updateCount() {
  const count = cart.reduce((sum,item) => sum + item.qty,0);
  $("cartCount").textContent = count;
  $("cartCount").hidden = count === 0;
}

function toggleFavorite(id) {
  favorites = favorites.includes(id)
    ? favorites.filter(x => x !== id)
    : [...favorites,id];

  save();
  renderProducts();
  renderFavorites();
  toast("Lista de favoritos atualizada!");
}

function renderFavorites() {
  $("favoriteProducts").innerHTML =
    products.filter(p => favorites.includes(p.id))
      .map(makeCard).join("") ||
    '<div class="empty">Você ainda não adicionou favoritos.</div>';
}

/* FICHA DO PRODUTO E AVALIAÇÕES */

function inferProductBrand(product) {
  const name = product.name.toLowerCase();
  if(name.includes("redmagic")) return "RedMagic";
  if(name.includes("oakley")) return "Oakley";
  if(name.includes("knup")) return "Knup";
  if(name.includes("nike")) return "Nike";
  if(name.includes("intel")) return "Intel";
  if(name.includes("geforce")) return "NVIDIA";
  if(name.includes("iphone")) return "Apple";
  return "";
}

function inferProductColor(product) {
  if(product.color) return product.color;

  const colors = [
    ["preto", "Preto"], ["preta", "Preto"],
    ["branco", "Branco"], ["branca", "Branco"],
    ["azul", "Azul"], ["vermelho", "Vermelho"], ["vermelha", "Vermelho"],
    ["amarelo", "Amarelo"], ["amarela", "Amarelo"],
    ["dourado", "Dourado"], ["dourada", "Dourado"],
    ["cinza", "Cinza"], ["prateado", "Prateado"], ["prateada", "Prateado"]
  ];
  const name = product.name.toLowerCase();
  const found = [...new Set(colors
    .filter(([keyword]) => name.includes(keyword))
    .map(([,label]) => label))];
  return found.join(" e ");
}

function productSpecifications(product) {
  const store = getStoresWithProducts().find(item => item.id === product.storeId);
  return [
    ["Loja", store?.name || "BlinkShop"],
    ["Marca", product.brand || inferProductBrand(product) || "Não informada"],
    ["Modelo / referência", product.model || product.name],
    ["Categoria", product.cat || "Não informada"],
    ["Cor", inferProductColor(product) || "Não informada"],
    ["Material", product.material],
    ["Tecido", product.fabric],
    ["Tamanhos", hasSizes(product) ? product.sizes.join(", ") : ""],
    ["Condição", product.condition],
    ["Garantia", product.warranty]
  ].filter(([,value]) => typeof value === "string" && value.trim());
}

function openDetail(id) {
  currentProduct = products.find(p => p.id === id);
  if(!currentProduct) return;

  const p = currentProduct;
  selectedSize = hasSizes(p) ? p.sizes[0] : null;

  $("detailContent").innerHTML = `
    <div class="panel detail-product">
      <div class="detail-art ${photo(p) ? "has-img" : productVideo(p) ? "has-video" : ""}">${art(p)}</div>
      <div>
        <span class="eyebrow">${safe(p.cat)}</span>
        <h2>${safe(p.name)}</h2>
        <p class="product-rating">★ ${averageRating(id).toFixed(1)}</p>
        <div class="product-price">${money(p.price)}</div>
        <p class="muted">${safe(p.description || "Produto BlinkShop.")}</p>
        <dl class="detail-specs" aria-label="Especificações do produto">
          ${productSpecifications(p).map(([label,value]) => `
            <div class="detail-spec">
              <dt>${safe(label)}</dt>
              <dd>${safe(value)}</dd>
            </div>
          `).join("")}
        </dl>
        <div id="sizeBox"></div>
        <button class="primary" onclick="addSelected(${id})">
          Adicionar ao carrinho →
        </button>
        <button class="secondary" onclick="toggleFavorite(${id})">♡ Favoritar</button>
      </div>
    </div>
  `;

  renderSizes();
  renderReviews(id);
  showPage("detail");
}

function renderSizes() {
  const box = $("sizeBox");
  if(!box) return;

  box.innerHTML = selectedSize ? `
    <div class="size-label">Tamanho</div>
    <div class="sizes">
      ${currentProduct.sizes.map(s => `
        <button class="size-btn ${s === selectedSize ? "active" : ""}"
          type="button" data-size="${safe(s)}">${safe(s)}</button>
      `).join("")}
    </div>
  ` : "";
}

function setSize(size) {
  selectedSize = size;
  renderSizes();
}

function addSelected(id) {
  addCart(id, selectedSize);
  showPage("cart");
}

function renderReviews(id) {
  const list = reviews[id] || [];

  $("reviewList").innerHTML = list.map(review => `
    <div class="review">
      <b>${safe(review.name)}</b>
      <span class="stars">${"★".repeat(review.stars)}${"☆".repeat(5-review.stars)}</span>
      <p>${safe(review.text)}</p>
      <small class="muted">${safe(review.date)}</small>
    </div>
  `).join("") || '<p class="muted">Ainda não existem avaliações.</p>';
}

function submitReview() {
  if(!currentProduct) return;

  const text = $("reviewText").value.trim();

  if(!text) {
    toast("Escreva um comentário primeiro.");
    return;
  }

  reviews[currentProduct.id] = reviews[currentProduct.id] || [];

  reviews[currentProduct.id].unshift({
    name:$("reviewName").value.trim() || "Cliente",
    stars:Number($("reviewStars").value),
    text,
    date:new Date().toLocaleString("pt-BR")
  });

  $("reviewText").value = "";

  save();
  renderReviews(currentProduct.id);
  renderProducts();
  toast("Avaliação enviada! ⭐");
}

function cartSubtotal() {
  return cart.reduce((sum,item) => {
    const p = products.find(x => x.id === item.id);
    return sum + (p ? p.price * item.qty : 0);
  },0);
}

function renderCart() {
  $("cartProducts").innerHTML = cart.map(item => {
    const p = products.find(x => x.id === item.id);
    if(!p) return "";
    const sz = item.size || "";

    return `
      <div class="line">
        <span class="cart-item">
          ${photo(p) ? `<img class="thumb" src="${safe(photo(p))}" alt="">`
                  : productVideo(p) ? '<span class="thumb-video" aria-label="Vídeo do produto">▶</span>'
                  : `<span class="thumb-emoji">${safe(p.emoji)}</span>`}
          <span>
            <b>${safe(p.name)}</b>
            ${sz ? `<br><small>Tamanho ${safe(sz)}</small>` : ""}
            <br><small>${money(p.price)} cada</small>
          </span>
        </span>

        <span class="qty-box">
          <button class="small-btn" onclick="changeQty(${p.id},'${sz}',-1)">−</button>
          ${item.qty}
          <button class="small-btn" onclick="changeQty(${p.id},'${sz}',1)">+</button>
          <br><b>${money(p.price * item.qty)}</b>
        </span>
      </div>
    `;
  }).join("") || '<div class="empty">Seu carrinho está vazio.</div>';

  const subtotal = cartSubtotal();
  const discount = subtotal * couponRate;

  $("subtotal").textContent = money(subtotal);
  $("discount").textContent = money(discount);
  $("total").textContent = money(subtotal - discount);

  updateCount();
}

/* ENDEREÇOS, SUGESTÕES E MAPA DE ENTREGA */
function validCoordinates(lat, lng) {
  return Number.isFinite(lat) && lat >= -90 && lat <= 90 &&
    Number.isFinite(lng) && lng >= -180 && lng <= 180;
}

function clearDeliveryMarker() {
  if(deliveryMarker && deliveryMap) deliveryMap.removeLayer(deliveryMarker);
  if(deliveryRoute && deliveryMap) deliveryMap.removeLayer(deliveryRoute);
  deliveryMarker = null;
  deliveryRoute = null;
}

function setDeliveryCoordinates(lat, lng, centerMap = false) {
  if(!validCoordinates(lat, lng)) return false;

  deliveryCoordinates = {lat, lng};
  $("addressLatitude").value = lat.toFixed(5);
  $("addressLongitude").value = lng.toFixed(5);
  $("addressCoordinates").textContent =
    `Destino marcado: ${lat.toFixed(5)}, ${lng.toFixed(5)}`;

  if(deliveryMap) {
    clearDeliveryMarker();
    deliveryMarker = L.marker([lat, lng], {title:"Destino da entrega"})
      .addTo(deliveryMap)
      .bindPopup("Destino da entrega");
    deliveryRoute = L.polyline([HEADQUARTERS, [lat, lng]], {
      color:"#ff4d5a",
      weight:3,
      dashArray:"8 8"
    }).addTo(deliveryMap);

    if(centerMap) {
      deliveryMap.fitBounds([HEADQUARTERS, [lat, lng]], {
        padding:[25,25],
        maxZoom:5
      });
    }
  }

  return true;
}

function syncAddressCoordinates() {
  return;
}

function initializeAddressSearch() {
  if($("worldAddressSearch")) return;
  const addressFields = document.querySelector(".address-fields");
  if(!addressFields) return;

  const searchPanel = document.createElement("section");
  searchPanel.className = "world-address-search";
  searchPanel.innerHTML = `
    <label for="worldAddressSearch">Buscar cidade, país, CEP ou endereço</label>
    <div class="world-address-controls">
      <input id="worldAddressSearch" class="field" type="search" maxlength="180"
        autocomplete="off" placeholder="Ex.: São Paulo, Brasil ou 01001-000">
      <button id="worldAddressSearchButton" class="secondary" type="button">Buscar sugestões</button>
    </div>
    <p class="privacy-note">As sugestões vêm do <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>; o texto da busca é enviado ao serviço Photon. Confira os dados antes de salvar.</p>
    <div id="worldAddressResults" class="world-address-results" aria-live="polite"></div>
  `;
  addressFields.insertAdjacentElement("beforebegin", searchPanel);

  const input = $("worldAddressSearch");
  const button = $("worldAddressSearchButton");
  const results = $("worldAddressResults");
  input.addEventListener("input", () => {
    clearTimeout(worldSearchDebounceTimer);
    if(worldSearchController) {
      worldSearchController.abort();
      worldSearchController = null;
      button.disabled = false;
    }

    const query = input.value.trim();
    if(query.length < 3) {
      results.textContent = query
        ? "Digite pelo menos 3 caracteres para ver sugestões."
        : "";
      return;
    }

    worldSearchDebounceTimer = setTimeout(searchWorldwideAddress, 450);
  });
  button.addEventListener("click", searchWorldwideAddress);
  input.addEventListener("keydown", event => {
    if(event.key === "Enter") {
      event.preventDefault();
      const firstSuggestion = results.querySelector(".world-address-suggestion");
      if(firstSuggestion) firstSuggestion.click();
      else searchWorldwideAddress();
    }
  });
}

function worldwideAddressLabel(properties) {
  const locality = properties.city || properties.town ||
    properties.village || properties.locality || "";
  const parts = [
    properties.name,
    [properties.housenumber, properties.street].filter(Boolean).join(" "),
    properties.postcode,
    locality,
    properties.state,
    properties.country
  ].filter(Boolean);

  return [...new Set(parts)].join(", ") || "Local sem nome";
}

async function searchWorldwideAddress() {
  const input = $("worldAddressSearch");
  const button = $("worldAddressSearchButton");
  const results = $("worldAddressResults");
  const query = input.value.trim();
  if(query.length < 3) {
    results.textContent = "Digite pelo menos 3 caracteres para buscar.";
    input.focus();
    return;
  }
  if(worldSearchController) worldSearchController.abort();
  const controller = new AbortController();
  worldSearchController = controller;
  button.disabled = true;
  results.textContent = "Buscando sugestões...";
  const timeout = setTimeout(() => controller.abort(), 12000);

  try {
    const url = new URL("https://photon.komoot.io/api/");
    url.searchParams.set("q", query);
    url.searchParams.set("limit", "6");
    const response = await fetch(url.toString(), {
      signal:controller.signal,
      headers:{Accept:"application/json"}
    });
    if(!response.ok) throw new Error(`Busca de endereços falhou (${response.status}).`);

    const data = await response.json();
    if(worldSearchController !== controller) return;
    const features = Array.isArray(data.features) ? data.features : [];
    if(!features.length) {
      results.textContent = "Nenhum resultado encontrado. Tente incluir cidade e país.";
      return;
    }

    const list = document.createElement("div");
    list.className = "world-address-results-list";
    features.forEach(feature => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "world-address-suggestion";
      item.textContent = worldwideAddressLabel(feature.properties || {});
      item.addEventListener("click", () => selectWorldwideAddress(feature));
      list.append(item);
    });
    results.replaceChildren(list);
  } catch(error) {
    if(controller.signal.aborted && worldSearchController !== controller) return;
    console.error("Não foi possível pesquisar o endereço.", error);
    results.textContent = error.name === "AbortError"
      ? "A busca demorou demais. Tente novamente ou preencha o endereço manualmente."
      : "Busca indisponível. Tente novamente ou preencha o endereço manualmente.";
  } finally {
    clearTimeout(timeout);
    if(worldSearchController === controller) {
      worldSearchController = null;
      button.disabled = false;
    }
  }
}

function selectWorldwideAddress(feature) {
  const properties = feature.properties || {};
  const fields = {
    addressStreet:properties.street,
    addressNumber:properties.housenumber,
    addressDistrict:properties.district || properties.suburb ||
      properties.neighbourhood || properties.city_district || properties.county,
    addressCity:properties.city || properties.town || properties.village ||
      properties.locality || properties.municipality,
    addressRegion:properties.state || properties.region,
    addressPostalCode:properties.postcode,
    addressCountry:properties.country
  };
  Object.entries(fields).forEach(([id, value]) => {
    if(typeof value === "string" && value.trim()) {
      $(id).value = value.trim();
    }
  });

  const savedAddressSelect = $("savedAddressSelect");
  if(savedAddressSelect) savedAddressSelect.value = "";
  $("worldAddressSearch").value = worldwideAddressLabel(properties);
  $("worldAddressResults").textContent =
    "Sugestão selecionada. Confira os dados e complete os campos que faltam.";
  $("addressRecipient").focus();
}

function initializeDeliveryMap() {
  return;
}

function renderSavedAddresses(selectedId = null) {
  const select = $("savedAddressSelect");
  if(!select) return;

  const count = $("savedAddressCount");
  if(count) {
    count.textContent = `${addresses.length} endereço${addresses.length === 1 ? "" : "s"} salvo${addresses.length === 1 ? "" : "s"} — sem limite fixo`;
  }

  select.innerHTML = '<option value="">Preencher um novo endereço</option>' +
    addresses.map(address => `
      <option value="${safe(address.id)}">
        ${safe(address.label || address.recipient)} — ${safe(address.city)}, ${safe(address.country)}
      </option>
    `).join("");

  const preferredId = selectedId === null
    ? (addresses.length ? addresses[0].id : "")
    : selectedId;
  select.value = String(preferredId);
}

function useSavedAddress(id) {
  const address = addresses.find(item => String(item.id) === String(id));
  if(!address) {
    newAddress();
    return;
  }

  $("addressRecipient").value = address.recipient || "";
  $("addressLabel").value = address.label || "";
  $("addressStreet").value = address.street || "";
  $("addressNumber").value = address.number || "";
  $("addressComplement").value = address.complement || "";
  $("addressDistrict").value = address.district || "";
  $("addressCity").value = address.city || "";
  $("addressRegion").value = address.region || "";
  $("addressPostalCode").value = address.postalCode || "";
  $("addressCountry").value = address.country || "";
  $("postalCodeStatus").textContent = "";
}

function newAddress() {
  const select = $("savedAddressSelect");
  if(select) select.value = "";

  [
    "addressRecipient","addressLabel","addressStreet","addressNumber",
    "addressComplement","addressDistrict","addressCity","addressRegion",
    "addressPostalCode","addressCountry"
  ].forEach(id => {
    const field = $(id);
    field.value = "";
  });
  $("postalCodeStatus").textContent = "";
}

function readAddressForm() {
  const address = {
    recipient:$("addressRecipient").value.trim(),
    label:$("addressLabel").value.trim(),
    street:$("addressStreet").value.trim(),
    number:$("addressNumber").value.trim(),
    complement:$("addressComplement").value.trim(),
    district:$("addressDistrict").value.trim(),
    city:$("addressCity").value.trim(),
    region:$("addressRegion").value.trim(),
    postalCode:$("addressPostalCode").value.trim(),
    country:$("addressCountry").value.trim()
  };

  const required = [
    address.recipient,address.street,address.number,address.district,
    address.city,address.region,address.postalCode,address.country
  ];

  if(required.some(value => !value)) {
    return null;
  }

  return address;
}

function storeAddress(address, selectedId = "") {
  const existing = addresses.find(item => String(item.id) === String(selectedId));
  if(existing) {
    Object.assign(existing, address);
    save();
    return existing;
  }

  address.id = Date.now() + Math.random();
  addresses.unshift(address);
  save();
  return address;
}

function saveAddress() {
  const address = readAddressForm();
  if(!address) {
    toast("Preencha os dados obrigatórios do endereço.");
    return;
  }

  const saved = storeAddress(address, $("savedAddressSelect").value);
  renderSavedAddresses(saved.id);
  toast("Endereço salvo neste navegador.");
}

async function lookupBrazilianPostalCode() {
  const postalCodeInput = $("addressPostalCode");
  const button = $("lookupPostalCode");
  const status = $("postalCodeStatus");
  const postalCode = postalCodeInput.value.replace(/\D/g, "");
  const country = $("addressCountry").value.trim().toLocaleLowerCase("pt-BR");

  if(country && country !== "brasil" && country !== "brazil") {
    status.textContent =
      "A busca por CEP está disponível para endereços no Brasil. Para outros países, preencha os campos manualmente.";
    return;
  }
  if(postalCode.length !== 8) {
    status.textContent = "Digite um CEP brasileiro válido com 8 números.";
    postalCodeInput.focus();
    return;
  }

  button.disabled = true;
  status.textContent = "Buscando endereço...";
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(
      `https://viacep.com.br/ws/${postalCode}/json/`,
      {signal:controller.signal, headers:{Accept:"application/json"}}
    );
    if(!response.ok) {
      throw new Error(`Consulta de CEP falhou (${response.status}).`);
    }

    const data = await response.json();
    if(data.erro) {
      status.textContent = "CEP não encontrado. Confira o número ou preencha o endereço manualmente.";
      return;
    }

    const fields = {
      addressStreet:data.logradouro,
      addressDistrict:data.bairro,
      addressCity:data.localidade,
      addressRegion:data.uf,
      addressCountry:"Brasil"
    };
    Object.entries(fields).forEach(([id, value]) => {
      if(typeof value === "string" && value.trim()) {
        $(id).value = value.trim();
      }
    });
    postalCodeInput.value = data.cep || `${postalCode.slice(0,5)}-${postalCode.slice(5)}`;
    status.textContent =
      "Endereço encontrado. Confira os dados e complete o nome, número e complemento.";
  } catch(error) {
    console.error("Não foi possível consultar o CEP.", error);
    status.textContent = error.name === "AbortError"
      ? "A busca demorou demais. Tente novamente ou preencha o endereço manualmente."
      : "Consulta indisponível. Tente novamente ou preencha o endereço manualmente.";
  } finally {
    clearTimeout(timeout);
    button.disabled = false;
  }
}

function changeQty(id, size, amount) {
  const item = cart.find(x => sameLine(x, id, size));
  if(!item) return;

  item.qty += amount;

  if(item.qty <= 0) {
    cart = cart.filter(x => x !== item);
  }

  save();
  renderCart();
}

function applyCoupon() {
  const code = $("coupon").value.trim().toUpperCase();

  const coupons = {
    BEMVINDO10:0.10,
    BLINK20:0.20
  };

  if(coupons[code] !== undefined) {
    couponRate = coupons[code];
    $("couponMessage").textContent =
      `Cupom aplicado: ${couponRate * 100}% de desconto!`;
    toast("Cupom aplicado! 🎉");
  } else {
    couponRate = 0;
    $("couponMessage").textContent = "Cupom inválido.";
  }

  renderCart();
}

function checkout() {
  if(!cart.length) {
    toast("Seu carrinho está vazio.");
    return;
  }

  const addressValues = readAddressForm();
  if(!addressValues) {
    toast("Preencha os dados obrigatórios do endereço.");
    return;
  }

  const address = storeAddress(addressValues, $("savedAddressSelect").value);
  renderSavedAddresses(address.id);

  const total = cartSubtotal() * (1 - couponRate);
  const id = Date.now();
  const createdAt = new Date();

  const items = cart.map(i => {
    const p = products.find(x => x.id === i.id);
    return p ? {name:p.name, size:i.size, qty:i.qty} : null;
  }).filter(Boolean);

  orders.unshift({
    id,
    date:createdAt.toLocaleString("pt-BR"),
    total,
    status:TRACKING_STEPS[0],
    items,
    address:{...address},
    trackingStep:0,
    trackingHistory:[{
      status:TRACKING_STEPS[0],
      date:createdAt.toLocaleString("pt-BR")
    }]
  });

  cart = [];
  couponRate = 0;
  activeTrackingOrderId = String(id);

  addNotification(
    "Pedido confirmado",
    `Seu pedido #${id} foi registrado na demonstração.`
  );

  save();
  updateCount();
  toast("Pedido registrado com sucesso!");
  showPage("orders");
}

/* PEDIDOS E ACOMPANHAMENTO DEMONSTRATIVO */
function getTrackingStep(order) {
  if(!Number.isInteger(order.trackingStep)) return 0;
  return Math.max(0, Math.min(order.trackingStep, TRACKING_STEPS.length - 1));
}

function destroyTrackingMap() {
  if(trackingMap) {
    trackingMap.remove();
    trackingMap = null;
  }
}

function initializeTrackingMap(order, step) {
  const container = $("orderTrackingMap");
  if(!container) return;

  if(typeof L === "undefined") {
    container.innerHTML =
      '<p class="map-error">O mapa não carregou. Verifique sua conexão para visualizar a rota.</p>';
    return;
  }

  const destination = [Number(order.address.lat), Number(order.address.lng)];
  trackingMap = L.map(container, {scrollWheelZoom:false, worldCopyJump:true});
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom:19,
    attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(trackingMap);
  L.polyline([HEADQUARTERS, destination], {
    color:"#ff4d5a",
    weight:4,
    dashArray:"8 8"
  }).addTo(trackingMap);
  L.marker(HEADQUARTERS, {title:"Origem BlinkShop - Brasil"})
    .addTo(trackingMap)
    .bindPopup("Origem BlinkShop - Brasil (localização demonstrativa)");
  L.marker(destination, {title:"Destino da entrega"})
    .addTo(trackingMap)
    .bindPopup("Destino da entrega");

  const progress = step / (TRACKING_STEPS.length - 1);
  const currentPosition = [
    HEADQUARTERS[0] + (destination[0] - HEADQUARTERS[0]) * progress,
    HEADQUARTERS[1] + (destination[1] - HEADQUARTERS[1]) * progress
  ];
  L.circleMarker(currentPosition, {
    radius:9,
    color:"#fff",
    weight:2,
    fillColor:"#38d9a2",
    fillOpacity:1
  }).addTo(trackingMap).bindPopup(TRACKING_STEPS[step]);

  trackingMap.fitBounds([HEADQUARTERS, destination], {
    padding:[30,30],
    maxZoom:5
  });
}

function showOrderTracking(orderId) {
  const order = orders.find(item => String(item.id) === String(orderId));
  if(!order) {
    toast("Pedido não encontrado.");
    return;
  }

  activeTrackingOrderId = String(order.id);
  destroyTrackingMap();

  const step = getTrackingStep(order);
  const address = order.address;
  const hasDestination = address &&
    validCoordinates(Number(address.lat), Number(address.lng));
  const addressText = address
    ? `${address.street} ${address.number}, ${address.city}, ${address.country}`
    : "Endereço não disponível para este pedido.";

  $("trackingContent").innerHTML = `
    <div class="panel tracking-panel">
      <span class="eyebrow">RASTREAMENTO DEMONSTRATIVO</span>
      <h3>Pedido #${safe(order.id)} — ${safe(order.status || TRACKING_STEPS[step])}</h3>
      <p class="muted">${safe(addressText)}</p>
      ${hasDestination
        ? '<div id="orderTrackingMap" class="tracking-map" aria-label="Mapa da rota do pedido"></div>'
        : '<div class="notice">A rota visual não está disponível para endereços preenchidos manualmente. O status do pedido continua sendo simulado normalmente.</div>'}
      <ol class="tracking-steps">
        ${TRACKING_STEPS.map((status, index) => `
          <li class="tracking-stage ${index <= step ? "done" : ""} ${index === step ? "current" : ""}">
            ${index + 1}. ${safe(status)}
          </li>
        `).join("")}
      </ol>
      <div class="tracking-actions">
        ${step < TRACKING_STEPS.length - 1
          ? `<button class="primary" onclick="advanceTracking('${safe(order.id)}')">Avançar etapa (simulação)</button>`
          : ""}
        <p class="muted">O status é simulado neste navegador e não consulta transportadoras.</p>
      </div>
    </div>
  `;

  if(hasDestination) initializeTrackingMap(order, step);
}

function advanceTracking(orderId) {
  const order = orders.find(item => String(item.id) === String(orderId));
  if(!order || !order.address) {
    toast("Este pedido não possui dados de rastreamento.");
    return;
  }

  const step = getTrackingStep(order);
  if(step >= TRACKING_STEPS.length - 1) {
    toast("Este pedido já foi entregue.");
    return;
  }

  order.trackingStep = step + 1;
  order.status = TRACKING_STEPS[order.trackingStep];
  order.trackingHistory = Array.isArray(order.trackingHistory)
    ? order.trackingHistory
    : [];
  order.trackingHistory.push({
    status:order.status,
    date:new Date().toLocaleString("pt-BR")
  });

  save();
  renderOrders();
  showOrderTracking(order.id);
  toast("Etapa de rastreamento atualizada.");
}

function renderOrders() {
  $("orderList").innerHTML = orders.map(order => `
    <div class="line">
      <span>
        <b>Pedido #${order.id}</b><br>
        <small class="muted">${safe(order.date)}</small>
        <span class="order-items">
          ${(order.items || []).map(i =>
            `${i.qty}× ${safe(i.name)}${i.size ? ` (tamanho ${safe(i.size)})` : ""}`
          ).join("<br>")}
        </span>
      </span>
      <span class="order-actions">
        <span>
        <b>${money(order.total)}</b><br>
        <small style="color:var(--green)">${safe(order.status || TRACKING_STEPS[getTrackingStep(order)])}</small>
        ${order.address ? `<br><small class="muted">${safe(order.address.city)}, ${safe(order.address.country)}</small>` : ""}
        </span>
        <button class="small-btn" onclick="showOrderTracking('${safe(order.id)}')">Acompanhar</button>
      </span>
    </div>
  `).join("") || '<div class="empty">Nenhuma compra realizada.</div>';
}

/* PAINEL DO VENDEDOR: EDIÇÃO LOCAL DO CATÁLOGO */

const PRODUCT_CHOICE_FIELDS = [
  ["productBrand","productBrandCustom"],
  ["productModel","productModelCustom"],
  ["productColor","productColorCustom"],
  ["productMaterial","productMaterialCustom"],
  ["productFabric","productFabricCustom"],
  ["productCondition","productConditionCustom"],
  ["productWarranty","productWarrantyCustom"]
];

function updateProductCategoryField() {
  const isCustom = $("productCategory").value === "__other";
  $("customProductCategoryRow").hidden = !isCustom;
  $("productCustomCategory").required = isCustom;
  if(!isCustom) $("productCustomCategory").value = "";
}

function updateProductChoiceField(selectId,customInputId) {
  const isCustom = $(selectId).value === "__other";
  $(customInputId).hidden = !isCustom;
  if(!isCustom) $(customInputId).value = "";
}

function getProductChoiceValue(selectId,customInputId) {
  return $(selectId).value === "__other"
    ? $(customInputId).value.trim()
    : $(selectId).value.trim();
}

function setProductChoiceValue(selectId,customInputId,value) {
  const select = $(selectId);
  const matchingOption = Array.from(select.options)
    .some(option => option.value === value && option.value !== "__other");
  select.value = !value ? "" : matchingOption ? value : "__other";
  $(customInputId).value = value && !matchingOption ? value : "";
  updateProductChoiceField(selectId,customInputId);
}

function updateProductSizesField() {
  const isCustom = $("productSizesPreset").value === "__other";
  $("productSizes").hidden = !isCustom;
  if(!isCustom) $("productSizes").value = "";
}

function setProductSizesValue(sizes) {
  const value = Array.isArray(sizes) ? sizes.join(", ") : "";
  const preset = Array.from($("productSizesPreset").options)
    .some(option => option.value === value && option.value !== "__other");
  $("productSizesPreset").value = !value ? "" : preset ? value : "__other";
  $("productSizes").value = preset ? "" : value;
  updateProductSizesField();
}

async function saveProduct() {
  if(currentAccount?.role !== "vendedor") {
    toast("Somente uma conta de vendedor pode publicar produtos.");
    return;
  }
  if(productMediaValidationPending) {
    $("productFormMessage").textContent = "Aguarde a validação da duração do vídeo.";
    $("productFormMessage").classList.remove("error");
    toast("Aguarde a validação do vídeo.");
    return;
  }

  const name = $("productName").value.trim();
  const price = Number($("productPrice").value);
  const emoji = $("productEmoji").value.trim() || "🛍️";
  const selectedCategory = $("productCategory").value.trim();
  const cat = selectedCategory === "__other"
    ? $("productCustomCategory").value.trim()
    : selectedCategory || "Outros";
  const description = $("productDescription").value.trim();
  const brand = getProductChoiceValue("productBrand","productBrandCustom");
  const model = getProductChoiceValue("productModel","productModelCustom");
  const color = getProductChoiceValue("productColor","productColorCustom");
  const material = getProductChoiceValue("productMaterial","productMaterialCustom");
  const fabric = getProductChoiceValue("productFabric","productFabricCustom");
  const condition = getProductChoiceValue("productCondition","productConditionCustom");
  const warranty = getProductChoiceValue("productWarranty","productWarrantyCustom");
  const sizesValue = $("productSizesPreset").value === "__other"
    ? $("productSizes").value
    : $("productSizesPreset").value;
  const sizes = [...new Set(sizesValue.split(",").map(size => size.trim()).filter(Boolean))];

  if(!name || !Number.isFinite(price) || price <= 0) {
    $("productFormMessage").textContent = "Preencha o nome e um preço maior que zero.";
    $("productFormMessage").classList.add("error");
    toast("Preencha nome e preço corretamente.");
    return;
  }
  if(selectedCategory === "__other" && !cat) {
    $("productFormMessage").textContent = "Informe o nome da nova categoria.";
    $("productFormMessage").classList.add("error");
    toast("Informe o nome da categoria.");
    return;
  }

  const existingProduct = editingId !== null
    ? products.find(product => product.id === editingId && product.storeId === currentAccount.storeId)
    : null;
  if(editingId !== null && !existingProduct) {
    $("productFormMessage").textContent = "O produto que você está editando não foi encontrado.";
    $("productFormMessage").classList.add("error");
    toast("Não foi possível encontrar esse produto.");
    return;
  }

  const previousProducts = products.map(product => ({
    ...product,
    sizes:Array.isArray(product.sizes) ? [...product.sizes] : product.sizes
  }));
  const previousNotifications = [...notifications];
  const previousMediaId = existingProduct?.mediaId || "";
  let newMediaId = "";
  let newMediaUrl = "";
  const saveButton = $("saveProductButton");
  saveButton.disabled = true;
  $("productFormMessage").textContent = "Salvando produto...";
  $("productFormMessage").classList.remove("error");

  try {
    if(pendingProductMedia) {
      newMediaId = `product-${Date.now()}-${Math.random().toString(36).slice(2)}`;
      await storeProductMedia({
        id:newMediaId,
        blob:new Blob([pendingProductMedia.file],{type:pendingProductMedia.mimeType}),
        mimeType:pendingProductMedia.mimeType,
        name:pendingProductMedia.file.name
      });
      newMediaUrl = URL.createObjectURL(pendingProductMedia.file);
    }

    const productValues = {
      name,price,emoji,cat,description,brand,model,color,material,fabric,condition,warranty,sizes
    };
    if(newMediaId) {
      Object.assign(productValues,{
        mediaId:newMediaId,
        mediaType:pendingProductMedia.kind,
        mediaName:pendingProductMedia.file.name
      });
    }

    if(existingProduct) {
      Object.assign(existingProduct,productValues);
      if(removeProductMediaOnSave && !newMediaId) {
        delete existingProduct.mediaId;
        delete existingProduct.mediaType;
        delete existingProduct.mediaName;
      }
    } else {
      products.push({
        id:Date.now(),
        storeId:currentAccount.storeId,
        ...productValues,
        rating:5
      });
      notifications.unshift({
        id:Date.now() + Math.random(),
        title:"Novo produto",
        text:`${name} foi adicionado ao catálogo.`,
        date:new Date().toLocaleString("pt-BR"),
        read:false
      });
    }

    save();
  } catch(error) {
    products = previousProducts;
    notifications = previousNotifications;
    if(newMediaId) {
      if(newMediaUrl) URL.revokeObjectURL(newMediaUrl);
      try {
        await deleteStoredProductMedia(newMediaId);
      } catch(cleanupError) {
        console.error("Não foi possível limpar a mídia não publicada.",cleanupError);
      }
    }
    $("productFormMessage").textContent = error.message || "Não foi possível salvar o produto.";
    $("productFormMessage").classList.add("error");
    toast("Não foi possível salvar o produto.");
    saveButton.disabled = false;
    return;
  }

  if(newMediaId) productMediaUrls.set(newMediaId,newMediaUrl);
  updateNotificationCount();
  let cleanupWarning = "";
  if(previousMediaId && previousMediaId !== newMediaId &&
    (newMediaId || removeProductMediaOnSave)) {
    const previousUrl = productMediaUrls.get(previousMediaId);
    if(previousUrl) URL.revokeObjectURL(previousUrl);
    productMediaUrls.delete(previousMediaId);
    try {
      await deleteStoredProductMedia(previousMediaId);
    } catch(error) {
      console.error("Não foi possível remover a mídia substituída.",error);
      cleanupWarning = "Produto salvo, mas não foi possível apagar a mídia anterior.";
    }
  }

  saveButton.disabled = false;
  resetProductForm();
  renderCategories();
  renderProducts();
  renderStoreDirectory();
  renderAdmin();
  if(cleanupWarning) {
    $("productFormMessage").textContent = cleanupWarning;
    $("productFormMessage").classList.add("error");
    toast(cleanupWarning);
  } else {
    toast("Produto salvo!");
  }
}

function editProduct(id) {
  if(currentAccount?.role !== "vendedor") return;
  const p = products.find(x => x.id === id && x.storeId === currentAccount.storeId);
  if(!p) return;

  resetProductForm();
  editingId = id;

  $("productName").value = p.name;
  $("productPrice").value = p.price;
  $("productEmoji").value = p.emoji;
  const hasPresetCategory = Array.from($("productCategory").options)
    .some(option => option.value === p.cat && option.value !== "__other");
  $("productCategory").value = hasPresetCategory ? p.cat : "__other";
  $("productCustomCategory").value = hasPresetCategory ? "" : p.cat;
  updateProductCategoryField();
  $("productDescription").value = p.description || "";
  setProductChoiceValue("productBrand","productBrandCustom",p.brand || "");
  setProductChoiceValue("productModel","productModelCustom",p.model || "");
  setProductChoiceValue("productColor","productColorCustom",p.color || "");
  setProductChoiceValue("productMaterial","productMaterialCustom",p.material || "");
  setProductChoiceValue("productFabric","productFabricCustom",p.fabric || "");
  setProductChoiceValue("productCondition","productConditionCustom",p.condition || "");
  setProductChoiceValue("productWarranty","productWarrantyCustom",p.warranty || "");
  setProductSizesValue(p.sizes);
  $("formTitle").textContent = "Editar produto";
  $("productMedia").value = "";
  showExistingProductMedia();

  window.scrollTo({top:0,behavior:"smooth"});
}

function resetProductForm() {
  editingId = null;
  productMediaValidationToken++;
  productMediaValidationPending = false;
  if(pendingProductMediaPreviewUrl) URL.revokeObjectURL(pendingProductMediaPreviewUrl);
  pendingProductMediaPreviewUrl = "";
  pendingProductMedia = null;
  removeProductMediaOnSave = false;

  [
    "productName","productPrice","productEmoji","productCategory","productCustomCategory",
    "productDescription","productBrand","productBrandCustom","productModel","productModelCustom",
    "productColor","productColorCustom","productMaterial","productMaterialCustom",
    "productFabric","productFabricCustom","productCondition","productConditionCustom",
    "productWarranty","productWarrantyCustom","productSizesPreset","productSizes"
  ].forEach(id => $(id).value = "");

  PRODUCT_CHOICE_FIELDS.forEach(([selectId,customInputId]) =>
    updateProductChoiceField(selectId,customInputId)
  );
  updateProductSizesField();
  $("productMedia").value = "";
  clearProductMediaPreview();
  setProductMediaMessage("Escolha uma foto ou vídeo do computador ou celular.");
  $("productFormMessage").textContent = "";
  $("productFormMessage").classList.remove("error");
  updateProductCategoryField();
  $("formTitle").textContent = "Adicionar produto";
}

async function deleteProduct(id) {
  if(currentAccount?.role !== "vendedor") {
    toast("Somente uma conta de vendedor pode remover produtos.");
    return;
  }
  if(!confirm("Deseja remover este produto?")) return;

  const product = products.find(item => item.id === id && item.storeId === currentAccount.storeId);
  if(!product) {
    toast("Este produto não pertence à sua loja.");
    return;
  }
  products = products.filter(p => p.id !== id);
  favorites = favorites.filter(x => x !== id);
  cart = cart.filter(x => x.id !== id);

  save();
  renderCategories();
  renderProducts();
  renderStoreDirectory();
  renderAdmin();
  updateCount();

  if(product?.mediaId) {
    const mediaUrl = productMediaUrls.get(product.mediaId);
    if(mediaUrl) URL.revokeObjectURL(mediaUrl);
    productMediaUrls.delete(product.mediaId);
    try {
      await deleteStoredProductMedia(product.mediaId);
    } catch(error) {
      console.error("Não foi possível remover a mídia do produto excluído.",error);
      toast("Produto removido, mas não foi possível apagar a mídia salva.");
      return;
    }
  }

  toast("Produto removido.");
}

function renderAdmin() {
  const sellerProducts = currentAccount?.role === "vendedor"
    ? productsForStore(currentAccount.storeId)
    : [];
  $("statProducts").textContent = sellerProducts.length;
  $("statOrders").textContent = orders.length;
  $("statFavorites").textContent = favorites.length;

  $("adminProducts").innerHTML = sellerProducts.map(p => `
    <div class="line">
      <span>${safe(p.emoji)} <b>${safe(p.name)}</b><br>
        <small class="muted">${money(p.price)}</small>
      </span>
      <span>
        <button class="small-btn" onclick="openDetail(${p.id})">Ver detalhes</button>
        <button class="small-btn" onclick="editProduct(${p.id})">Editar</button>
        <button class="small-btn danger" onclick="deleteProduct(${p.id})">Excluir</button>
      </span>
    </div>
  `).join("") || '<div class="empty">Sua loja ainda não tem produtos. Preencha o formulário acima para publicar o primeiro.</div>';
}

/* NOTIFICAÇÕES */

function addNotification(title,text) {
  notifications.unshift({
    id:Date.now() + Math.random(),
    title,text,
    date:new Date().toLocaleString("pt-BR"),
    read:false
  });

  save();
  updateNotificationCount();
}

function updateNotificationCount() {
  const count = notifications.filter(n => !n.read).length;
  $("notificationCount").textContent = count;
  $("notificationCount").hidden = count === 0;
}

function renderNotifications() {
  $("notificationList").innerHTML = notifications.map(n => `
    <div class="line">
      <span>
        <b>${n.read ? "" : "🔴 "}${safe(n.title)}</b><br>
        <small>${safe(n.text)}</small><br>
        <small class="muted">${safe(n.date)}</small>
      </span>
      <button class="small-btn" onclick="readNotification('${n.id}')">
        ${n.read ? "Lida" : "Marcar lida"}
      </button>
    </div>
  `).join("") || '<div class="empty">Nenhuma notificação.</div>';

  updateNotificationCount();
}

function readNotification(id) {
  const n = notifications.find(x => String(x.id) === String(id));
  if(n) n.read = true;

  save();
  renderNotifications();
}

function markAllRead() {
  notifications.forEach(n => n.read = true);
  save();
  renderNotifications();
}

function clearNotifications() {
  notifications = [];
  save();
  renderNotifications();
}

/* CHAT AUTOMÁTICO DE DEMONSTRAÇÃO */

function renderChat() {
  $("chatContacts").innerHTML = Object.keys(chats).map(name => `
    <button class="chat-contact ${activeChat === name ? "active" : ""}"
      onclick="selectChat('${safe(name)}')">
      <span class="chat-contact-avatar">${name === "Suporte" ? "?" : "B"}</span>
      <span class="chat-contact-copy">
        <b>${safe(name === "Loja BlinkShop" ? "Atendimento" : name)}</b>
        <small>${safe((chats[name] || []).slice(-1)[0]?.text || "Inicie uma conversa")}</small>
      </span>
    </button>
  `).join("");

  $("chatTitle").textContent = activeChat === "Loja BlinkShop" ? "Atendimento BlinkShop" : "Suporte BlinkShop";
  $("chatSubtitle").textContent = activeChat === "Loja BlinkShop"
    ? "Assistente virtual · respostas automáticas"
    : "Central de ajuda · respostas automáticas";

  $("chatMessages").innerHTML = (chats[activeChat] || []).map(m => `
    <div class="message ${m.mine ? "mine" : ""}">
      ${m.mine ? "" : '<b class="message-sender">BlinkShop</b>'}
      <span>${safe(m.text)}</span>
      <small>${safe(m.date)}</small>
    </div>
  `).join("") + (typingChats.has(activeChat)
    ? '<div class="message typing-message" aria-label="Assistente digitando"><b class="message-sender">BlinkShop</b><span class="typing-dots"><i></i><i></i><i></i></span></div>'
    : "");

  $("chatMessages").scrollTop = $("chatMessages").scrollHeight;
}

function selectChat(name) {
  activeChat = name;
  renderChat();
}

function sendMessage() {
  const text = $("chatInput").value.trim();
  if(!text) return;

  sendChatText(text);
  $("chatInput").value = "";
  $("chatInput").focus();
}

function sendQuickMessage(text) {
  const input = $("chatInput");
  if(input) input.value = text;
  sendMessage();
}

function sendChatText(text) {
  if(!Array.isArray(chats[activeChat])) chats[activeChat] = [];
  chats[activeChat].push({
    text,
    mine:true,
    date:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})
  });

  const conversation = activeChat;
  typingChats.set(conversation, (typingChats.get(conversation) || 0) + 1);
  save();
  renderChat();

  window.setTimeout(() => {
    const pendingReplies = (typingChats.get(conversation) || 1) - 1;
    if(pendingReplies > 0) typingChats.set(conversation, pendingReplies);
    else typingChats.delete(conversation);
    if(!Array.isArray(chats[conversation])) chats[conversation] = [];
    chats[conversation].push({
      text:getSupportReply(text),
      mine:false,
      date:new Date().toLocaleTimeString("pt-BR",{hour:"2-digit",minute:"2-digit"})
    });
    save();
    if(activeChat === conversation) renderChat();
  }, 650);
}

function getSupportReply(message) {
  const text = message.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
  const includesAny = (...terms) => terms.some(term => text.includes(term));

  if(includesAny("atendente","humano","pessoa real","falar com alguem")) {
    return "Este protótipo não tem atendente ao vivo nem envia mensagens para a equipe. Posso responder dúvidas comuns aqui; para atendimento real, será necessário conectar um canal de suporte da loja.";
  }

  if(includesAny("pedido","rastreio","rastreamento","compra")) {
    const order = orders[0];
    if(!order) {
      return "Ainda não encontrei pedidos neste navegador. Depois de finalizar uma compra demonstrativa, você pode consultar o status na seção “Pedidos”.";
    }
    return `Seu pedido mais recente é #${order.id} e está com o status “${order.status || "Pedido confirmado"}”. Abra “Pedidos” no menu para ver os itens e o acompanhamento demonstrativo.`;
  }

  if(includesAny("entrega","frete","prazo","endereco")) {
    return "Na demonstração, informe o endereço no carrinho antes de finalizar. O acompanhamento e as etapas de entrega são simulados; o app não consulta transportadoras nem calcula um prazo real.";
  }

  if(includesAny("troca","devolucao","reembolso","cancelar","cancelamento")) {
    return "Este catálogo é uma demonstração e não processa trocas, devoluções ou reembolsos reais. Para uma loja publicada, conecte esta opção à política e ao canal oficial de atendimento.";
  }

  if(includesAny("cupom","cupons","desconto","promocao","pix","pagamento","cartao")) {
    return "Você pode testar os cupons BEMVINDO10 (10%) e BLINK20 (20%) no carrinho. O checkout é demonstrativo: nenhum pagamento é processado.";
  }

  if(includesAny("produto","catalogo","tamanho","estoque","preco")) {
    return "Use a busca e as categorias da página inicial para encontrar produtos. Abra “Ver” para conferir a descrição e, quando houver, escolha o tamanho antes de adicionar ao carrinho.";
  }

  if(includesAny("ola","oi","bom dia","boa tarde","boa noite","obrigado","obrigada")) {
    return "Olá! 😊 Estou aqui para ajudar. Você pode perguntar sobre pedidos, entrega, produtos, cupons ou troca.";
  }

  return "Entendi. Posso ajudar com pedidos e rastreamento demonstrativo, entrega, produtos e tamanhos, cupons ou trocas. Qual desses assuntos você quer consultar?";
}

/* INICIALIZAÇÃO: EVENTOS E PRIMEIRA RENDERIZAÇÃO */

$("search").addEventListener("input",renderProducts);
$("authStoreLogo").addEventListener("change",handleSellerLogoChange);
$("productMedia").addEventListener("change",handleProductMediaChange);
$("productCategory").addEventListener("change",updateProductCategoryField);
$("storeDirectory").addEventListener("click",event => {
  const button = event.target.closest("[data-open-store]");
  if(button) showStore(button.dataset.openStore);
});
PRODUCT_CHOICE_FIELDS.forEach(([selectId,customInputId]) => {
  $(selectId).addEventListener("change",() =>
    updateProductChoiceField(selectId,customInputId)
  );
});
$("productSizesPreset").addEventListener("change",updateProductSizesField);

$("chatInput").addEventListener("keydown",event => {
  if(event.key === "Enter") sendMessage();
});

save();
renderCategories();
renderStoreDirectory();
renderProducts();
updateCount();
updateNotificationCount();
renderAccount();
showPage(currentAccount
  ? currentAccount.role === "vendedor" ? "admin" : "home"
  : "account");
restoreProductMedia().catch(error => {
  console.error("Não foi possível carregar as mídias dos produtos.",error);
  toast("Não foi possível carregar algumas mídias salvas.");
});