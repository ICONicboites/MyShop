const products = [
  {
    description: "DDR5 kit for fast, stable builds.",
    price: 89,
    category: "PC Parts",
    image: "images/pc_parts/g.skill-flare-x5-16gb-_2x8_-d5-black-_f5-6000j3038f8gh2-fx5__1.jpg",
  },
  {
    description: "Robust VRM cooling for gaming rigs.",
    price: 249,
    category: "PC Parts",
    image: "images/pc_parts/m82670782944_1.avif",
  },
  {
    description: "Mesh front with clean cable routing.",
    price: 119,
    category: "PC Parts",
    image: "images/pc_parts/images.jpg",
  },
  {
    description: "Quiet cooling with addressable RGB.",
    price: 58,
    category: "PC Parts",
    image: "images/pc_parts/images (1).jpg",
  },
  {
    description: "Multi-core performance for creators.",
    price: 329,
    category: "PC Parts",
    image: "images/pc_parts/BtWZfz3sEzYMtJnuH5QsQE.jpg",
  },
  {
    description: "Smooth 1440p performance in modern titles.",
    price: 499,
    category: "PC Parts",
    image: "images/pc_parts/e8eb8775b9e62266680d7d62759caff5.800.450.jpg",
  },
  {
    description: "Soft cotton tee with ticket-stub print.",
    price: 34,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/concert-ticket-stub-personalized-t-shirt-asphalt-style-11_da76c5cf-f2ea-44cb-83b4-ab9e2f2fc8e6.webp",
  },
  {
    description: "Vintage wash and classic tour styling.",
    price: 34,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/concert-ticket-stub-personalized-t-shirt-vintage-white-style-01_f70baa1e-ab33-4806-927e-d2fb02a9238a.webp",
  },
  {
    description: "Premium souvenir ticket design.",
    price: 18,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/pngtree-high-end-black-gold-concert-tickets-image_708924.png",
  },
  {
    description: "Collector-grade print for your wall.",
    price: 22,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/il_570xN.1493690849_49iu.webp",
  },
  {
    description: "Roomy canvas carry for merch hauls.",
    price: 28,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/08a055f27331b5dcc652e87c34261cfe.jpg_720x720q80.jpg",
  },
  {
    description: "High-res print with metallic accents.",
    price: 26,
    category: "Concert Tickets/Merch",
    image: "images/concert_merch/230d669695a31bb349fd957cddb40add.png_720x720q80.png",
  },
  {
    description: "Legendary item with time-bending flair.",
    price: 64,
    category: "Game Items",
    image: "images/game_items/mace_of_aeons_png.png",
  },
  {
    description: "Classic chest with rare cosmetic drops.",
    price: 29,
    category: "Game Items",
    image: "images/game_items/Cosmetic_icon_Immortal_Treasure_I_2017.webp",
  },
  {
    description: "Weapon cosmetic with glowing flourish.",
    price: 24,
    category: "Game Items",
    image: "images/game_items/cosmetic_icon_staff_of_gun-yu.webp",
  },
  {
    description: "Aspect of Oscilla limited cosmetic.",
    price: 37,
    category: "Game Items",
    image: "images/game_items/dota-2-silencer-aspect-of-oscilla-ti10-immortal-item_1200x1200.webp",
  },
  {
    description: "Rare drop with animated effects.",
    price: 55,
    category: "Game Items",
    image: "images/game_items/unnamed.jpg",
  },
  {
    description: "Seasonal cache with bonus effects.",
    price: 31,
    category: "Game Items",
    image: "images/game_items/webp-d8a1227687d187926a9e5c46450d9f8b.webp.webp",
  },
  {
    description: "Fast-acting liquid-filled capsules.",
    price: 12,
    category: "Medicine",
    image: "images/meds/3022344-center-1.avif",
  },
  {
    description: "Dual pack for daytime and nighttime use.",
    price: 16,
    category: "Medicine",
    image: "images/meds/WTCPH-10037314-front-prodcat.avif",
  },
  {
    description: "Chewable daily immune support.",
    price: 14,
    category: "Medicine",
    image: "images/meds/777A0468-421E-416C-8B93-4E1BD3B001FE_533x.webp",
  },
  {
    description: "Soothing formula for cough and cold.",
    price: 11,
    category: "Medicine",
    image: "images/meds/9E9DFEF2-8A2B-41F5-B1A9-E11AD119BE4C_533x.webp",
  },
  {
    description: "Balanced vitamins for everyday wellness.",
    price: 19,
    category: "Medicine",
    image: "images/meds/E5CE4619-4D8F-47EB-ACC1-E5E55B642564_533x.webp",
  },
  {
    description: "Iconic 2000s-inspired soccer style.",
    price: 135,
    category: "Shoes",
    image: "images/shoes/TOTAL+90+PRM.avif",
  },
  {
    description: "Retro runner with modern cushioning.",
    price: 98,
    category: "Shoes",
    image: "images/shoes/zx-700-hd-shoes.avif",
  },
  {
    description: "Classic stripes with lightweight build.",
    price: 98,
    category: "Shoes",
    image: "images/shoes/6b5834c3-00fb-4509-9c31-fbd0e0251faf_p-adidas-zx-700-hd-shoes-h01851.webp",
  },
  {
    description: "Visible air cushioning for all-day wear.",
    price: 120,
    category: "Shoes",
    image: "images/shoes/JPG-100229063_SLC_eCom_533x.webp",
  },
  {
    description: "Durable suede with grippy outsole.",
    price: 74,
    category: "Shoes",
    image: "images/shoes/s-l1200.jpg",
  },
  {
    description: "Retro runner with gold accents.",
    price: 102,
    category: "Shoes",
    image: "images/shoes/149f2442-94f0-49a3-874a-c06fafb37abc.webp",
  },
  {
    description: "Breathable mesh and city-ready comfort.",
    price: 86,
    category: "Shoes",
    image: "images/shoes/ph-11134207-81zth-mjngaeaeemmd1c.jpg",
  },
];

function formatProductName(imagePath) {
  const base = imagePath.split("/").pop().replace(/\.[^.]+$/, "");
  return base
    .replace(/[+_]+/g, " ")
    .replace(/-+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

const categories = [
  "PC Parts",
  "Concert Tickets/Merch",
  "Shoes",
  "Game Items",
  "Medicine",
];

const grid = document.getElementById("product-grid");
const title = document.getElementById("catalog-title");
const count = document.getElementById("catalog-count");
const emptyState = document.getElementById("empty-state");
const heroKicker = document.getElementById("hero-kicker");
const heroTitle = document.getElementById("hero-title");
const heroSub = document.getElementById("hero-sub");
const heroPrimary = document.getElementById("hero-primary");
const heroSecondary = document.getElementById("hero-secondary");
const heroFeatureLabel = document.getElementById("hero-feature-label");
const heroFeaturePrice = document.getElementById("hero-feature-price");
const heroFeatureTitle = document.getElementById("hero-feature-title");
const heroFeatureDesc = document.getElementById("hero-feature-desc");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartStatus = document.getElementById("cart-status");
const checkoutBtn = document.getElementById("checkout-btn");
const orderItem = document.getElementById("order-item");
const orderPrice = document.getElementById("order-price");
const orderStatus = document.getElementById("order-status");
const orderBtn = document.getElementById("order-btn");

const cart = [];
let orderNow = null;

const heroCopy = {
  "PC Parts": {
    kicker: "Build-ready components",
    sub: "High-performance parts for gaming and creator rigs.",
    primary: "Shop PC parts",
    secondary: "See build guide",
    featureLabel: "Featured component",
  },
  "Concert Tickets/Merch": {
    kicker: "Tour essentials",
    sub: "Tickets, tees, and collectibles for the biggest shows.",
    primary: "Shop merch",
    secondary: "View tour picks",
    featureLabel: "Featured merch",
  },
  Shoes: {
    kicker: "New season lineup",
    sub: "Curated sneaker drops and everyday essentials for every move you make.",
    primary: "Shop shoes",
    secondary: "View lookbook",
    featureLabel: "Featured drop",
  },
  "Game Items": {
    kicker: "Loot highlight",
    sub: "Cosmetics, treasures, and rare drops for your loadout.",
    primary: "Shop game items",
    secondary: "See rare drops",
    featureLabel: "Featured item",
  },
  Medicine: {
    kicker: "Everyday wellness",
    sub: "Trusted relief and daily vitamins for your routine.",
    primary: "Shop medicine",
    secondary: "View essentials",
    featureLabel: "Featured care",
  },
};

const featuredIndex = {};
let featuredTimer = null;

function updateHero(category) {
  const copy = heroCopy[category];
  if (!copy) {
    return;
  }
  heroKicker.textContent = copy.kicker;
  heroTitle.textContent = "Nico Rivera Shop";
  heroSub.textContent = copy.sub;
  heroPrimary.textContent = copy.primary;
  heroSecondary.textContent = copy.secondary;
  heroFeatureLabel.textContent = copy.featureLabel;
}

function getCategoryItems(category) {
  return products.filter((item) => item.category === category);
}

function updateFeatured(category) {
  const items = getCategoryItems(category);
  if (items.length === 0) {
    heroFeatureTitle.textContent = "No items";
    heroFeatureDesc.textContent = "Check back soon for new products.";
    heroFeaturePrice.textContent = "$0";
    return;
  }
  const index = featuredIndex[category] % items.length;
  const item = items[index];
  heroFeatureTitle.textContent = `Item ${index + 1}`;
  heroFeatureDesc.textContent = item.description;
  heroFeaturePrice.textContent = `$${item.price}`;
}

function startFeaturedRotation(category) {
  featuredIndex[category] = 0;
  updateFeatured(category);
  if (featuredTimer) {
    clearInterval(featuredTimer);
  }
  featuredTimer = setInterval(() => {
    featuredIndex[category] = (featuredIndex[category] || 0) + 1;
    updateFeatured(category);
  }, 3000);
}

function renderProducts(category) {
  const filtered = getCategoryItems(category);

  grid.innerHTML = "";
  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    count.textContent = "0 items";
    return;
  }

  emptyState.classList.add("hidden");
  count.textContent = `${filtered.length} items`;

  filtered.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "product-card";
    const displayName = `Item ${index + 1}`;

    card.innerHTML = `
      <div class="product-media">
        <img src="${item.image}" alt="${displayName}" loading="lazy" />
      </div>
      <h3>${displayName}</h3>
      <p>${item.description}</p>
      <div class="product-actions">
        <button class="btn btn-secondary" data-action="add" data-index="${index}">
          Add to cart
        </button>
        <button
          class="btn btn-primary"
          data-action="order"
          data-index="${index}"
          data-title="${displayName}"
        >
          Order now
        </button>
      </div>
      <div class="product-meta">
        <span>$${item.price}</span>
        <span>${item.category}</span>
      </div>
    `;

    grid.appendChild(card);
  });
}

function updateCartUI() {
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  cartCount.textContent = `${cart.length} item${cart.length === 1 ? "" : "s"}`;
  cartTotal.textContent = `$${total}`;
  if (cart.length === 0) {
    cartStatus.textContent = "Add items to start your order.";
    return;
  }
  cartStatus.textContent = "Items ready for checkout.";
}

function updateOrderUI() {
  if (!orderNow) {
    orderItem.textContent = "No item";
    orderPrice.textContent = "$0";
    orderStatus.textContent = "Choose an item to order instantly.";
    return;
  }
  orderItem.textContent = orderNow.title;
  orderPrice.textContent = `$${orderNow.price}`;
  orderStatus.textContent = "Ready to place order.";
}

function addToCart(item) {
  cart.push(item);
  updateCartUI();
}

grid.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }
  const action = button.dataset.action;
  const index = Number(button.dataset.index);
  if (!action || Number.isNaN(index)) {
    return;
  }
  const activeCategory = title.textContent;
  const filtered = products.filter((item) => item.category === activeCategory);
  const item = filtered[index];
  if (!item) {
    return;
  }

  if (action === "add") {
    addToCart(item);
    cartStatus.textContent = "Added to cart. Keep shopping.";
  }

  if (action === "order") {
    orderNow = {
      title: button.dataset.title || "Item",
      price: item.price,
    };
    updateOrderUI();
  }
});

checkoutBtn.addEventListener("click", () => {
  if (cart.length === 0) {
    cartStatus.textContent = "Your cart is empty.";
    return;
  }
  cartStatus.textContent = "Order placed. Thank you!";
  cart.length = 0;
  updateCartUI();
});

orderBtn.addEventListener("click", () => {
  if (!orderNow) {
    orderStatus.textContent = "Choose an item first.";
    return;
  }
  orderStatus.textContent = "Order placed. Thank you!";
  orderNow = null;
  updateOrderUI();
});

function setActive(button) {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.remove("is-active");
  });
  button.classList.add("is-active");
}

function bindNav() {
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.dataset.category;
      if (!categories.includes(category)) {
        return;
      }
      setActive(btn);
      title.textContent = category;
      updateHero(category);
      startFeaturedRotation(category);
      renderProducts(category);
    });
  });
}

bindNav();
updateHero("Shoes");
startFeaturedRotation("Shoes");
renderProducts("Shoes");
updateCartUI();
updateOrderUI();
