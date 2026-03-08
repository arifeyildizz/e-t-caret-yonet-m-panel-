//LOCALSTORAGE + LİSTELEME
const form = document.getElementById("addProductForm");
const productList = document.querySelector(".product-list");

const STORAGE_KEY = "products";

let editMode = false;
let editID = null;

// ======================
// STORAGE
// ======================

function getProducts() {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function generateID() {
  return crypto.randomUUID();
}

// ======================
// RENDER
// ======================

function renderProducts() {
  const products = getProducts();
  productList.innerHTML = "";

  products.forEach(product => {
    productList.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" width="100%" height="150" style="object-fit:cover;">
        <h4>${product.name}</h4>
        <p>Fiyat: ${product.price} ₺</p>
        <p>Stok: ${product.stock}</p>
        <p>Kategori: ${product.category}</p>
        
        <button onclick="editProduct('${product.id}')">Düzenle</button>
        <button onclick="deleteProduct('${product.id}')" style="background:red;margin-left:5px;">
          Sil
        </button>
      </div>
    `;
  });
}

// ======================
// ======================
// DÜZENLEME
// ======================

function editProduct(id) {
  const products = getProducts();
  const product = products.find(p => p.id === id);

  document.getElementById("name").value = product.name;
  document.getElementById("price").value = product.price;
  document.getElementById("stock").value = product.stock;
  document.getElementById("category").value = product.category;
  document.getElementById("image").value = product.image;

  editMode = true;
  editID = id;
}

// ======================
// FORM SUBMIT
// ======================

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let products = getProducts();

  if (editMode) {
    // Güncelleme
    products = products.map(product => {
      if (product.id === editID) {
        return {
          ...product,
          name: name.value,
          price: price.value,
          stock: stock.value,
          category: category.value,
          image: image.value
        };
      }
      return product;
    });

    editMode = false;
    editID = null;

  } else {
    // Yeni ürün
    const newProduct = {
      id: generateID(),
      name: name.value,
      price: price.value,
      stock: stock.value,
      category: category.value,
      image: image.value
    };

    products.push(newProduct);
  }

  saveProducts(products);
  form.reset();
  renderProducts();
});

// Sayfa açılınca
document.addEventListener("DOMContentLoaded", renderProducts);

window.editProduct = editProduct;
window.deleteProduct = deleteProduct;

document.addEventListener("DOMContentLoaded", function() {
  console.log("JS çalışıyor");

  const test = document.querySelector("product-list");
  console.log(test);
});

let urunler = JSON.parse(localStorage.getItem("urunler")) || [];

function kaydetStorage() {
  localStorage.setItem("urunler", JSON.stringify(urunler));
}

function urunleriGoster() {
  const liste = document.getElementById("urunListesi");
  liste.innerHTML = "";

  urunler.forEach((urun, index) => {
    liste.innerHTML += `
      <div class="kart">
        <h3>${urun.ad}</h3>
        <p>Fiyat: ${urun.fiyat} ₺</p>
        <p>${urun.aciklama}</p>
        <button onclick="duzenleUrun(${index})">Düzenle</button>
        <button onclick="silUrun(${index})">Sil</button>
      </div>
    `;
  });
}
urunleriGoster();

function silUrun(index) {
  urunler.splice(index, 1); // Diziden çıkar
  kaydetStorage();          // Storage güncelle
  urunleriGoster();         // Listeyi yenile
}

let duzenlenenIndex = null;

function duzenleUrun(index) {
  const urun = urunler[index];

  document.getElementById("urunAd").value = urun.ad;
  document.getElementById("urunFiyat").value = urun.fiyat;
  document.getElementById("urunAciklama").value = urun.aciklama;

  duzenlenenIndex = index;
}

function guncelleUrun() {
  if (duzenlenenIndex !== null) {
    urunler[duzenlenenIndex] = {
      ad: document.getElementById("urunAd").value,
      fiyat: document.getElementById("urunFiyat").value,
      aciklama: document.getElementById("urunAciklama").value
    };

    kaydetStorage();
    urunleriGoster();
    duzenlenenIndex = null;
  }
}
let urunler = JSON.parse(localStorage.getItem("urunler")) || [
  { ad: "Laptop", fiyat: 15000, kategori: "Elektronik", stok: true },
  { ad: "Tişört", fiyat: 300, kategori: "Giyim", stok: false },
  { ad: "Kitap", fiyat: 150, kategori: "Kitap", stok: true }
];

function urunleriGoster() {
  let filtrelenmis = [...urunler];

  const aramaDegeri = document.getElementById("aramaInput").value.toLowerCase();
  const kategoriDegeri = document.getElementById("kategoriFiltre").value;
  const stokDegeri = document.getElementById("stokFiltre").value;
  const fiyatSirala = document.getElementById("fiyatSirala").value;

  // 🔎 Arama
  if (aramaDegeri) {
    filtrelenmis = filtrelenmis.filter(u =>
      u.ad.toLowerCase().includes(aramaDegeri)
    );
  }

  // 📂 Kategori
  if (kategoriDegeri) {
    filtrelenmis = filtrelenmis.filter(u =>
      u.kategori === kategoriDegeri
    );
  }

  // 📦 Stok
  if (stokDegeri === "var") {
    filtrelenmis = filtrelenmis.filter(u => u.stok === true);
  }
  if (stokDegeri === "yok") {
    filtrelenmis = filtrelenmis.filter(u => u.stok === false);
  }

  // 💰 Fiyat Sıralama
  if (fiyatSirala === "artan") {
    filtrelenmis.sort((a, b) => a.fiyat - b.fiyat);
  }
  if (fiyatSirala === "azalan") {
    filtrelenmis.sort((a, b) => b.fiyat - a.fiyat);
  }

  // 🎴 Kartları Bas
  const liste = document.getElementById("urunListesi");
  liste.innerHTML = "";

  filtrelenmis.forEach((urun) => {
    liste.innerHTML += `
      <div class="kart">
        <h3>${urun.ad}</h3>
        <p>Fiyat: ${urun.fiyat} ₺</p>
        <p>Kategori: ${urun.kategori}</p>
        <p>${urun.stok ? "Stokta Var" : "Stokta Yok"}</p>
      </div>
    `;
  });
}
document.getElementById("aramaInput")
  .addEventListener("input", urunleriGoster);

document.getElementById("kategoriFiltre")
  .addEventListener("change", urunleriGoster);

document.getElementById("stokFiltre")
  .addEventListener("change", urunleriGoster);

document.getElementById("fiyatSirala")
  .addEventListener("change", urunleriGoster);

  const toggleBtn = document.getElementById("temaToggle");

// Sayfa açılırken kayıtlı temayı kontrol et
const kayitliTema = localStorage.getItem("tema");

if (kayitliTema === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️ Light Mode";
}
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("tema", "dark");
    toggleBtn.textContent = "☀️ Light Mode";
  } else {
    localStorage.setItem("tema", "light");
    toggleBtn.textContent = "🌙 Dark Mode";
  }
});
let urunler = JSON.parse(localStorage.getItem("urunler")) || [
  { ad: "Laptop", fiyat: 15000, stok: 5, kategori: "Elektronik" },
  { ad: "Tişört", fiyat: 300, stok: 20, kategori: "Giyim" },
  { ad: "Kitap", fiyat: 150, stok: 30, kategori: "Kitap" }
];
function toplamUrunSayisi() {
  const toplam = urunler.length;

  document.getElementById("toplamUrun").textContent = toplam;
}
function toplamStokDegeri() {

  let toplam = 0;

  urunler.forEach(urun => {
    toplam += urun.fiyat * urun.stok;
  });

  document.getElementById("stokDegeri").textContent = toplam + " ₺";
}
function dashboardGuncelle() {
  toplamUrunSayisi();
  toplamStokDegeri();
}
dashboardGuncelle();
function grafikOlustur() {

  const kategoriSayilari = {};

  urunler.forEach(urun => {
    if (!kategoriSayilari[urun.kategori]) {
      kategoriSayilari[urun.kategori] = 0;
    }

    kategoriSayilari[urun.kategori]++;
  });

  const etiketler = Object.keys(kategoriSayilari);
  const veriler = Object.values(kategoriSayilari);

  const ctx = document.getElementById("urunGrafik");

  new Chart(ctx, {
    type: "bar",
    data: {
      labels: etiketler,
      datasets: [{
        label: "Kategoriye Göre Ürün Sayısı",
        data: veriler
      }]
    }
  });
}
grafikOlustur();

