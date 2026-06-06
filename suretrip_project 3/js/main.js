document.addEventListener('DOMContentLoaded', () => {
  // --- CUSTOM CURSOR ---
  const dot = document.createElement('div');
  dot.id = 'cur-dot';
  dot.innerHTML = '<div class="c-dot"></div>';
  
  const ring = document.createElement('div');
  ring.id = 'cur-ring';
  ring.innerHTML = '<div class="c-ring"></div>';

  document.body.appendChild(dot);
  document.body.appendChild(ring);
  
  document.addEventListener('mousemove', (e) => {
    dot.style.left = e.clientX + 'px';
    dot.style.top = e.clientY + 'px';
    setTimeout(() => {
      ring.style.left = e.clientX + 'px';
      ring.style.top = e.clientY + 'px';
    }, 50);
  });

  document.addEventListener('mousedown', () => {
    ring.querySelector('.c-ring').style.width = '30px';
    ring.querySelector('.c-ring').style.height = '30px';
    ring.querySelector('.c-ring').style.backgroundColor = 'rgba(255,255,255,0.1)';
  });
  document.addEventListener('mouseup', () => {
    ring.querySelector('.c-ring').style.width = '40px';
    ring.querySelector('.c-ring').style.height = '40px';
    ring.querySelector('.c-ring').style.backgroundColor = 'transparent';
  });

  // --- SCROLL ANIMATIONS ---
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.15 };
  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll('.').forEach(el => observer.observe(el));

  // --- FAQ ACCORDION ---
  document.querySelectorAll('.faq-item').forEach(item => {
    const question = item.querySelector('.faq-question');
    if(question) {
      question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        document.querySelectorAll('.faq-item').forEach(otherItem => otherItem.classList.remove('active'));
        if (!isActive) item.classList.add('active');
      });
    }
  });

  // --- MULTI-STEP BOOKING PORTAL LOGIC ---
  const steps = document.querySelectorAll('.booking-step-content');
  const indicators = document.querySelectorAll('.step-indicator');
  const nextBtns = document.querySelectorAll('.btn-next');
  const prevBtns = document.querySelectorAll('.btn-prev');

  function showStep(index) {
    steps.forEach((step, i) => {
      step.classList.toggle('active', i === index);
      indicators[i].classList.toggle('active', i <= index);
    });
  }

  nextBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if(idx + 1 < steps.length) showStep(idx + 1);
    });
  });

  prevBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      showStep(idx); // prev is index of the current button context - 1, which happens to be exactly `idx` because prevBtns starts at step 2 (index 1).
    });
  });

  // Option Selection logic
  document.querySelectorAll('.options-grid').forEach(grid => {
    const cards = grid.querySelectorAll('.option-card');
    cards.forEach(card => {
      card.addEventListener('click', () => {
        cards.forEach(c => c.classList.remove('selected'));
        card.classList.add('selected');
      });
    });
  });

});
