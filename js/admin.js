function addProduct(){

let name = document.getElementById("name").value;
let price = document.getElementById("price").value;
let image = document.getElementById("image").value;

let newProduct = {
id: Date.now(),
name: name,
price: price,
image: image
};

products.push(newProduct);

alert("Product added successfully!");

}
