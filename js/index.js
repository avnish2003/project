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




//!featured work
document.querySelectorAll(".work-card video").forEach(video => {
    video.addEventListener("mouseenter", () => {
        video.play();
    });

    video.addEventListener("mouseleave", () => {
        video.pause();   // pause only, don't reset
    });
});


//!case study swap logic



//! our cretive hub
const track = document.getElementById("track");
const marquee = document.getElementById("marquee");
const cards = document.querySelectorAll(".card");

let pos = 0;
let speed = 0.6;
let paused = false;
let waitingForCenter = false;

function animate() {
  if (!paused) {
    pos -= speed;
    track.style.transform = `translateX(${pos}px)`;

    // infinite loop
    if (Math.abs(pos) > track.scrollWidth / 2) {
      pos = 0;
    }
  }

  if (waitingForCenter) checkCenter();

  requestAnimationFrame(animate);
}

function checkCenter() {
  const centerX = window.innerWidth / 2;

  cards.forEach(card => {
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;

    if (Math.abs(cardCenter - centerX) < 2) {
      paused = true;
      waitingForCenter = false;
    }
  });
}

marquee.addEventListener("mouseenter", () => {
  waitingForCenter = true;
});

marquee.addEventListener("mouseleave", () => {
  paused = false;
  waitingForCenter = false;
});

animate();


//! FAQ section
  const faqItems = document.querySelectorAll('.ms-faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.ms-faq-question');

    question.addEventListener('click', () => {
      // close other open FAQs
      faqItems.forEach(i => {
        if(i !== item){
          i.classList.remove('active');
        }
      });

      // toggle current
      item.classList.toggle('active');
    });
  });

