import './style.css'

document.addEventListener('DOMContentLoaded', () => {

  // ═══════════════════════ THEME TOGGLE ═══════════════════════
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = document.getElementById('theme-icon');
  const htmlElement = document.documentElement;

  // Check saved theme or use system preference (default to dark)
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  const currentTheme = savedTheme || 'dark'; // Defaulting to dark theme
  setTheme(currentTheme);

  themeToggle.addEventListener('click', () => {
    const isDark = htmlElement.getAttribute('data-theme') === 'dark';
    const newTheme = isDark ? 'light' : 'dark';
    setTheme(newTheme);
  });

  function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
      themeIcon.className = 'fas fa-sun';
    } else {
      themeIcon.className = 'fas fa-moon';
    }
  }


  // ═══════════════════════ MOBILE NAVIGATION ═══════════════════════
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navLinksList = document.querySelectorAll('.nav-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
  });

  // Close mobile menu when links are clicked
  navLinksList.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navLinks.classList.remove('active');
    });
  });


  // ═══════════════════════ NAVBAR SCROLL EFFECT ═══════════════════════
  const navbar = document.getElementById('navbar');
  
  function handleNavbarScroll() {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }
  
  window.addEventListener('scroll', handleNavbarScroll);
  handleNavbarScroll(); // Initial check


  // ═══════════════════════ TYPEWRITER EFFECT ═══════════════════════
  const typedTextEl = document.getElementById('typed-text');
  const roles = [
    'Laravel Developer',
    'Node.js Developer',
    'Backend Engineer',
    'Automation Specialist'
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typeSpeed = 100;
  
  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      // Deleting character
      typedTextEl.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typeSpeed = 50; // Deletes faster
    } else {
      // Typing character
      typedTextEl.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typeSpeed = 120 - Math.random() * 40; // Randomize slightly for realism
    }
    
    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full word
      isDeleting = true;
      typeSpeed = 2000; // Pause for 2s
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      typeSpeed = 500; // Pause before typing next word
    }
    
    setTimeout(type, typeSpeed);
  }
  
  if (typedTextEl) {
    type();
  }


  // ═══════════════════════ PROJECTS FILTER ═══════════════════════
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      
      const filter = btn.getAttribute('data-filter');
      
      projectCards.forEach(card => {
        const categories = card.getAttribute('data-category');
        
        if (filter === 'all' || categories.includes(filter)) {
          // Show project
          card.classList.remove('fade-out');
          card.classList.add('fade-in');
        } else {
          // Hide project
          card.classList.remove('fade-in');
          card.classList.add('fade-out');
        }
      });
    });
  });


  // ═══════════════════════ SCROLL REVEAL ANIMATIONS ═══════════════════════
  const revealElements = document.querySelectorAll('.reveal');
  
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Stop observing once revealed
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  revealElements.forEach(el => revealObserver.observe(el));


  // ═══════════════════════ NAVIGATION ACTIVE STATE ON SCROLL ══════════════
  const sections = document.querySelectorAll('section');
  const navLinkItems = document.querySelectorAll('.nav-link');
  
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.getAttribute('id');
        
        navLinkItems.forEach(link => {
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, {
    threshold: 0.4 // Active when 40% of the section is visible
  });
  
  sections.forEach(sec => sectionObserver.observe(sec));


  // ═══════════════════════ CONTACT FORM VALIDATION ═══════════════════════
  const contactForm = document.getElementById('contact-form');
  
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const subjectInput = document.getElementById('form-subject');
      const messageInput = document.getElementById('form-message');
      const submitBtn = document.getElementById('btn-submit');
      const successMsg = document.getElementById('form-success');
      
      let isValid = true;
      
      // Helper function to validate field
      function validateField(input, errorElId, validationFn, errorMsg) {
        const errorEl = document.getElementById(errorElId);
        const value = input.value.trim();
        
        if (!validationFn(value)) {
          input.classList.add('invalid');
          errorEl.textContent = errorMsg;
          errorEl.classList.add('visible');
          isValid = false;
        } else {
          input.classList.remove('invalid');
          errorEl.classList.remove('visible');
          errorEl.textContent = '';
        }
      }
      
      // Validate Name
      validateField(
        nameInput, 
        'error-name', 
        val => val.length > 0, 
        'Please enter your name.'
      );
      
      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      validateField(
        emailInput, 
        'error-email', 
        val => val.length > 0 ? emailRegex.test(val) : false, 
        val => val.length === 0 ? 'Please enter your email.' : 'Please enter a valid email address.'
      );
      
      // Validate Subject
      validateField(
        subjectInput, 
        'error-subject', 
        val => val.length > 0, 
        'Please enter a subject.'
      );
      
      // Validate Message
      validateField(
        messageInput, 
        'error-message', 
        val => val.length > 0, 
        'Please enter your message.'
      );
      
      // Submit Form (API post to Web3Forms)
      if (isValid) {
        // Disable form and submit button
        submitBtn.disabled = true;
        const originalBtnHTML = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        
        const formData = new FormData(contactForm);
        const accessKey = formData.get('access_key');
        
        if (accessKey === 'YOUR_ACCESS_KEY_HERE') {
          // If they haven't replaced the placeholder key, simulate success and show setup instructions
          setTimeout(() => {
            submitBtn.innerHTML = originalBtnHTML;
            submitBtn.disabled = false;
            
            const originalHTML = successMsg.innerHTML;
            successMsg.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Form works! Replace <code>YOUR_ACCESS_KEY_HERE</code> in <code>index.html</code> to receive emails.';
            successMsg.style.color = '#eab308';
            successMsg.style.borderColor = 'rgba(234, 179, 8, 0.3)';
            successMsg.style.backgroundColor = 'rgba(234, 179, 8, 0.1)';
            successMsg.classList.add('visible');
            contactForm.reset();
            
            setTimeout(() => {
              successMsg.classList.remove('visible');
              setTimeout(() => {
                successMsg.innerHTML = originalHTML;
                successMsg.style.color = '';
                successMsg.style.borderColor = '';
                successMsg.style.backgroundColor = '';
              }, 300);
            }, 6000);
          }, 1000);
        } else {
          // Real API call to Web3Forms
          fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
          })
          .then(async (response) => {
            const result = await response.json();
            if (response.status === 200) {
              successMsg.classList.add('visible');
              contactForm.reset();
              
              // Clear error classes just in case
              [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                input.classList.remove('invalid');
              });
              
              setTimeout(() => {
                successMsg.classList.remove('visible');
              }, 5000);
            } else {
              alert(result.message || 'Something went wrong. Please try again.');
            }
          })
          .catch(err => {
            console.error(err);
            alert('Unable to submit the form. Please check your network connection.');
          })
          .finally(() => {
            submitBtn.innerHTML = originalBtnHTML;
            submitBtn.disabled = false;
          });
        }
      }
    });
    
    // Clear validation styles on input change
    const inputs = contactForm.querySelectorAll('input, textarea');
    inputs.forEach(input => {
      input.addEventListener('input', () => {
        if (input.classList.contains('invalid')) {
          input.classList.remove('invalid');
          const errorEl = document.getElementById(`error-${input.name}`);
          if (errorEl) {
            errorEl.classList.remove('visible');
            errorEl.textContent = '';
          }
        }
      });
    });
  }
});
