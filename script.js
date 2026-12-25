const helloblock = document.getElementById('helloblock')
const main2= document.getElementById('mainblock')
const main= document.getElementById('main2')
const imgblock= document.getElementById('imgblock')

let blockh = 90* window.innerHeight / 100;


window.addEventListener('scroll', function(){
    if (window.scrollY > blockh && window.scrollY<3*blockh){
        page2();
    }
    if (window.scrollY<blockh){
        page1();

    }
    if (window.scrollY > 3*blockh && window.scrollY<5*blockh){
        page3();
    }
})

function page2(){
    helloblock.innerHTML = 'I am Ankit!'
    main.style.backgroundColor= 'cyan'
    main2.style.backgroundColor= 'cyan'
    imgblock.style.transform = 'translateX(-20vw) translateY(-20vh)';
    helloblock.style.transform = 'translateX(10vw) translateY(10vh)';
}
function page1(){
    if (helloblock.innerHTML == 'I am Ankit!'){
        helloblock.innerHTML = 'Hello!';
        imgblock.style.transform = 'translateX(0vw) translateY(0vh)';
        helloblock.style.transform = 'translateX(0vw) translateY(0vh)';
        main2.style.backgroundColor= 'white'
        main.style.backgroundColor= 'white'

    }
}
function page3(){
    helloblock.innerHTML = 'And this is my portfolio'
}