let name = document.getElementById("productName");
let price = document.getElementById('productPrice');
let categ = document.getElementById('productCateg');
let desc = document.getElementById('productDesc');
let count = document.getElementById('productCount');
let addProduct = document.getElementById('addProduct');
let productContainer;
//  array to save all product or object
if (localStorage.products == null) {
  productContainer = [];
} else {
  productContainer = JSON.parse(localStorage.getItem("products"));
  displayProduct();
}





addProduct.addEventListener("click", function(){
    var product = {
        name: productName.value,
        price: productPrice.value,
        categ: productCateg.value,
        desc: productDesc.value,
        count: productCount.value
    }

    if (product.count > 1) { //100
        for (var i = 0; i < product.count; i++) {
            productContainer.push(product)
            clearInput();
            displayProduct();
        }
    }
    else {
        productContainer.push(product)
        clearInput();
        displayProduct();
    }
    window.localStorage.setItem("products", JSON.stringify(productContainer));
});



function displayProduct(){
    var productList = "";
    for (let i = 0; i < productContainer.length; i++) {
        productList += `
        <tr>
            <td>${i + 1}</td>
            <td>${productContainer[i].name}</td>
            <td>${productContainer[i].price}</td>
            <td>${productContainer[i].categ}</td>
            <td>${productContainer[i].desc}</td>
            <td><button class="btn btn-danger" onclick="deleteItem(${i})">Delete</button></td>
            <td><button class="btn btn-warning" onclick="update(${i})">Update</button></td>
        </tr>
        `;
    }
    document.getElementById("tbody").innerHTML = productList;
}
displayProduct();

function deleteAll(){
    productContainer.splice(0);
    localStorage.clear();
    displayProduct();
}


function deleteItem(i){
    productContainer.splice(i, 1);
    localStorage.setItem("products", JSON.stringify(productContainer));
    displayProduct();
}

function clearInput(){
    productName.value = "";
    productPrice.value = "";
    productCateg.value = "";
    productCount.value = "";
    productDesc.value = "";
}

function searchProduct(kelma){
    var productList2= ``;
    for (let i = 0; i < productContainer.length; i++) {
        if(productContainer[i].name.includes(kelma.trim()) == true){
            productList2 +=` <tr>
            <td>${i + 1}</td>
            <td>${productContainer[i].name}</td>
            <td>${productContainer[i].price}</td>
            <td>${productContainer[i].categ}</td>
            <td>${productContainer[i].desc}</td>
            <td><button class="btn btn-danger" onclick="deleteItem(${i})">Delete</button></td>
            <td><button class="btn btn-warning" onclick="update(${i})">Update</button></td>
            </tr>
            `
    };
    };
    document.getElementById('tbody').innerHTML = productList2;
};


//  update value of product row

let update = (i) => {
  const product = productContainer[i];
  if(!product) return;
  

  // Ask for each field (same as your HTML form)
  const name = prompt("Enter product name:", product.name);
  if (name === null || !name.trim()) return;

  const price = prompt("Enter price:", product.price);
  if (price === null || isNaN(price)) return;

  const categ = prompt("Enter category:", product.categ);
  if (categ === null || !categ.trim()) return;

  const desc = prompt("Enter description:", product.desc);
  if (desc === null || !desc.trim()) return;

  // Update the product
  productContainer[i] = {
    name: name.trim(),
    price: parseFloat(price),
    categ: categ.trim(),
    desc: desc.trim(),
    count: 1,
  };
  
  localStorage.setItem("products", JSON.stringify(productContainer));
  displayProduct();
};