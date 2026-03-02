let button = document.getElementById("generateBtn");
let input = document.getElementById("numberInput");
let result= document.getElementById("result");

button.onclick= generateTable;

function generateTable() {
    result.innerHTML="";
    let number =Number (input.value);
    for (let i = 1; i<10 ; i++) {
        let div = document.createElement("div");
        div.textContent=number + "x" + i + "=" +(number*i);
        result.appendChild(div);
        
    }
    
}