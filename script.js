const startButton = document.getElementById("startBtn");
startButton.addEventListener("click", function(){
   const variablesSection = document.getElementById("variables");
   variablesSection.scrollIntoView({ behavior: "smooth" });
});


const codeEditor = document.getElementById("codeEditor");
const runButton = document.getElementById("runBtn");
const output = document.getElementById("output");

runButton.addEventListener("click", function(){
  const code = codeEditor.value;
  output.textContent = "";
  const logs = [];
  const customConsole ={

    log: function(...arg){
    const message = arg.map(function(value){
    if (typeof value === "object" && value !== null) {
        return JSON.stringify(value);
    }
    return String(value);
}).join(" ");
logs.push(message);
}
};

try{
const execute = new Function("console", code);
execute(customConsole);
output.textContent = logs.join("\n");
}

catch(error){
output.textContent = error.name + ": " + error.message;
}
});


const clearButton = document.getElementById("clearBtn");
clearButton.addEventListener("click", function(){
   codeEditor.value = "";
   output.textContent = "Your output will appear here...";
});


displayCart();

document.getElementById("menu").onclick = function(event){
  if (event.target.classList.contains("order-btn")){
    let button = event.target;
    let product ={
      id: Number(button.dataset.id),
      name: button.dataset.name,
      price: Number(button.dataset.price),
      image: button.parentElement.querySelector("img").getAttribute("src")
};

addToCart(product);
}
};


document.getElementById("orderBtn").onclick = function(){
  if (cart.length == 0){
    alert("Your cart is empty!");
}

else if (confirm("Do you want to place your order?")){
let name = prompt("Enter your name:");
if (name != null && name.trim() != ""){
alert("Thank you " + name + "! Your order has been placed successfully.");



cart = [];
saveCart();
displayCart();
}
}
};



//TypeWriter.js
let typewriter=new Typewriter('#typewriterJS', {
  loop:true,
  delay:50,
});

typewriter
  .typeString("Welcome to RGUKT Canteen!!")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Where you can feel the fresh aroma of the food")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Taste the aroma")
  .pauseFor(1500)
  .deleteAll()
  .typeString("Eat delicious food!!!!")
  .pauseFor(1500)
  .deleteAll()
  .start();




//Anime.js
console.log("Script started");
console.log("Anime.js:", typeof anime);
let items = document.querySelectorAll(".food-item");
console.log("Food items found:", items.length);

anime({
    targets: items,
    opacity: [0, 1],
    translateY: [40, 0],
    duration: 1000,
    delay: anime.stagger(200),
    easing: "easeOutQuad"
});



particlesJS("particles-js", {
particles: {
    number: {
        value: 80
    },
    color: {
        value: "#8b3a24"
    },
    shape: {
        type: "circle"
    },
    opacity: {
        value: 0.5
    },
    size: {
        value: 3
    },
    move: {
        enable: true,
        speed: 1
    }
}
});