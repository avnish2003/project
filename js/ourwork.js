//! header
let lastScroll = 0;
const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    const current = window.pageYOffset;

    if (current > lastScroll && current > 100) {
        // scrolling down → hide
        header.classList.add("hide");
    } else {
        // scrolling up → show with black bg
        header.classList.remove("hide");
        header.classList.add("show");
    }

    if (current <= 50) {
        // at top → transparent
        header.classList.remove("show");
    }

    lastScroll = current;
});

//!service header dropdown
const services = document.querySelector('.services');

services.addEventListener('click', ()=>{
    services.classList.toggle('open');
});

document.addEventListener('click',(e)=>{
    if(!services.contains(e.target)){
        services.classList.remove('open');
    }
});




//!our work says
document.querySelectorAll('.video-card').forEach(card => {
  card.addEventListener('click', () => {

    const videoId = card.dataset.videoId;

    card.innerHTML = `
      <iframe
        src="https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0"
        allow="autoplay; encrypted-media"
        allowfullscreen>
      </iframe>
    `;
  });
});

