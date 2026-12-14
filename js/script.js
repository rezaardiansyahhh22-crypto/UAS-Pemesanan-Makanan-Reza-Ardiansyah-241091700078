// FOODLY — JavaScript, DOM, jQuery, AJAX, dan localStorage
"use strict";

const productGrid = document.getElementById("productGrid");
const loadingMessage = document.getElementById("loadingMessage");
const emptyMessage = document.getElementById("emptyMessage");
const searchInput = document.getElementById("searchInput");
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const subtotalEl = document.getElementById("subtotal");
const totalEl = document.getElementById("total");

let products = [];
let cart = JSON.parse(localStorage.getItem("foodlyCart")) || [];
let activeCategory = "Semua";
let searchTerm = "";

function rupiah(number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(number);
}

// AJAX jQuery: mengambil daftar menu dari file JSON tanpa reload halaman.
function loadProducts() {
  loadingMessage.hidden = false;
  loadingMessage.textContent = "Sedang menyiapkan menu...";
  $.get("data/menu.json")
    .done(function (data) {
      products = data;
      loadingMessage.hidden = true;
      renderProducts();
    })
    .fail(function () {
      loadingMessage.textContent = "Menu gagal dimuat. Jalankan website menggunakan Live Server.";
      loadingMessage.hidden = false;
    });
}

function renderProducts() {
  productGrid.innerHTML = "";
  let visibleProducts = products.filter(function (product) {
    const categoryMatch = activeCategory === "Semua" || product.category === activeCategory;
    const searchMatch = product.name.toLowerCase().includes(searchTerm) || product.description.toLowerCase().includes(searchTerm);
    return categoryMatch && searchMatch;
  });

  // Perulangan array untuk menampilkan kartu produk.
  visibleProducts.forEach(function (product) {
    const card = document.createElement("article");
    card.className = "product-card";
    card.innerHTML = `
      <div class="product-image-wrap">
        <img class="product-image" src="${product.image}" alt="${product.name}" loading="lazy">
        <span class="product-category">${product.category}</span>
      </div>
      <div class="product-info">
        <h3>${product.name}</h3>
        <p>${product.description}</p>
        <div class="product-bottom">
          <span class="price">${rupiah(product.price)}</span>
          <button class="add-btn" data-add="${product.id}" aria-label="Tambah ${product.name}">+</button>
        </div>
      </div>`;
    productGrid.appendChild(card);
  });

  emptyMessage.hidden = visibleProducts.length !== 0;
}

// Menyimpan cart ke localStorage agar tetap tersedia di browser yang sama.
function saveCart() {
  localStorage.setItem("foodlyCart", JSON.stringify(cart));
  renderCart();
}

function addToCart(productId) {
  const product = products.find(item => item.id === Number(productId));
  if (!product) return;
  const existing = cart.find(item => item.id === product.id);
  if (existing) existing.quantity += 1;
  else cart.push({ ...product, quantity: 1 });
  saveCart();
  showToast(product.name + " ditambahkan ke keranjang.");
}

function changeQuantity(productId, amount) {
  const item = cart.find(product => product.id === Number(productId));
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(product => product.id !== Number(productId));
  saveCart();
}

function removeItem(productId) {
  cart = cart.filter(item => item.id !== Number(productId));
  saveCart();
}

function renderCart() {
  const count = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartCount.textContent = count;
  subtotalEl.textContent = rupiah(subtotal);
  totalEl.textContent = rupiah(subtotal);

  if (cart.length === 0) {
    cartItems.innerHTML = '<div class="cart-empty">Keranjangmu masih kosong 🥡<small>Yuk, pilih menu favoritmu.</small></div>';
    return;
  }

  cartItems.innerHTML = "";
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "cart-row";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div><h4>${item.name}</h4><small>${rupiah(item.price * item.quantity)}</small>
        <div class="qty-control">
          <button data-qty="-1" data-id="${item.id}" aria-label="Kurangi">−</button>
          <span>${item.quantity}</span>
          <button data-qty="1" data-id="${item.id}" aria-label="Tambah">+</button>
        </div>
      </div>
      <button class="remove-item" data-remove="${item.id}" aria-label="Hapus ${item.name}">✕</button>`;
    cartItems.appendChild(row);
  });
}

function showToast(message) {
  const toast = $("#successToast");
  toast.text(message).addClass("show");
  setTimeout(() => toast.removeClass("show"), 2600);
}

function showReceipt(order) {
  document.getElementById("receiptOrderId").textContent = order.orderId;
  document.getElementById("receiptDate").textContent = order.createdAt;
  document.getElementById("receiptCustomer").textContent = order.customer.name;
  document.getElementById("receiptPhone").textContent = order.customer.phone;
  document.getElementById("receiptAddress").textContent = order.customer.address;
  document.getElementById("receiptPayment").textContent = order.customer.payment;
  document.getElementById("receiptNote").textContent = order.customer.note;
  document.getElementById("receiptNoteRow").hidden = !order.customer.note;
  document.getElementById("receiptTotal").textContent = rupiah(order.total);

  const receiptItems = document.getElementById("receiptItems");
  receiptItems.textContent = "";
  order.items.forEach(function (item) {
    const row = document.createElement("div");
    row.className = "receipt-item";
    const name = document.createElement("span");
    name.textContent = item.name + " × " + item.quantity;
    const price = document.createElement("strong");
    price.textContent = rupiah(item.price * item.quantity);
    row.append(name, price);
    receiptItems.appendChild(row);
  });

  $("#receiptBackdrop").addClass("open");
  document.getElementById("closeReceipt").focus();
}

function closeReceipt() {
  $("#receiptBackdrop").removeClass("open");
}

function openCart() {
  $("#cartDrawer, #drawerBackdrop").addClass("open");
  $("#cartDrawer").attr("aria-hidden", "false");
}
function closeCart() {
  $("#cartDrawer, #drawerBackdrop").removeClass("open");
  $("#cartDrawer").attr("aria-hidden", "true");
}

// Event delegation jQuery untuk tombol produk yang dibuat secara dinamis.
$(document).on("click", "[data-add]", function () {
  addToCart($(this).data("add"));
});
$(document).on("click", "[data-qty]", function () {
  changeQuantity($(this).data("id"), Number($(this).data("qty")));
});
$(document).on("click", "[data-remove]", function () {
  removeItem($(this).data("remove"));
});

document.getElementById("openCart").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("drawerBackdrop").addEventListener("click", closeCart);
document.getElementById("checkoutBtn").addEventListener("click", function () {
  if (cart.length === 0) {
    showToast("Keranjang masih kosong. Pilih menu terlebih dahulu.");
    return;
  }
  closeCart();
  $("#checkoutBackdrop").addClass("open");
});
document.getElementById("closeCheckout").addEventListener("click", () => $("#checkoutBackdrop").removeClass("open"));
document.getElementById("paymentMethod").addEventListener("change", function () {
  document.getElementById("qrisPayment").hidden = this.value !== "QRIS";
});
document.getElementById("closeReceipt").addEventListener("click", closeReceipt);
document.getElementById("dismissReceipt").addEventListener("click", closeReceipt);
document.getElementById("receiptBackdrop").addEventListener("click", function (event) {
  if (event.target === this) closeReceipt();
});

// Filter kategori memakai event click jQuery.
$(".category-chip").on("click", function () {
  $(".category-chip").removeClass("active");
  $(this).addClass("active");
  activeCategory = $(this).data("category");
  renderProducts();
});

// Pencarian memakai event input JavaScript.
searchInput.addEventListener("input", function (event) {
  searchTerm = event.target.value.trim().toLowerCase();
  renderProducts();
});

// Dua jenis event jQuery: mouseenter dan mouseleave.
$(".brand").on("mouseenter", function () { $(this).css("opacity", "0.75"); });
$(".brand").on("mouseleave", function () { $(this).css("opacity", "1"); });

// Efek jQuery untuk navigasi mobile.
$("#menuToggle").on("click", function () {
  $("#navLinks").slideToggle(180);
});
$("#navLinks a").on("click", function () {
  if (window.innerWidth <= 650) $("#navLinks").slideUp(180);
});

// Validasi formulir dan event submit.
document.getElementById("checkoutForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("customerPhone").value.trim();
  const address = document.getElementById("customerAddress").value.trim();
  const payment = document.getElementById("paymentMethod").value;
  const note = document.getElementById("orderNote").value.trim();
  const error = document.getElementById("formError");
  const phonePattern = /^(\+62|62|0)8[1-9][0-9]{6,11}$/;

  if (!name || !phone || !address || !payment) {
    error.textContent = "Mohon lengkapi semua kolom yang wajib diisi.";
    return;
  }
  if (!phonePattern.test(phone.replace(/[\s-]/g, ""))) {
    error.textContent = "Nomor WhatsApp tidak valid. Contoh: 081234567890.";
    return;
  }
  if (cart.length === 0) {
    error.textContent = "Keranjang masih kosong.";
    return;
  }

  const order = {
    orderId: "FD" + Date.now(),
    customer: { name, phone, address, payment, note },
    items: cart,
    total: cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    createdAt: new Date().toLocaleString("id-ID")
  };
  const orderHistory = JSON.parse(localStorage.getItem("foodlyOrders")) || [];
  orderHistory.push(order);
  localStorage.setItem("foodlyOrders", JSON.stringify(orderHistory));

  cart = [];
  saveCart();
  this.reset();
  document.getElementById("qrisPayment").hidden = true;
  error.textContent = "";
  $("#checkoutBackdrop").removeClass("open");
  showReceipt(order);
});

// Menutup modal jika area luar diklik.
document.getElementById("checkoutBackdrop").addEventListener("click", function (event) {
  if (event.target === this) this.classList.remove("open");
});

// Muat data dan tampilkan keranjang yang tersimpan.
loadProducts();
renderCart();
