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

//! automatic number counter

const counters = document.querySelectorAll('.stat h2');

const startCounter = (counter) => {
  const target = +counter.getAttribute('data-target');
  let count = 0;
  const speed = target / 100;

  const update = () => {
    count += speed;
    if(count < target){
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(update);
    } else {
      counter.innerText = target;
    }
  };
  update();
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      startCounter(entry.target);
      observer.unobserve(entry.target);
    }
  });
},{ threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));
