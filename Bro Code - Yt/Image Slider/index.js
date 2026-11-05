// const images = document.getElementsByClassName('images');
// const image1 = document.getElementById('image1');
// const image2 = document.getElementById('image2');
// const image3 = document.getElementById('image3');
// const image4 = document.getElementById('image4');
// const image5 = document.getElementById('image5');
// const display = document.getElementById('display');

// let index = 2;

// function slideLeft(){
    
//     // display.innerHTML = images[2];
//     images.array.forEach(element => {
//         element.style.display = 'none';
//     });
    
// }
// function slideRight(){

// }
const slides = document.querySelectorAll('.slides img');
let slideIndex = 0;
let intervalId = null;

//initializeSlider();
document.addEventListener('DOMContentLoaded', initializeSlider);

function initializeSlider(){
    if(slides.length>0){
         slides[slideIndex].classList.add('displaySlide');
         intervalId = setInterval(slideRight, 5000);
    }
   
}
function showSlide(index){
    if(index >= slides.length){
        slideIndexs = 0;
    }else if(index<=0){
        slideIndex = slides.length - 1;
    }
    slides.forEach(slide=>{
        slide.classList.remove('displaySlide')
    });
    slides[slideIndex].classList.add('displaySlide');
}

function slideLeft(){
    
    slideIndex--;
    showSlide(slideIndex);
    
}
function slideRight(){
    slideIndex++;
    showSlide(slideIndex);
}