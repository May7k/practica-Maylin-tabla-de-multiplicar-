let button = document.getElementById("generateBtn");
let container = document.getElementById("numbers");

button.onclick=  countdow;

function countdow() {
    container.textContent="";
    let i = 10;

    while (i>=1) {
        let div = document.createElement("div");
        div.textContent=i;
        container.appendChild(div);
        i--
        
    }
    
}