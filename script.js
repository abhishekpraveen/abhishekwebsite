const products = [
  {id: 1, name: "Smartphone X", price: 15999, img: "https://via.placeholder.com/300"},
  {id: 2, name: "Wireless Earbuds", price: 2999, img: "https://via.placeholder.com/300"},
  {id: 3, name: "Smartwatch Pro", price: 4999, img: "https://via.placeholder.com/300"},
  {id: 4, name: "Bluetooth Speaker", price: 1999, img: "https://via.placeholder.com/300"}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update cart count everywhere
function updateCartCount() {
  document.querySelectorAll('#cart-count').forEach(el => el.textContent = cart.length);
}
updateCartCount();

// Render Products
if (document.getElementById("product-list")) {
  const container = document.getElementById("product-list");
  products.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button class="btn" onclick="addToCart(${p.id})">Add to Cart</button>
      </div>
    `;
  });
}

function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert("Item added to cart!");
}

// Render Cart
if (document.getElementById("cart-items")) {
  const table = document.getElementById("cart-items");
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    table.innerHTML += `
      <tr>
        <td>${item.name}</td>
        <td>₹${item.price}</td>
        <td><button onclick="removeItem(${index})">Remove</button></td>
      </tr>
    `;
  });

  document.getElementById("total-amount").textContent = `Total: ₹${total}`;
}

function removeItem(i) {
  cart.splice(i, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  location.reload();
}
