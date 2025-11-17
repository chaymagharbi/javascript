let B1=document.querySelector("#b1")
let B2=document.querySelector("#b2")

B1.addEventListener("click",function(){
    console.log(this)
})
B2.addEventListener("click",()=>{
    console.log(this)
})