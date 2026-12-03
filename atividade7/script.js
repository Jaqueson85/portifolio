function aleatorio(){
    let min = 1, max = 100, dif = max - min, aleatorio = Math.random(), num = min + Math.trunc(dif * aleatorio), mostrar = document.getElementById('resultado');
    mostrar.innerHTML = `<p>Acabei de pensar no numero ${num}. </p>`
    if (num == 67){
        alert("farmou auraaaaaaaaaaaaaaaa!!!!!!!!!!!!!!!")
    }

}