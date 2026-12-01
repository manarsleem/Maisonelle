
/* products view  */
/* =========================  slider ====================== */

let track = document.querySelector(".categories_track");

let cards = document.querySelectorAll(".category");

let nextBtn = document.querySelector(".next");
let prevBtn = document.querySelector(".prev");

let currentIndex = 0;

// Number of visible categories

function getVisibleCards() {
  return window.innerWidth <= 768 ? 2 : 4;
}

// Move Slider

function moveSlider() {
  let cardWidth = cards[0].offsetWidth;

  let gap = parseFloat(getComputedStyle(track).gap);

  let moveDistance = cardWidth + gap;

  track.style.transform = `translateX(-${currentIndex * moveDistance}px)`;
}

// Next Button

nextBtn.addEventListener("click", function () {
  let maxIndex = cards.length - getVisibleCards();

  if (currentIndex < maxIndex) {
    currentIndex++;
  } else {
    currentIndex = 0;
  }

  moveSlider();
});

// Previous Button

prevBtn.addEventListener("click", function () {
  let maxIndex = cards.length - getVisibleCards();

  if (currentIndex > 0) {
    currentIndex--;
  } else {
    currentIndex = maxIndex;
  }

  moveSlider();
});

// Update Slider on Resize

window.addEventListener("resize", function () {
  let maxIndex = cards.length - getVisibleCards();

  if (currentIndex > maxIndex) {
    currentIndex = maxIndex;
  }

  moveSlider();
});

// search
// ================= SEARCH =================

let select = document.getElementById("sproducts");
let searchInput = document.getElementById("inSearch");
let searchBtn = document.querySelector(".sbtn");

searchBtn.addEventListener("click", function () {
  let searchValue = searchInput.value.trim().toLowerCase().replace(/\s+/g, " ");

  let searchType = select.value;

  // If search input is empty
  if (searchValue === "") {
    drawItem();
    return;
  }

  // Filter Products
  let filteredProducts = products.filter(function (item) {
    if (searchType === "pname") {
      return item.name.toLowerCase().includes(searchValue);
    } else if (searchType === "pcategory") {
      return item.category.toLowerCase().includes(searchValue);
    }
  });

  // Display Results
  if (filteredProducts.length > 0) {
    drawItem(filteredProducts);
  } else {
    allProducts.innerHTML = "<h2>No Products Found!</h2>";
  }
});

/* ============================ products =============================*/
let allProducts = document.querySelector(".products_content");

const products = [
  // ========== Living Room ==========
  {
    id: 1,
    name: "Modern Velvet Sofa",
    category: "Living Room",
    price: 18500,
    image: "https://i.postimg.cc/gc61BVKR/product1.jpg",
    description: "Elegant and comfortable velvet sofa for modern living rooms.",
  },
  {
    id: 2,
    name: "Minimalist Coffee Table",
    category: "Living Room",
    price: 4500,
    image: "https://i.postimg.cc/bwL523qM/product2.avif",
    description: "A stylish wooden coffee table with a minimalist design.",
  },
  {
    id: 3,
    name: "Luxury Accent Armchair",
    category: "Living Room",
    price: 7200,
    image: "https://i.postimg.cc/tgMmBJZh/product3.jpg",
    description: "Comfortable accent chair with a soft and elegant finish.",
  },
  {
    id: 4,
    name: "Modern TV Unit",
    category: "Living Room",
    price: 8900,
    image: "https://i.postimg.cc/50QKTJ8M/product4.jpg",
    description: "Contemporary TV stand with practical storage spaces.",
  },

  // ========== Bedroom ==========
  {
    id: 5,
    name: "King Size Wooden Bed",
    category: "Bedroom",
    price: 22000,
    image: "https://i.postimg.cc/sfS0JVVK/product5.jpg",
    description: "Beautiful king size bed with a natural wooden finish.",
  },
  {
    id: 6,
    name: "Bedside Nightstand",
    category: "Bedroom",
    price: 3200,
    image: "https://i.postimg.cc/wTQfS0Rt/product6.jpg",
    description: "Compact bedside table with a modern elegant design.",
  },
  {
    id: 7,
    name: "Luxury Dressing Table",
    category: "Bedroom",
    price: 9500,
    image: "https://i.postimg.cc/qvnRJ602/product7.jpg",
    description: "Elegant dressing table with a large mirror and drawers.",
  },
  {
    id: 8,
    name: "Soft Bedding Set",
    category: "Bedroom",
    price: 2800,
    image: "https://i.postimg.cc/xCjT3smK/product8.jpg",
    description: "Soft and comfortable bedding set for a relaxing bedroom.",
  },

  // ========== Lighting ==========
  {
    id: 9,
    name: "Modern Pendant Light",
    category: "Lighting",
    price: 2400,
    image: "https://i.postimg.cc/Y0ZrkMsZ/product9.jpg",
    description: "Modern hanging light that adds warmth to any space.",
  },
  {
    id: 10,
    name: "Minimalist Table Lamp",
    category: "Lighting",
    price: 1350,
    image: "https://i.postimg.cc/7ZgH8vMG/product10.jpg",
    description: "Elegant table lamp perfect for bedrooms and living rooms.",
  },
  {
    id: 11,
    name: "Modern Ceiling Chandelier",
    category: "Lighting",
    price: 5600,
    image: "https://i.postimg.cc/DZznXSVb/product11.jpg",
    description: "Beautiful chandelier designed for elegant interiors.",
  },

  // ========== Home Accessories ==========
  {
    id: 12,
    name: "Ceramic Decorative Vase",
    category: "Home Accessories",
    price: 850,
    image: "https://i.postimg.cc/1XnSvb3D/product12.jpg",
    description: "Handcrafted ceramic vase with a modern artistic look.",
  },
  {
    id: 13,
    name: "Decorative Cushion Set",
    category: "Home Accessories",
    price: 1200,
    image: "https://i.postimg.cc/VspmJsKG/product13.jpg",
    description: "Soft decorative cushions to add comfort and style.",
  },
  {
    id: 14,
    name: "Round Wall Clock",
    category: "Home Accessories",
    price: 1100,
    image: "https://i.postimg.cc/sg9rHYsw/product14.jpg",
    description: "Minimalist wall clock with a timeless design.",
  },

  // ========== Furniture ==========
  {
    id: 15,
    name: "Scandinavian Dining Chair",
    category: "Furniture",
    price: 4200,
    image: "https://i.postimg.cc/0Qr1NhDP/product15.jpg",
    description: "Comfortable dining chair inspired by Scandinavian design.",
  },
  {
    id: 16,
    name: "Modern Wooden Bookshelf",
    category: "Furniture",
    price: 6800,
    image: "https://i.postimg.cc/C5khFWpM/product16.jpg",
    description: "Functional wooden bookshelf with a clean modern design.",
  },
  {
    id: 17,
    name: "Elegant Dining Table",
    category: "Furniture",
    price: 14500,
    image: "https://i.postimg.cc/X76N2799/product17.jpg",
    description: "Spacious dining table perfect for family gatherings.",
  },
  // ========== Wall Décor ==========
  {
    id: 18,
    name: "Abstract Canvas Wall Art",
    category: "Wall Décor",
    price: 1800,
    image: "https://i.postimg.cc/Vsr5GVT2/product18.jpg",
    description: "Modern abstract artwork that adds character to your walls.",
  },
  {
    id: 19,
    name: "Round Decorative Mirror",
    category: "Wall Décor",
    price: 2600,
    image: "https://i.postimg.cc/qBhgb5YS/product19.jpg",
    description: "Elegant round mirror with a beautiful minimalist frame.",
  },
  {
    id: 20,
    name: "Luxury Wall Art Set",
    category: "Wall Décor",
    price: 3200,
    image: "https://i.postimg.cc/htSDByCN/product20.jpg",
    description: "A set of elegant wall prints for modern interiors.",
  },
];

function drawItem(items = products) {
  let y = items.map((item) => {
    let isAddedToCart = addItem.some((p) => p.id === item.id);
    let isFavorite = addfavItem.some((p) => p.id === item.id);

    return `
      <div class="products_cart">
        <img src="${item.image}" alt="${item.name}"/>

        <h2>${item.category}</h2>
        <h3>${item.name}</h3>

        <p>${item.price} EGP</p>
        <p>${item.description}</p>

        <div class="shopitems">

          <button 
            class="add_to_cart ${isAddedToCart ? "added" : ""}"
            onclick="addToCart(${item.id}, this)">
            ${isAddedToCart ? "Added To Cart ✓" : "Add To Cart"}
          </button>

          <p>
            <i 
              class="fa-solid fa-heart ${isFavorite ? "favorited" : ""}"
              onclick="addToFav(${item.id}, this)">
            </i>
          </p>

        </div>
      </div>
    `;
  });

  allProducts.innerHTML = y.join("");
}

// cart

let cartProductDiv = document.querySelector(".carts_products div");
let badge = document.querySelector(".badge");

// Get cart from localStorage
let addItem = JSON.parse(localStorage.getItem("productsInCart")) || [];

// Convert old duplicated products into products with quantity
function normalizeCart(cart) {
  let newCart = [];

  cart.forEach((item) => {
    let existingItem = newCart.find(
      (product) => String(product.id) === String(item.id),
    );

    if (existingItem) {
      existingItem.quantity += Number(item.quantity) || 1;
    } else {
      newCart.push({
        ...item,
        quantity: Number(item.quantity) || 1,
      });
    }
  });

  return newCart;
}

addItem = normalizeCart(addItem);

function updateCartBadge() {
  let totalItems = addItem.reduce((total, item) => total + item.quantity, 0);

  badge.style.display = totalItems > 0 ? "block" : "none";
  badge.innerHTML = totalItems;
}


function drawCartPreview() {

  cartProductDiv.innerHTML = "";
    if (addItem.length === 0) {
    cartProductDiv.innerHTML = `
      <div class="empty_cart">
        <p>Your cart is empty!</p>
      </div>
    `;
    updateCartBadge();
    return;
  }

  addItem.forEach((item) => {
    cartProductDiv.innerHTML += `
      <div class="cart_preview_item">
        <div class="cart_item_info">
          <p class="cart_item_name">${item.name}</p>
          <p class="cart_item_price">
            ${(item.price * item.quantity).toLocaleString()} EGP
          </p>
        </div>

        <div class="cart_quantity">
          <button onclick="changeQuantity(${item.id}, -1)">−</button>
          <span>${item.quantity}</span>
          <button onclick="changeQuantity(${item.id}, 1)">+</button>
        </div>
      </div>
    `;
  });
  updateCartBadge();
}

function changeQuantity(id, amount) {
  let item = addItem.find((item) => item.id === id);

  if (!item) return;

  item.quantity += amount;

  // Remove item if quantity reaches zero
  if (item.quantity <= 0) {
    addItem = addItem.filter((item) => item.id !== id);
  }

  localStorage.setItem("productsInCart", JSON.stringify(addItem));

  drawCartPreview();
}

localStorage.setItem("productsInCart", JSON.stringify(addItem));
drawCartPreview();

// Add To Cart
function addToCart(id, btn) {
  if (!loggedInUser || !loggedInUser.firstName) {
    window.location.href = "login.html";
    return;
  }

  let choosenItem = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!choosenItem) return;

  let existingItem = addItem.find(
    (item) => String(item.id) === String(id)
  );

  if (existingItem) {
    existingItem.quantity++;
  } else {
    addItem.push({
      ...choosenItem,
      quantity: 1,
    });
  }

  localStorage.setItem("productsInCart", JSON.stringify(addItem));

  drawCartPreview();

  // Change button style
  btn.classList.add("added");
  btn.innerHTML = "Added To Cart ✓";
}

// cart Function
let shoppingCatIcon = document.querySelector(".shopping_cart");
let cartsProducts = document.querySelector(".carts_products");
shoppingCatIcon.addEventListener("click", opencart);

function opencart() {
  if (cartProductDiv.innerHTML != "") {
    if (cartsProducts.style.display == "block") {
      cartsProducts.style.display = "none";
    } else {
      cartsProducts.style.display = "block";
    }
  }
}

/*======================== favorite ============================ */

let addfavItem = JSON.parse(localStorage.getItem("favoriteProducts")) || [];

function addToFav(id, icon) {
  if (!loggedInUser || !loggedInUser.firstName) {
    window.location.href = "login.html";
    return;
  }

  let alreadyExists = addfavItem.some(
    (item) => String(item.id) === String(id)
  );

  if (alreadyExists) return;

  let choosefavItem = products.find(
    (item) => String(item.id) === String(id)
  );

  if (!choosefavItem) return;

  addfavItem.push(choosefavItem);

  localStorage.setItem("favoriteProducts", JSON.stringify(addfavItem));

  // Change heart style
  icon.classList.add("favorited");
}

drawItem(products.slice(0, 9));