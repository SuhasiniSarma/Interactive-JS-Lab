const products = [
{ id:1,
  name: "Masala Dosa",
  price: 30,
  image: "Food-itemImages/MasalaDosa.jpg"
},
{ id:2,
  name: "Veg Manchuria",
  price: 40,
  image: "Food-itemImages/VegManchuria.avif"
},
{ id:3,
  name: "Veg Noodles",
  price: 40,
  image: "Food-itemImages/VegNoodles.jpg"
},
{ id:4,
  name: "Veg Fried Rice",
  price: 40,
  image: "Food-itemImages/VegFriedRice.webp"
},
{ id:5,
  name: "Veg Parota",
  price: 25,
  image: "Food-itemImages/VegParota.webp"
},
{ id:6,
  name: "Puri",
  price: 25,
  image: "Food-itemImages/Puri.webp"
}
];

function displayProducts() {
    const menu = document.getElementById("menuItems");
    menu.innerHTML = "";
    products.forEach(function(product, index) {
        menu.innerHTML += `
         <div class="food-item">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>Price: ₹${product.price}</p>
        <button class="order-btn" data-index="${index}">Add to Cart</button>
        </div>
        `;
      });
}
