// Multi-page navigation dengan hero section dinamis dan greeting
document.addEventListener('DOMContentLoaded', function() {
  const navItems = document.querySelectorAll('.nav-item a');
  const sections = document.querySelectorAll('section[id]');
  const sectionTitleBoxes = document.querySelectorAll('.section-title-box');
  const heroSection = document.getElementById('heroSection');
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const heroIcon = document.getElementById('heroIcon');

  // Fungsi untuk mendapatkan greeting berdasarkan waktu
  function getGreeting() {
    const hour = new Date().getHours();
    
    if (hour >= 5 && hour < 11) {
      return { text: 'Good Morning', icon: '🌅' };
    } else if (hour >= 11 && hour < 15) {
      return { text: 'Good Afternoon', icon: '☀️' };
    } else if (hour >= 15 && hour < 18) {
      return { text: 'Good Afternoon', icon: '🌤️' };
    } else if (hour >= 18 && hour < 21) {
      return { text: 'Good Evening', icon: '🌆' };
    } else {
      return { text: 'Good Night', icon: '🌙' };
    }
  }

  // Data untuk setiap halaman
  const pageData = {
    'biodata': {
      title: 'Profil',
      subtitle: 'Mengenal lebih dekat tentang saya',
      icon: '👤'
    },
    'tentang-saya': {
      title: 'Tentang Saya',
      subtitle: 'Kisah hidup dan passion saya',
      icon: '💭'
    },
    'pendidikan': {
      title: 'Pendidikan',
      subtitle: 'Perjalanan akademik saya',
      icon: '🎓'
    },
    'hobi': {
      title: 'Hobi',
      subtitle: 'Aktivitas dan kegemaran saya',
      icon: '❤️'
    },
    'kontak': {
      title: 'Kontak',
      subtitle: 'Hubungi saya untuk informasi lebih lanjut',
      icon: '📞'
    }
  };

  // Fungsi untuk show/hide sections
  function showPage(pageId) {
    // Hide semua sections dan title boxes
    sections.forEach(section => {
      section.style.display = 'none';
      section.style.opacity = '0';
    });
    sectionTitleBoxes.forEach(box => {
      box.style.display = 'none';
    });

    // Show section dan title box yang dipilih
    if (pageId) {
      const targetSection = document.getElementById(pageId);
      if (targetSection) {
        // Cari title box sebelum section
        let titleBox = targetSection.previousElementSibling;
        while (titleBox && !titleBox.classList.contains('section-title-box')) {
          titleBox = titleBox.previousElementSibling;
        }

        if (titleBox) {
          titleBox.style.display = 'inline-flex';
        }

        targetSection.style.display = 'block';
        
        // Trigger animation
        setTimeout(() => {
          targetSection.style.opacity = '1';
          targetSection.style.transition = 'opacity 0.5s ease-out';
        }, 10);
      }
    }

    // Scroll ke atas halaman
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  // Fungsi untuk update hero section
  function updateHeroSection(pageId) {
    if (pageData[pageId]) {
      const data = pageData[pageId];
      heroTitle.textContent = data.title;
      heroSubtitle.textContent = data.subtitle;
      heroIcon.textContent = data.icon || '';
      heroSection.style.animation = 'none';
      // Trigger animation
      setTimeout(() => {
        heroSection.style.animation = 'fadeInScale 0.5s ease-out';
      }, 10);
    }
  }

  // Smooth scroll ketika menu di klik
  navItems.forEach(item => {
    item.addEventListener('click', function(e) {
      const href = this.getAttribute('href');

      if (href !== '#') {
        e.preventDefault();
        const targetId = href.substring(1);

        // Update hero section
        updateHeroSection(targetId);

        // Show halaman yang dipilih
        showPage(targetId);

        // Update active state
        navItems.forEach(nav => {
          nav.parentElement.classList.remove('active');
        });
        this.parentElement.classList.add('active');
      } else {
        // Klik Beranda
        e.preventDefault();
        const greeting = getGreeting();
        heroTitle.textContent = greeting.text;
        heroIcon.textContent = greeting.icon;
        heroSubtitle.textContent = 'Selamat datang di portofolio saya';

        // Sembunyikan semua sections di Beranda
        sections.forEach(section => {
          section.style.display = 'none';
          section.style.opacity = '0';
        });
        sectionTitleBoxes.forEach(box => {
          box.style.display = 'none';
        });

        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });

        navItems.forEach(nav => {
          nav.parentElement.classList.remove('active');
        });
        this.parentElement.classList.add('active');
      }
    });
  });

  // Set greeting awal saat halaman dimuat
  const greeting = getGreeting();
  heroTitle.textContent = greeting.text;
  heroIcon.textContent = greeting.icon;
  heroSubtitle.textContent = 'Selamat datang di portofolio saya';

  // Sembunyikan semua sections saat page load (hanya hero section yang terlihat)
  sections.forEach(section => {
    section.style.display = 'none';
  });
  sectionTitleBoxes.forEach(box => {
    box.style.display = 'none';
  });

  // ===== CIRCULAR PROGRESS PERCENTAGE DISPLAY =====
  const progressCircles = document.querySelectorAll('.progress-circle');
  progressCircles.forEach(circle => {
    const svg = circle.closest('svg');
    const percentage = parseInt(circle.style.getPropertyValue('--percentage')) || 0;
    
    // Buat text element untuk persentase
    const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    text.setAttribute('x', '50');
    text.setAttribute('y', '55');
    text.setAttribute('text-anchor', 'middle');
    text.setAttribute('dominant-baseline', 'middle');
    text.setAttribute('font-size', '24');
    text.setAttribute('font-weight', 'bold');
    text.setAttribute('fill', '#ff88b0');
    text.setAttribute('transform', 'rotate(90 50 50)'); // Kompensasi rotasi SVG
    text.textContent = percentage + '%';
    
    svg.appendChild(text);
  });

  // ===== CONTACT MODAL FUNCTIONALITY =====
  const contactModal = document.getElementById('contactModal');
  const contactModalClose = document.querySelector('.contact-modal-close');
  const contactIcon = document.getElementById('contactIcon');
  const contactTitle = document.getElementById('contactTitle');
  const contactValue = document.getElementById('contactValue');
  const copyBtn = document.getElementById('copyBtn');

  const emailItem = document.querySelector('.email-item');
  const phoneItem = document.querySelector('.phone-item');
  const instaItem = document.querySelector('.insta-item');

  const contactData = {
    email: {
      icon: '📧',
      title: 'Email',
      value: emailItem ? emailItem.dataset.email : ''
    },
    phone: {
      icon: '📱',
      title: 'Telepon',
      value: phoneItem ? phoneItem.dataset.phone : ''
    },
    instagram: {
      icon: '📷',
      title: 'Instagram',
      value: instaItem ? instaItem.dataset.instagram : ''
    }
  };

  // Fungsi untuk membuka modal
  function openContactModal(type) {
    const data = contactData[type];
    contactIcon.textContent = data.icon;
    contactTitle.textContent = data.title;
    contactValue.textContent = data.value;
    copyBtn.textContent = '📋 Copy';
    copyBtn.classList.remove('copied');
    
    contactModal.classList.add('show');

    // Store current contact type untuk copy button
    copyBtn.dataset.type = type;
    copyBtn.dataset.value = data.value;
  }

  // Fungsi untuk menutup modal
  function closeContactModal() {
    contactModal.classList.remove('show');
  }

  // Event listeners untuk contact items
  if (emailItem) {
    emailItem.addEventListener('click', function(e) {
      e.preventDefault();
      openContactModal('email');
    });
  }

  if (phoneItem) {
    phoneItem.addEventListener('click', function(e) {
      e.preventDefault();
      openContactModal('phone');
    });
  }

  if (instaItem) {
    instaItem.addEventListener('click', function(e) {
      e.preventDefault();
      openContactModal('instagram');
    });
  }

  // Close button handler
  contactModalClose.addEventListener('click', closeContactModal);

  // Modal backdrop click handler
  contactModal.addEventListener('click', function(e) {
    if (e.target === contactModal) {
      closeContactModal();
    }
  });

  // Copy button handler
  copyBtn.addEventListener('click', function() {
    const textToCopy = copyBtn.dataset.value;
    
    // Copy ke clipboard
    navigator.clipboard.writeText(textToCopy).then(function() {
      copyBtn.textContent = '✅ Copied!';
      copyBtn.classList.add('copied');
      
      // Reset button text setelah 2 detik
      setTimeout(function() {
        copyBtn.textContent = '📋 Copy';
        copyBtn.classList.remove('copied');
      }, 2000);
    }).catch(function(err) {
      alert('Gagal copy: ' + err);
    });
  });

  // Close modal dengan ESC key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeContactModal();
    }
  });
});

