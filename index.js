let form=document.querySelector('#form');
let ajouter=document.querySelector('#ajouter')
let annuler=document.querySelector('#annuler');
let titre=document.querySelector('#titre');
let description=document.querySelector('#description');
let price=document.querySelector('#price');
async function AddProduct(event){
    event.preventDefault();
    try{let Request={
        "method":"POST",
        "headers":{
            "Content-Type":"application/json"
        },
        "body":JSON.stringify({
            "title":titre.value,
            "description":description.value,
            "price":price.value
        })
    }
    let url='https://fakestoreapi.com/products';
    let Response=await fetch(url,Request);
    let data=await Response.json();
    alert(data.id);}
    catch(error){
        alert("errror serveur.");
    }
}


form.addEventListener('submit',AddProduct);
