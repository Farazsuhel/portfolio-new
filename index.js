// Defensive: wait until DOM ready
document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const menuBtn = document.getElementById('menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Smooth scroll & close mobile menu
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href.startsWith('#') && href.length > 1) {
        e.preventDefault();
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
      if (mobileMenu && !mobileMenu.classList.contains('hidden')) {
        mobileMenu.classList.add('hidden');
      }
    });
  });

  // Contact form (connected with Web3Forms)
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');

  if (form) {
    form.addEventListener('submit', async function (e) {
      e.preventDefault(); // form ko manually handle karenge

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      // Basic validation
      if (!name || !email || !message) {
        showToast('Please fill all fields', 'error');
        return;
      }

      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailPattern.test(email)) {
        showToast('Please enter a valid email', 'error');
        return;
      }

      // Status text
      if (status) {
        status.textContent = 'Sending...';
        status.classList.remove('hidden');
      }

      // Web3Forms submit
      try {
        const formData = new FormData(form);

        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          body: formData
        });

        const result = await response.json();

        if (result.success) {
          if (status) status.textContent = 'Message sent successfully!';

          showToast('Message sent — thank you!', 'success');
          form.reset();

          setTimeout(() => {
            if (status) status.classList.add('hidden');
          }, 2500);
        } else {
          if (status) status.textContent = 'Something went wrong. Please try again.';
          showToast('Failed! Please try again.', 'error');
        }
      } catch (err) {
        if (status) status.textContent = 'Network error. Try again later.';
        showToast('Network error! Please try again.', 'error');
        console.error(err);
      }
    });
  }

  // Scroll reveal animation
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');

  if ('IntersectionObserver' in window && revealElements.length) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-show');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    revealElements.forEach(el => observer.observe(el));
  } else {
    // fallback: agar browser old ho
    revealElements.forEach(el => el.classList.add('reveal-show'));
  }

  // ensure images have alt
  document.querySelectorAll('img').forEach(img => {
    if (!img.getAttribute('alt')) img.setAttribute('alt', 'image');
  });
});

// showToast utility (UPGRADED)
function showToast(text, type = 'info') {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toast-message');
  const toastIcon = document.getElementById('toast-icon');

  if (!toast) return;

  // Text set karo
  if (toastMessage) {
    toastMessage.textContent = text;
  }

  // Icon & gradient based on type
  if (type === 'error') {
    if (toastIcon) toastIcon.textContent = '⚠️';
    toast.style.background =
      'linear-gradient(90deg,#ef4444,#b91c1c)';
  } else if (type === 'success') {
    if (toastIcon) toastIcon.textContent = '✅';
    toast.style.background =
      'linear-gradient(90deg,#22c55e,#16a34a)';
  } else {
    if (toastIcon) toastIcon.textContent = 'ℹ️';
    toast.style.background =
      'linear-gradient(90deg,#3b82f6,#2563eb)';
  }

  // Show + animate in
  toast.style.display = 'block';
  toast.classList.remove('opacity-0', 'translate-y-3');
  toast.classList.add('opacity-100', 'translate-y-0');

  // Hide after delay with animation
  setTimeout(() => {
    toast.classList.remove('opacity-100', 'translate-y-0');
    toast.classList.add('opacity-0', 'translate-y-3');
    setTimeout(() => {
      toast.style.display = 'none';
    }, 300); // animation duration ke baad hide
  }, 3200);
}
