let products=[

{
id:1,
vendor:"Vendor A",
name:"Laptop",
price:50000
},

{
id:2,
vendor:"Vendor B",
name:"Shoes",
price:2500
}

]

let list=document.getElementById("productList")

function showProducts(){

list.innerHTML=""

products.forEach(p=>{

list.innerHTML+=`

<div class="card">

<h3>${p.name}</h3>

<p>${p.vendor}</p>

<p>₹${p.price}</p>

<button onclick="addCart()">
Add Cart
</button>

</div>

`

})

}

function addCart(){
alert("Added")
}

showProducts()