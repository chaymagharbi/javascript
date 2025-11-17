let form=document.querySelector('#form');
let ajouter=document.querySelector('#ajouter')
let annuler=document.querySelector('#annuler');
let titre=document.querySelector('#titre');
let description=document.querySelector('#description');
let price=document.querySelector('#price');
let list=document.querySelector('#list');
async function UpdateProduct(){
    let url='https://fakestoreapi.com/products/';
    let Response=await fetch(url);
    let data=await Response.json();
    for(let p of data){
        let code=`<option value="${p.id}">${p.title}</option>`;
        list.innerHTML+=code;

    }
}
async function updateProduct(event){
    event.preventDefault();
    try{let Request={
        "method":"PUT",
        "headers":{
            "Content-Type":"application/json"
        },
        "body":JSON.stringify({
            "title":titre.value,
            "description":description.value,
            "price":price.value
        })
    }
    let url='https://fakestoreapi.com/products/'+list.value;
    let Response=await fetch(url,Request);
    let data=await Response.json();
    alert(data.id);}
    catch(error){
        alert("errror serveur.");
    }
}

document.addEventListener('DOMContentLoaded',UpdateProduct);
form.addEventListener('submit',updateProduct);
