const helloblock = document.getElementById('helloblock')
const main2= document.getElementById('mainblock')
const main= document.getElementById('main2')
const imgblock= document.getElementById('imgblock')
const img = document.getElementById('bg')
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
    helloblock.style.color= '#EBEBE8'
    main.style.backgroundColor= '#1E1F25'
    main2.style.backgroundColor= '#1E1F25'
    imgblock.style.transform = 'translateX(-30vw) translateY(-30vh)';
    helloblock.style.transform = 'translateX(20vw) translateY(20vh)';
    img.style.borderColor= '#EBEBE8'
}
function page1(){
    if (helloblock.innerHTML == 'I am Ankit!'){
        helloblock.innerHTML = 'Hello!';
        imgblock.style.transform = 'translateX(0vw) translateY(0vh)';
        helloblock.style.transform = 'translateX(0vw) translateY(0vh)';
        main2.style.backgroundColor= 'white'
        main.style.backgroundColor= 'white'
        helloblock.style.color= '#1E1F25'
        img.style.borderColor= '#1E1F25'

    }
}
function page3(){
    helloblock.innerHTML = 'And this is my portfolio'
    main.style.backgroundColor = 'cyan'
    main.style.color = 'whitesmoke'
    imgblock.style.transform = 'translateX(-40vw)'
    helloblock.style.transform = 'translateX(40vw)'
}