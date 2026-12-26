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
    if (window.scrollY > 5*blockh && window.scrollY<7*blockh){
        page4();
    }
    if (window.scrollY > 7*blockh && window.scrollY<9*blockh){
        page5();
    }
})

document.getElementById('projects').addEventListener('click', function(){
    window.scrollTo({
        top: 6*blockh,
        behavior: "instant",
    });
})

function page2(){
    helloblock.innerHTML = 'I am Ankit!'
    helloblock.style.color= '#EBEBE8'
    main.style.backgroundColor= '#1E1F25'
    main2.style.backgroundColor= '#1E1F25'
    imgblock.style.right = '40vw';
    helloblock.style.left = '40vw';
    imgblock.style.top = '10vh'
    img.style.borderColor= '#EBEBE8'
    helloblock.style.fontSize='20px';
    helloblock.style.position = 'fixed';
    main2.style.position = 'fixed';
    imgblock.style.position = 'fixed';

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
        imgblock.style.right = '5vw';
        helloblock.style.left = '5vw';
        imgblock.style.top = '40vh';
        helloblock.style.fontSize='20px'
        helloblock.style.position = 'fixed';
        main2.style.position = 'fixed';
        imgblock.style.position = 'fixed';
    }
}
function page3(){
    helloblock.innerHTML = 'And this is my portfolio!'
    main.style.backgroundColor = 'cyan'
    main.style.color = 'whitesmoke'
    main2.style.backgroundColor= '#1E1F25'
    imgblock.style.right = '40vw';
    helloblock.style.left = '60vw';
    helloblock.style.top ='50vh'
    imgblock.style.top = '40vh'
    img.style.borderColor= '#EBEBE8'
    helloblock.style.fontSize='20px'
    helloblock.style.position = 'fixed';
    main2.style.position = 'fixed';
    imgblock.style.position = 'fixed';
}

function page4(){
    helloblock.innerHTML = 'PROJECTS'
    helloblock.style.fontSize= '18vw'
    main.style.backgroundColor = '#E8F1FF'
    helloblock.style.color = '#7CA5FF';
    imgblock.style.right= '100vw';
    helloblock.style.left = '0';
    helloblock.style.top = '40vh';
    helloblock.style.position = 'fixed';
    main2.style.position = 'fixed';
    imgblock.style.position = 'fixed';
}

function page5(){
    helloblock.style.top = ' -30vh'
    setTimeout(()=>{
        helloblock.style.position = 'relative';
        main2.style.position = 'relative';
        imgblock.style.position = 'relative';
    },2000)
}