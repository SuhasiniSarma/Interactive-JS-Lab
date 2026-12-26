
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const gstRate = 5;



function addToCart(product){
    let item = cart.find(p => p.id == product.id);
    if (item){
      item.quantity++;
    }
    else{
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
  });
  }
  saveCart();
  displayCart();
}



function displayCart(){
  let cartDiv = document.getElementById("cart");
  cartDiv.innerHTML = "";

  let subtotal = 0;
  cart.forEach(function(item){
  let itemTotal = item.price * item.quantity;
  subtotal += itemTotal;
  cartDiv.innerHTML += `
  <div class="cart-item">
  <img src="${item.image}" width="80">
  <h3>${item.name}</h3>
  <p>Price: ₹${item.price}</p>
  <button onclick="decreaseQuantity(${item.id})">-</button>
  ${item.quantity}
  <button onclick="increaseQuantity(${item.id})">+</button>
  <p>Subtotal: ₹${itemTotal}</p>
  <button onclick="removeItem(${item.id})">Remove</button>

</div>
`;
});

  if(cart.length == 0){
    cartDiv.innerHTML = "Your cart is empty.";
}
 calculateBill(subtotal);
}


// Increase Quantity
function increaseQuantity(id){
  let item = cart.find(p => p.id == id);
    if(item){
        item.quantity++;
    }
  saveCart();
  displayCart();
}

function decreaseQuantity(id){
    let item = cart.find(p => p.id == id);
    if (item && item.quantity > 1) {
      item.quantity--;
    }
    saveCart();
    displayCart();
}

function removeItem(id){
  cart = cart.filter(p => p.id != id);

  saveCart();
  displayCart();
}




function calculateBill(subtotal){

  let gst = subtotal * gstRate / 100;
  let discount = subtotal * 10 / 100;
  let total = subtotal + gst - discount;

  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("gst").innerText = gst.toFixed(2);
  document.getElementById("discount").innerText = discount.toFixed(2);
  document.getElementById("final-total").innerText = total.toFixed(2);
}


function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}
