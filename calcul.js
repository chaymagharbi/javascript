export class Calculator extends HTMLElement{
     shadow;
    constructor() {
        super();
        //  this.shadow=this.attachShadow({mode: 'open'});
         console.log("here 1")
             
    } 
connectedCallback(){
    console.log("here 2")
    this.innerHTML = `
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.5/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-SgOJa3DmI69IUzQ2PVdRZhwQ+dy64/BUtbMJw1MZ8t5HZApcHrRKUc4W0kG879m7" crossorigin="anonymous">
    <input type="number" id="num1" placeholder="Enter first number">
        <select id="operation">
        <option value="add">+</option>
        <option value="sub">-</option>
        <option value="mul">*</option>
        <option value="div">/</option>
        </select>
<input type="number" id="num2" placeholder="Enter second number">
        <button id="calculate" class="btn btn-primary">Calculate</button>
        <p id="result"></p>`; 
          
        this.querySelector('#calculate').addEventListener('click', () =>{
        console.log(this)
            const num1 = parseFloat(this.querySelector('#num1').value);
            const num2 = parseFloat(this.querySelector('#num2').value);
            alert(num1  + num2)
       
       
        })       
}
}

customElements.define('my-calculator', Calculator);
    