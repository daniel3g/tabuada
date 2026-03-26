const select = document.getElementById("select")
const button = document.getElementById("button")

function gerarTabuada(){
    const tabuada = 9
    let n = 0

    while(n <= 10){
        console.log(n * tabuada)
        n = n + 1
    }
    console.log("Saí do laço")
}

button.addEventListener("click", gerarTabuada)









//while; do while; for

