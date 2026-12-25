const helloblock = document.getElementById('helloblock')

let blockh = 80* window.innerHeight / 100;


window.addEventListener('scroll', function(){
    if (window.scrollY > 200){
        helloblock.innerHTML='check'
    }
})