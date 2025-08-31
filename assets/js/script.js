
let count = 1; 

document.getElementById("radio1").checked = true;


setInterval( function(){
    
    nextImage();
}, 5000)

function nextImage(){
    
    count++;
    if(count>3){
        count =1;
    }

    document.getElementById("radio"+count).checked = true;
}


var swiper = new Swiper(".swiper", {
    loop: true,
    granCursor: true,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true
      },
       breakpoints: {
    // when window width is >= 320px
    640: {
      slidesPerView: 1,
      spaceBetween: 18
    },
    // when window width is >= 480px
    768: {
      slidesPerView: 2,
      spaceBetween: 18
    },
    // when window width is >= 640px
    1188: {
      slidesPerView: 3,
      spaceBetween: 24
    }
  }
    });