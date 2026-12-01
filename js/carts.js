// ================= CART =================

let allProducts = document.querySelector(".productsInCart");
let priceCard = document.querySelector(".price-card");

let productsInCart = JSON.parse(localStorage.getItem("productsInCart")) || [];

// Make sure every product has a valid quantity
productsInCart.forEach((item) => {
  item.quantity = Number(item.quantity) || 1;
});

// Save Cart
function saveCart() {
  localStorage.setItem("productsInCart", JSON.stringify(productsInCart));
}

// Draw Cart Products
function drawCartProducts(products) {
  if (products.length === 0) {
    allProducts.innerHTML = "<h3>Your Cart Is Empty!</h3>";
    priceCard.innerHTML = "<h2>Total Price: $0.00</h2>";
    return;
  }

  let y = products.map((item) => {
    return `
      <div class="products_cart">

        <img src="${item.image}" alt="${item.name}"/>

        <div class="product-info">
          <h3>${item.name}</h3>

          <p>Category: ${item.category}</p>

          <p>Price:${(item.price * item.quantity).toLocaleString()} EGP</p>

          <div class="shopitems">

            <button class="quantity-btn"
              data-action="decrease"
              data-id="${item.id}">
              -
            </button>

            <span>${item.quantity}</span>

            <button class="quantity-btn"
              data-action="increase"
              data-id="${item.id}">
              +
            </button>

            <button class="remove-from-cart"
              data-id="${item.id}">
              Remove from Cart
            </button>

          </div>
        </div>

      </div>
    `;
  });

  allProducts.innerHTML = y.join("");

  calculateTotalPrice(products);
}

// Calculate Total Price
function calculateTotalPrice(products) {
  let totalPrice = products.reduce((total, item) => {
    let price = Number(item.price) || 0;
    let quantity = Number(item.quantity) || 1;

    return total + price * quantity;
  }, 0);

  priceCard.innerHTML = `
    <h2>Total Price: ${totalPrice.toFixed(2)} EGP</h2>
  `;
}

// Increase / Decrease / Remove
allProducts.addEventListener("click", function (e) {
  let button = e.target.closest("button");

  if (!button) return;

  let id = button.dataset.id;

  let selectedProduct = productsInCart.find(
    (item) => String(item.id) === String(id),
  );

  if (!selectedProduct) return;

  // Increase Quantity
  if (button.dataset.action === "increase") {
    selectedProduct.quantity = Number(selectedProduct.quantity) + 1;
  }

  // Decrease Quantity
  else if (button.dataset.action === "decrease") {
    if (selectedProduct.quantity > 1) {
      selectedProduct.quantity--;
    } else {
      productsInCart = productsInCart.filter(
        (item) => String(item.id) !== String(id),
      );
    }
  }

  // Remove Product
  else if (button.classList.contains("remove-from-cart")) {
    productsInCart = productsInCart.filter(
      (item) => String(item.id) !== String(id),
    );
  }

  // Save Changes
  saveCart();

  // Update UI
  drawCartProducts(productsInCart);
});

// Initial Draw
drawCartProducts(productsInCart);



// ================= FAVORITE =================

let allFavProducts = document.querySelector(".productsInFav");

let favoriteProducts =
  JSON.parse(localStorage.getItem("favoriteProducts")) || [];

function drowFavProducts(products) {
  if (products.length === 0) {
    allFavProducts.innerHTML = "<h3>No Favorite Products Yet!</h3>";
    return;
  }

  let y = products.map((item) => {
    return `
      <div class="products_cart">

        <img src="${item.image}" alt="${item.name}"/>

        <h2>${item.category}</h2>

        <h3>${item.name}</h3>

        <p>${item.price} EGP</p>

        <p>${item.description}</p>

        <div>
          <p>
            <i class="fa-solid fa-heart"
              onclick="removeFromfav('${item.id}')">
            </i>
          </p>
        </div>

      </div>
    `;
  });

  allFavProducts.innerHTML = y.join("");
}

// Initial Display
drowFavProducts(favoriteProducts);

// Remove From Favorite
function removeFromfav(id) {
  let productsInFav =
    JSON.parse(localStorage.getItem("favoriteProducts")) || [];

  let updatedFavProducts = productsInFav.filter(
    (item) => String(item.id) !== String(id),
  );

  localStorage.setItem("favoriteProducts", JSON.stringify(updatedFavProducts));

  favoriteProducts = updatedFavProducts;

  drowFavProducts(updatedFavProducts);
}
