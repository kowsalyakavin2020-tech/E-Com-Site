

 
let products = [];
let filteredProducts = [];
let cart = [];
 
// Elements
const productContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const cartCount = document.getElementById("cartCount");
const cartDiv = document.getElementById("cart");
const totalSpan = document.getElementById("total");
const loader = document.getElementById("loader");
const errorMsg = document.getElementById("error");
 
// Fetch Products
fetch("https://fakestoreapi.com/products")
  .then(res => res.json())
  .then(data => {
    loader.style.display = "none";
    products = data;
    filteredProducts = data;
    displayProducts(data);
  })
  .catch(err => {
    loader.style.display = "none";
    errorMsg.innerText = "Failed to load products!";
  });
 
//  Display Products
function displayProducts(data) {
  productContainer.innerHTML = "";
 
  data.map(item => {
    let card = document.createElement("div");
    card.className = "card";
 
    card.innerHTML = `
      <img src="${item.image}" />
      <h4>${item.title.substring(0, 50)}</h4>
      <p>₹ ${item.price}</p>
      <p>${item.category}</p>
      <p>⭐ ${item.rating.rate}</p>
      <button onclick="addToCart(${item.id})">Add to Cart</button>
    `;
 
    productContainer.appendChild(card);
  });
}
 
//  Search
searchInput.addEventListener("input", () => {
  let value = searchInput.value.toLowerCase();
 
  let result = products.filter(p =>
    p.title.toLowerCase().includes(value) ||
    p.category.toLowerCase().includes(value)
  );
 
  filteredProducts = result;
  displayProducts(result);
});
 
//  Category Filter
categorySelect.addEventListener("change", () => {
  let value = categorySelect.value;
 
  if (value === "all") {
    filteredProducts = products;
  } else {
    filteredProducts = products.filter(p => p.category === value);
  }
 
  displayProducts(filteredProducts);
});
 
//  Sorting
document.getElementById("lowToHigh").addEventListener("click", () => {
  let sorted = [...filteredProducts].sort((a, b) => a.price - b.price);
  displayProducts(sorted);
});
 
document.getElementById("highToLow").addEventListener("click", () => {
  let sorted = [...filteredProducts].sort((a, b) => b.price - a.price);
  displayProducts(sorted);
});
 
// Add to Cart
function addToCart(id) {
  let item = products.find(p => p.id === id);
 
  let existing = cart.find(c => c.id === id);
 
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
 
  updateCart();
}
 
//  Update Cart
function updateCart() {
  cartCount.innerText = cart.length;
 
  cartDiv.innerHTML = "";
 
  cart.map(item => {
    let div = document.createElement("div");
 
    div.innerHTML = `
      ${item.title} - ₹${item.price} x ${item.qty}
      <button onclick="removeFromCart(${item.id})">❌</button>
    `;
 
    cartDiv.appendChild(div);
  });
 
  //  Total using reduce
  let total = cart.reduce((sum, item) => {
    return sum + item.price * item.qty;
  }, 0);
 
  totalSpan.innerText = total.toFixed(2);
}
 
//  Remove from Cart
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}
 
