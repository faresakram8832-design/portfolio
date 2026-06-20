document.addEventListener('DOMContentLoaded', () => {
    // Music Player Control
  const musicBtn = document.getElementById('musicBtn');
  const bgMusic = document.getElementById('bgMusic');
  let isPlaying = false;

  const musicVisualizer = document.getElementById('musicVisualizer');
  const musicPlayIcon = document.getElementById('musicPlayIcon');
  
  if (musicBtn) {
    musicBtn.addEventListener('click', () => {
      if (isPlaying) {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        if(musicPlayIcon) musicPlayIcon.style.display = 'inline-block';
        if(musicVisualizer) musicVisualizer.style.display = 'none';
        isPlaying = false;
      } else {
        bgMusic.play();
        musicBtn.classList.add('playing');
        if(musicPlayIcon) musicPlayIcon.style.display = 'none';
        if(musicVisualizer) musicVisualizer.style.display = 'flex';
        isPlaying = true;
      }
    });
  }
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      menuToggle.classList.toggle('active');
    });

    document.addEventListener('click', (e) => {
      if (!menuToggle.contains(e.target) && !navLinks.contains(e.target)) {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
      }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
      link.addEventListener('click', (e) => {
        navLinks.classList.remove('active');
        menuToggle.classList.remove('active');
        
        e.preventDefault();
        const target = document.querySelector(link.getAttribute('href'));
        if (target) {
          const offset = 80;
          const targetPosition = target.offsetTop - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
        
        document.querySelectorAll('.nav-links a').forEach(l => l.classList.remove('active'));
        link.classList.add('active');
      });
    });

    const sections = document.querySelectorAll('section');
    
    const observerOptions = {
      threshold: 0.15,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    sections.forEach(section => {
      observer.observe(section);
    });

    const navbar = document.getElementById('navbar');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll > 100) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
      
      lastScroll = currentScroll;
    });

    window.addEventListener('scroll', () => {
      let current = '';
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
          current = section.getAttribute('id');
        }
      });

      document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
          link.classList.add('active');
        }
      });
    });

    // ===== NEW UPGRADES =====

    // Preloader - Cinematic Curtain Reveal
    window.addEventListener('load', () => {
      const preloader = document.getElementById('preloader');
      setTimeout(() => {
        if(preloader) preloader.classList.add('loaded');
        document.body.classList.add('site-loaded'); // Trigger hero cinematic transition
        setTimeout(() => {
          if(preloader) preloader.style.display = 'none';
        }, 1200);
      }, 800); // Allow time for the logo to type out or be read
    });

    // Custom Cursor - Magnetic & Blend Mode
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');
    
    if (cursorDot && cursorOutline && window.matchMedia("(min-width: 769px)").matches) {
      window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
          left: `${posX}px`,
          top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
      });

      // Magnetic Effect on Hoverable elements
      document.querySelectorAll('a, button, .bento-card, .work-item').forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursorDot.classList.add('magnetic');
          cursorOutline.classList.add('magnetic');
        });
        el.addEventListener('mouseleave', () => {
          cursorDot.classList.remove('magnetic');
          cursorOutline.classList.remove('magnetic');
        });
      });
      
      // Add hover effect for interactive elements
      document.querySelectorAll('a, button, .cursor-pointer, .music-btn, .filter-btn').forEach(el => {
        el.addEventListener('mouseenter', () => {
          cursorOutline.style.width = '60px';
          cursorOutline.style.height = '60px';
          cursorOutline.style.backgroundColor = 'rgba(212, 165, 116, 0.1)';
        });
        el.addEventListener('mouseleave', () => {
          cursorOutline.style.width = '40px';
          cursorOutline.style.height = '40px';
          cursorOutline.style.backgroundColor = 'transparent';
        });
      });
    }

    // Scroll Progress
    const scrollProgress = document.getElementById('scrollProgress');
    window.addEventListener('scroll', () => {
      const totalScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${(totalScroll / windowHeight) * 100}%`;
      if(scrollProgress) scrollProgress.style.width = scroll;
    });

    // Theme Toggle
    const themeToggle = document.getElementById('themeToggle');
    if(themeToggle) {
      const themeIcon = themeToggle.querySelector('i');
      
      // Check saved theme
      const savedTheme = localStorage.getItem('portfolioTheme');
      if (savedTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
      }

      themeToggle.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'light') {
          document.body.removeAttribute('data-theme');
          themeIcon.classList.replace('fa-sun', 'fa-moon');
          localStorage.setItem('portfolioTheme', 'dark');
        } else {
          document.body.setAttribute('data-theme', 'light');
          themeIcon.classList.replace('fa-moon', 'fa-sun');
          localStorage.setItem('portfolioTheme', 'light');
        }
      });
    }

    // Typed.js Initialization
    if (typeof Typed !== 'undefined') {
      new Typed('#typed-text', {
        strings: ['Digital Marketing Specialist', 'Account Manager', 'Team Leader', 'Brand Strategist'],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true
      });
    }

    // Particles.js Initialization — Desktop Only
    const isMobile = window.matchMedia('(max-width: 768px)').matches;
    if (typeof particlesJS !== 'undefined' && !isMobile) {
      particlesJS('particles-js', {
        "particles": {
          "number": { "value": 40, "density": { "enable": true, "value_area": 800 } },
          "color": { "value": "#d4a574" },
          "shape": { "type": "circle" },
          "opacity": { "value": 0.2, "random": false },
          "size": { "value": 3, "random": true },
          "line_linked": { "enable": true, "distance": 150, "color": "#d4a574", "opacity": 0.1, "width": 1 },
          "move": { "enable": true, "speed": 1.5, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
          "detect_on": "window",
          "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
          "modes": { "grab": { "distance": 180, "line_linked": { "opacity": 0.4 } }, "push": { "particles_nb": 3 } }
        },
        "retina_detect": true
      });
    }

    // Portfolio Filtering
    const filterBtns = document.querySelectorAll('.filter-btn');
    const workItems = document.querySelectorAll('.work-item, .work-item-image');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from all
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add to clicked
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        workItems.forEach(item => {
          if (filter === 'all' || item.getAttribute('data-category') === filter) {
            item.classList.remove('hidden');
            // Small timeout to allow display to apply before opacity changes for smooth transition
            setTimeout(() => {
                item.style.opacity = "1";
            }, 50);
          } else {
            item.style.opacity = "0";
            setTimeout(() => {
                item.classList.add('hidden');
            }, 300);
          }
        });
      });
    });

    // Parallax Effect — Desktop Only
    if (!isMobile) {
      const heroImage = document.querySelector('.hero-image-main');
      const heroText = document.querySelector('.hero-text');
      window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (heroImage && scrollY < window.innerHeight) {
          heroImage.style.transform = `translateY(${scrollY * 0.15}px)`;
          heroText.style.transform = `translateY(${scrollY * 0.08}px)`;
        }
      });
    }

    // Magnetic Buttons
    const magnets = document.querySelectorAll('.btn, .music-btn');
    magnets.forEach(magnet => {
      magnet.addEventListener('mousemove', function(e) {
        const position = magnet.getBoundingClientRect();
        const x = e.clientX - position.left - position.width / 2;
        const y = e.clientY - position.top - position.height / 2;
        magnet.style.transform = `translate(${x * 0.3}px, ${y * 0.4}px)`;
      });
      magnet.addEventListener('mouseout', function() {
        magnet.style.transform = 'translate(0px, 0px)';
      });
    });

    // Spotlight Effect Tracking
    const spotlightCards = document.querySelectorAll('.bento-card, .work-item');
    spotlightCards.forEach(card => {
      // Dynamically add the spotlight element
      const spotlight = document.createElement('div');
      spotlight.className = 'spotlight';
      card.appendChild(spotlight);

      card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
      });
    });

    // Case Study Drawer Modal
    const drawerOverlay = document.getElementById('drawerOverlay');
    const projectDrawer = document.getElementById('projectDrawer');
    const drawerClose = document.getElementById('drawerClose');
    const drawerTitle = document.getElementById('drawerTitle');
    const drawerLink = document.getElementById('drawerLink');
    
    const workLinks = document.querySelectorAll('.work-item a, .work-item-image');
    
    const drawerImage = document.getElementById('drawerImage');
    
    function openDrawer(title, href, imgSrc) {
      if(drawerTitle) drawerTitle.textContent = title || "Project Case Study";
      if(drawerLink) {
        if(href) {
            drawerLink.href = href;
            drawerLink.style.display = 'inline-block';
        } else {
            drawerLink.style.display = 'none';
        }
      }
      if(drawerImage) {
        if(imgSrc) {
            drawerImage.src = imgSrc;
            drawerImage.style.display = 'block';
        } else {
            drawerImage.style.display = 'none';
        }
      }
      
      if(drawerOverlay) drawerOverlay.classList.add('active');
      if(projectDrawer) projectDrawer.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop scrolling
    }
    
    function closeDrawer() {
      if(drawerOverlay) drawerOverlay.classList.remove('active');
      if(projectDrawer) projectDrawer.classList.remove('active');
      document.body.style.overflow = 'auto'; // Re-enable scrolling
    }
    
    workLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        let href = null;
        let title = "Case Study";
        let imgSrc = null;
        
        if (link.tagName.toLowerCase() === 'a') {
          href = link.getAttribute('href');
          const datasetTitle = link.parentElement.getAttribute('data-title');
          if (datasetTitle) title = datasetTitle;
          const img = link.querySelector('img');
          if (img) imgSrc = img.getAttribute('src');
        } else {
          const datasetTitle = link.getAttribute('data-title');
          if (datasetTitle) title = datasetTitle;
          const img = link.querySelector('img');
          if (img) imgSrc = img.getAttribute('src');
        }
        
        openDrawer(title, href, imgSrc);
      });
    });
    
    if(drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if(drawerOverlay) drawerOverlay.addEventListener('click', closeDrawer);

    // Mouse Glow Tracking
    const mouseGlow = document.getElementById('mouseGlow');
    if (mouseGlow) {
      document.addEventListener('mousemove', (e) => {
        mouseGlow.style.left = e.clientX + 'px';
        mouseGlow.style.top = e.clientY + 'px';
      });
    }

    // Scroll Reveal Intersection Observer
    const revealItems = document.querySelectorAll('.reveal-item');
    if (revealItems.length > 0) {
      const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // stop observing once revealed
            revealObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
      
      revealItems.forEach(item => {
        revealObserver.observe(item);
      });
    }

    // ==========================================
    // NEW UPGRADES: Contact Form & Copy Email
    // ==========================================
    const toastNotif = document.getElementById('toastNotif');
    
    function showToast(msg) {
      if (!toastNotif) return;
      toastNotif.textContent = msg;
      toastNotif.classList.add('show');
      setTimeout(() => {
        toastNotif.classList.remove('show');
      }, 3000);
    }

    // Copy Email
    const copyEmailBtn = document.getElementById('copyEmailBtn');
    if (copyEmailBtn) {
      copyEmailBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const email = "faresakrm944@gmail.com";
        navigator.clipboard.writeText(email).then(() => {
          showToast("✓ Email Copied!");
        }).catch(err => {
          console.error("Could not copy text: ", err);
        });
      });
    }

    // Dynamic Contact Form to WhatsApp
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('contactName');
        const emailInput = document.getElementById('contactEmail');
        const subjectInput = document.getElementById('contactSubject');
        const messageInput = document.getElementById('contactMessage');
        
        // Basic validation
        let isValid = true;
        [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
          if (!input.value.trim()) {
            input.classList.add('error');
            isValid = false;
          } else {
            input.classList.remove('error');
          }
        });

        if (!isValid) {
          showToast("Please fill out all required fields.");
          return;
        }

        // Format WhatsApp Message
        const rawMessage = `Hello Fares! 🚀\n\n*Name:* ${nameInput.value}\n*Email:* ${emailInput.value}\n*Subject:* ${subjectInput.value}\n\n*Message:*\n${messageInput.value}`;
        const encodedMessage = encodeURIComponent(rawMessage);
        const phoneNumber = "201277188784";
        
        // Open WhatsApp
        window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, '_blank');
        
        // Show success
        showToast("✓ Redirecting to WhatsApp...");
        contactForm.reset();
      });
      
      // Remove error class on type
      contactForm.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => {
          input.classList.remove('error');
        });
      });
    }

    // ==========================================
    // UI/UX MICRO-INTERACTIONS
    // ==========================================

    // 1. Lenis Smooth Scroll — Desktop Only (mobile uses native scroll for speed)
    if (typeof Lenis !== 'undefined' && !isMobile) {
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        direction: 'vertical',
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
        infinite: false,
      })

      function raf(time) {
        lenis.raf(time)
        requestAnimationFrame(raf)
      }
      requestAnimationFrame(raf)
    }

    // 2. Vanilla Tilt 3D Effect (Desktop Only)
    if (typeof VanillaTilt !== 'undefined' && window.matchMedia("(min-width: 769px)").matches) {
      VanillaTilt.init(document.querySelectorAll(".bento-card, .work-item, .work-item-image"), {
        max: 5,
        speed: 400,
        glare: true,
        "max-glare": 0.05,
        scale: 1.01
      });
    }

    // 3. Text Scramble Effect (Hacker Effect) on Nav Links
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const scrambleElements = document.querySelectorAll('.nav-links a, .jumbo-link, .cv-btn, .logo');
    
    scrambleElements.forEach(el => {
      el.addEventListener('mouseenter', event => {
        let iterations = 0;
        const target = event.target;
        // Don't scramble icons
        if(target.querySelector('i')) return;
        
        const originalText = target.dataset.text || target.innerText;
        if (!target.dataset.text) target.dataset.text = originalText;
        
        clearInterval(target.dataset.intervalId);
        
        target.dataset.intervalId = setInterval(() => {
          target.innerText = originalText.split("")
            .map((letter, index) => {
              if(index < iterations) {
                return originalText[index];
              }
              return letters[Math.floor(Math.random() * 26)]
            })
            .join("");
          
          if(iterations >= originalText.length) {
            clearInterval(target.dataset.intervalId);
            target.innerText = originalText;
          }
          iterations += 1 / 2;
        }, 30);
      });
    });

    // ==========================================
    // BACK TO TOP BUTTON
    // ==========================================
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
      window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
          backToTopBtn.classList.add('visible');
        } else {
          backToTopBtn.classList.remove('visible');
        }
      });
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // ==========================================
    // STICKY MOBILE CTA (show after hero)
    // ==========================================
    const stickyMobileCta = document.getElementById('stickyMobileCta');
    if (stickyMobileCta && isMobile) {
      const heroSection = document.getElementById('home');
      const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) {
            stickyMobileCta.classList.add('visible');
          } else {
            stickyMobileCta.classList.remove('visible');
          }
        });
      }, { threshold: 0.1 });
      if (heroSection) heroObserver.observe(heroSection);
    }

    // ==========================================
    // SHARE PORTFOLIO BUTTON
    // ==========================================
    const shareBtn = document.getElementById('sharePortfolioBtn');
    if (shareBtn) {
      shareBtn.addEventListener('click', async () => {
        const shareData = {
          title: 'Fares Akram — Digital Marketing Portfolio',
          text: 'Check out Fares Akram\'s amazing portfolio! Account Manager & Brand Strategy Specialist.',
          url: window.location.href
        };
        if (navigator.share) {
          try {
            await navigator.share(shareData);
          } catch (err) {
            // User cancelled
          }
        } else {
          // Fallback: copy link
          navigator.clipboard.writeText(window.location.href).then(() => {
            showToast('✓ Portfolio link copied!');
          });
        }
        // Dynamic Color Themes
    const themeBtns = document.querySelectorAll('.theme-btn');
    if (themeBtns.length > 0) {
      const root = document.documentElement;
      themeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          themeBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          const color = btn.getAttribute('data-color');
          root.style.setProperty('--highlight', color);
          // Also update particles if they exist
          if (window.pJSDom && window.pJSDom.length > 0) {
            window.pJSDom[0].pJS.particles.color.value = color;
            window.pJSDom[0].pJS.particles.line_linked.color = color;
            window.pJSDom[0].pJS.fn.particlesRefresh();
          }
        });
      });
    }

    // Inner Image Parallax (Mask Parallax)
    // First, wrap images via JS
    document.querySelectorAll('.work-item img, .work-item-image img').forEach(img => {
      if (!img.parentElement.classList.contains('parallax-wrap')) {
        const wrap = document.createElement('div');
        wrap.className = 'parallax-wrap';
        img.parentNode.insertBefore(wrap, img);
        wrap.appendChild(img);
        img.classList.add('parallax-img');
      }
    });

    const parallaxImgs = document.querySelectorAll('.parallax-img');
    if (parallaxImgs.length > 0 && !isMobile) {
      window.addEventListener('scroll', () => {
        parallaxImgs.forEach(img => {
          const rect = img.parentElement.getBoundingClientRect();
          // Only animate if in viewport
          if (rect.top < window.innerHeight && rect.bottom > 0) {
            // Calculate progress based on position in viewport
            const progress = 1 - (rect.top / window.innerHeight);
            // Move image between 0 and -20% (assuming image is 130% height)
            const yOffset = -20 * progress;
            img.style.transform = `translateY(${yOffset}%)`;
          }
        });
      });
    }

    // Interactive Image Trail
    if (!isMobile) {
      const trailImagesData = [
        'https://cdn.jsdelivr.net/gh/faresakrm11111-lab/my-images/social1.jpg.png',
        'https://cdn.jsdelivr.net/gh/faresakrm11111-lab/my-images/brand1.jpg.png',
        'https://cdn.jsdelivr.net/gh/faresakrm11111-lab/my-images/strategy1.jpg.png',
        'https://cdn.jsdelivr.net/gh/faresakrm11111-lab/my-images/social2.jpg.png',
        'https://cdn.jsdelivr.net/gh/faresakrm11111-lab/my-images/brand2.jpg.png'
      ];
      let globalIndex = 0;
      let lastPos = { x: 0, y: 0 };
      
      window.addEventListener('mousemove', (e) => {
        // Prevent trails when hovering cards or hero
        if (e.target.closest('.bento-section') || e.target.closest('.hero')) return;
        
        const dist = Math.hypot(e.clientX - lastPos.x, e.clientY - lastPos.y);
        
        // Spawn image if mouse moved far enough
        if (dist > 150) {
          lastPos = { x: e.clientX, y: e.clientY };
          
          const img = document.createElement('img');
          img.src = trailImagesData[globalIndex % trailImagesData.length];
          img.className = 'trail-image';
          img.style.left = e.clientX + 'px';
          img.style.top = e.clientY + 'px';
          
          // Random slight rotation
          const rotation = Math.random() * 20 - 10;
          
          document.body.appendChild(img);
          
          // Trigger reflow to start transition
          void img.offsetWidth;
          
          img.style.opacity = '0.8';
          img.style.transform = `translate(-50%, -50%) scale(1) rotate(${rotation}deg)`;
          
          setTimeout(() => {
            img.style.opacity = '0';
            img.style.transform = `translate(-50%, -100%) scale(0.8) rotate(${rotation}deg)`;
            setTimeout(() => {
              img.remove();
            }, 500);
          }, 600);
          
          globalIndex++;
        }
      });
    }

  });
    }

    // ==========================================
    // COUNTER ANIMATION
    // ==========================================
    const counters = document.querySelectorAll('.stat-number[data-target]');
    if (counters.length > 0) {
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const target = parseFloat(el.dataset.target);
            const suffix = el.dataset.suffix || '';
            const duration = 1500;
            const steps = 60;
            const increment = target / steps;
            let current = 0;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                current = target;
                clearInterval(timer);
              }
              el.textContent = (Number.isInteger(target) ? Math.floor(current) : current.toFixed(1)) + suffix;
            }, duration / steps);
            counterObserver.unobserve(el);
          }
        });
      }, { threshold: 0.5 });
      counters.forEach(c => counterObserver.observe(c));
    }

    // ==========================================
    // SKELETON / LAZY IMAGE LOADING
    // ==========================================
    const lazyImages = document.querySelectorAll('img');
    lazyImages.forEach(img => {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'));
        img.addEventListener('error', () => img.classList.add('loaded'));
        if (!img.hasAttribute('loading')) {
          img.setAttribute('loading', 'lazy');
        }
      }
    });

    // ==========================================
    // CONFETTI on Contact Form Submit
    // ==========================================
    function launchConfetti() {
      const canvas = document.createElement('canvas');
      canvas.id = 'confettiCanvas';
      document.body.appendChild(canvas);
      const ctx = canvas.getContext('2d');
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

      const colors = ['#d4a574', '#f4d03f', '#fff', '#b8915f', '#ffd700'];
      const pieces = Array.from({ length: 80 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * -canvas.height,
        r: Math.random() * 6 + 3,
        d: Math.random() * 80 + 20,
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 10,
        tiltAngle: 0,
        tiltSpeed: Math.random() * 0.1 + 0.05
      }));

      let angle = 0;
      let frame;
      function draw() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        angle += 0.01;
        pieces.forEach(p => {
          p.tiltAngle += p.tiltSpeed;
          p.y += (Math.cos(angle + p.d) + 2) * 1.5;
          p.x += Math.sin(angle) * 1.2;
          p.tilt = Math.sin(p.tiltAngle) * 12;
          ctx.beginPath();
          ctx.lineWidth = p.r;
          ctx.strokeStyle = p.color;
          ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
          ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
          ctx.stroke();
        });
        if (pieces.some(p => p.y < canvas.height)) {
          frame = requestAnimationFrame(draw);
        } else {
          canvas.remove();
        }
      }
      draw();
      setTimeout(() => {
        cancelAnimationFrame(frame);
        canvas.remove();
      }, 4000);
    }

    // Hook confetti to contact form
    const contactFormEl = document.getElementById('contactForm');
    if (contactFormEl) {
      contactFormEl.addEventListener('confetti', launchConfetti);
    }

    // Trigger confetti on successful WA redirect (override submit)
    const existingForm = document.getElementById('contactForm');
    if (existingForm) {
      existingForm.addEventListener('submit', () => {
        setTimeout(launchConfetti, 500);
      }, { capture: true });
    }

    // ==========================================
    // EASTER EGG — Type "hire" on keyboard
    // ==========================================
    let easterEggCode = '';
    document.addEventListener('keydown', (e) => {
      easterEggCode += e.key.toLowerCase();
      if (easterEggCode.includes('hire')) {
        easterEggCode = '';
        launchConfetti();
        showToast('🚀 Great choice! Let\'s work together!');
        setTimeout(() => {
          document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        }, 1200);
      }
      if (easterEggCode.length > 10) easterEggCode = easterEggCode.slice(-10);
    });

  });