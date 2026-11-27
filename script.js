function addToCart(name, price, qtyId){

let quantity =
parseInt(document.getElementById(qtyId).value);

if(quantity <=0 || isNaN(quantity)){
alert("Invalid Quantity");
return;
}

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

cart.push({
name,
price,
quantity,
amount: price * quantity
});

localStorage.setItem(
"cart",
JSON.stringify(cart)
);

alert("Added Successfully");
}

if(document.getElementById("cartItems")){

let cart =
JSON.parse(localStorage.getItem("cart")) || [];

let html="";
let amounts=[];

cart.forEach(item=>{

html+=`
<p>
${item.name}
|
Qty : ${item.quantity}
|
₹${item.amount}
</p>
`;

amounts.push(item.amount);

});

document.getElementById("cartItems").innerHTML =
html || "Cart is Empty";

let subtotal =
calculateCartTotal(amounts);

let discount =
calculateDiscount(subtotal);

let finalPayable =
calculateFinalPayable(subtotal);

document.getElementById("subtotal").innerText =
subtotal;

document.getElementById("discount").innerText =
discount;

document.getElementById("finalPayable").innerText =
finalPayable;
}