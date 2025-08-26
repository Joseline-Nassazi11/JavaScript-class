//What are events? Is a triggered action by a user or browser which can result into signals, notifications .e.t.c

//key words used in events 
//1. Event listening : Click= (button are always watching/listening to an event )
//2. Event handling : Is that function that happens after listening.

// let button = document.getElementById("btn");//for selecting the button

// button.addEventListener("click", ()=>  //this line is for adding a function to the button
//     window.alert("You have clicked the button")
// );



// let total = document.getElementById("total");

// let calcBtn = document.getElementById("calcBtn");

// function updateTotal(){
//     let price = Number(document.getElementById("price").value);

//     let qty = Number(document.getElementById("qty").value);
//     let cost =price * qty;
    
//     total.textContent = `Total: UGX  ${cost.toLocaleString()}`;
//     return;
// };

// calcBtn.addEventListener("click", updateTotal);// problem : declaring price and cost outside the function



// correction for the above
const form = document.getElementById("orderForm")
const furniture = document.getElementById("furniture")
const customer = document.getElementById("customer")

const total = document.getElementById("total");

const calcBtn = document.getElementById("calcBtn");

function updateTotal() {
  const price = Number(document.getElementById("price").value);
  const qty = Number(document.getElementById("qty").value);

  const cost = price * qty;
  total.textContent = `Total: UGX " ${cost.toLocaleString()}UGX`;
}

// calcBtn.
qty.addEventListener("input", updateTotal);
price.addEventListener("input", updateTotal);



