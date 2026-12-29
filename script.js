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
    if (window.scrollY >= 5*blockh && window.scrollY<7*blockh){
        page4();
    }
    if (window.scrollY > 7*blockh && window.scrollY<8*blockh){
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
    helloblock.style.color= '#1E1F25'
    main.style.backgroundColor= '#EBEBE8'
    main2.style.backgroundColor= '#EBEBE8'
    imgblock.style.right = '40vw';
    helloblock.style.left = '40vw';
    imgblock.style.top = '10vh'
    img.style.borderColor= '#1E1F25'
    helloblock.style.fontSize='20px';
    helloblock.style.position = 'fixed';
    main2.style.position = 'fixed';
    imgblock.style.position = 'fixed';
    document.getElementById('scrolldown').style.display='none'
}
function page1(){
    if (helloblock.innerHTML == 'I am Ankit!'){
        helloblock.innerHTML = 'Hello!';
        imgblock.style.transform = 'translateX(0vw) translateY(0vh)';
        helloblock.style.transform = 'translateX(0vw) translateY(0vh)';
        main2.style.backgroundColor= '#1E1F25'
        main.style.backgroundColor= '#1E1F25'
        helloblock.style.color= 'whitesmoke'
        img.style.borderColor= 'whitesmoke'
        imgblock.style.right = '5vw';
        helloblock.style.left = '5vw';
        imgblock.style.top = '40vh';
        helloblock.style.fontSize='20px'
        helloblock.style.position = 'fixed';
        main2.style.position = 'fixed';
        imgblock.style.position = 'fixed';
        document.getElementById('scrolldown').style.display='block'

    }
}
function page3(){
    helloblock.innerHTML = 'And this is my portfolio!'
    main.style.backgroundColor = '#D4804F'
    main.style.color = '#555358'
    main2.style.color = '#555358'
    main2.style.backgroundColor= '#D4804F'
    imgblock.style.right = '40vw';
    helloblock.style.left = '60vw';
    helloblock.style.top ='50vh'
    imgblock.style.top = '40vh'
    img.style.borderColor= '#555358'
    helloblock.style.fontSize='20px'
    helloblock.style.position = 'fixed';
    main2.style.position = 'fixed';
    imgblock.style.position = 'fixed';
    document.getElementById('scrolldown').style.display='none'
    scrolled=false
}
let scrolled=false
function page4(){
    if (!scrolled){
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
        scrolled=true
    }
    setTimeout(()=>{
        helloblock.style.top = ' -30vh'
        document.getElementById('scrolldown').style.display='block'
        main.backgroundColor='#D7B8B0'
    },1500)
}

function page5(){
        main2.style.position = 'relative';
        imgblock.style.position = 'relative';
        document.getElementById('scrolldown').style.display='block'
        document.getElementById('scrolldown').style.position='relative'
        scrolled=false

}