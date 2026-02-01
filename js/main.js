// Navbar toggle
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', !expanded);
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.setAttribute('aria-expanded', 'false');
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme') || (prefersDark ? 'renaissance' : 'light');

html.setAttribute('data-theme', savedTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'renaissance' ? 'light' : 'renaissance';
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  });
}

    // Additional JS for index page
    document.addEventListener('DOMContentLoaded', function() {
      // Smooth scroll for anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const targetId = this.getAttribute('href');
          if(targetId === '#') return;
          
          const targetElement = document.querySelector(targetId);
          if(targetElement) {
            window.scrollTo({
              top: targetElement.offsetTop - 80,
              behavior: 'smooth'
            });
          }
        });
      });
      
      // Event card hover effect
      const eventCards = document.querySelectorAll('.event-card');
      eventCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-5px)';
        });
        
        card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0)';
        });
      });
    });

    // Members filter functionality
    document.addEventListener('DOMContentLoaded', function() {
      const filterButtons = document.querySelectorAll('.filter-btn');
      const memberCards = document.querySelectorAll('.member-card');
      
      filterButtons.forEach(button => {
        button.addEventListener('click', function() {
          // Remove active class from all buttons
          filterButtons.forEach(btn => btn.classList.remove('active'));
          // Add active class to clicked button
          this.classList.add('active');
          
          const filterValue = this.getAttribute('data-filter');
          
          // Filter member cards
          memberCards.forEach(card => {
            if (filterValue === 'all') {
              card.style.display = 'block';
            } else {
              if (card.getAttribute('data-category') === filterValue) {
                card.style.display = 'block';
              } else {
                card.style.display = 'none';
              }
            }
          });
        });
      });
      
      // Member card hover effect
      memberCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0)';
        });
      });
    });

    // Contact form validation and submission
    document.addEventListener('DOMContentLoaded', function() {
      const contactForm = document.getElementById('contactForm');
      const formSuccess = document.getElementById('formSuccess');
      
      // FAQ functionality
      const faqQuestions = document.querySelectorAll('.faq-question');
      
      faqQuestions.forEach(question => {
        question.addEventListener('click', function() {
          const answer = this.nextElementSibling;
          const icon = this.querySelector('i');
          
          // Toggle active class
          this.classList.toggle('active');
          answer.classList.toggle('active');
          
          // Change icon
          if (this.classList.contains('active')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
          } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
          }
          
          // Close other FAQ items
          faqQuestions.forEach(otherQuestion => {
            if (otherQuestion !== this) {
              otherQuestion.classList.remove('active');
              otherQuestion.nextElementSibling.classList.remove('active');
              const otherIcon = otherQuestion.querySelector('i');
              otherIcon.classList.remove('fa-chevron-up');
              otherIcon.classList.add('fa-chevron-down');
            }
          });
        });
      });
      
      // Form validation
      contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        clearErrors();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value.trim();
        
        let isValid = true;
        
        // Validate name
        if (name === '') {
          showError('nameError', 'Ad və soyad daxil edin');
          isValid = false;
        } else if (name.length < 3) {
          showError('nameError', 'Ad ən azı 3 simvol olmalıdır');
          isValid = false;
        }
        
        // Validate email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (email === '') {
          showError('emailError', 'E-poçt ünvanı daxil edin');
          isValid = false;
        } else if (!emailRegex.test(email)) {
          showError('emailError', 'Düzgün e-poçt ünvanı daxil edin');
          isValid = false;
        }
        
        // Validate phone (optional)
        if (phone !== '') {
          const phoneRegex = /^[+\d\s\-()]+$/;
          if (!phoneRegex.test(phone)) {
            showError('phoneError', 'Düzgün telefon nömrəsi daxil edin');
            isValid = false;
          }
        }
        
        // Validate subject
        if (subject === '' || subject === null) {
          showError('subjectError', 'Mövzu seçin');
          isValid = false;
        }
        
        // Validate message
        if (message === '') {
          showError('messageError', 'Mesaj daxil edin');
          isValid = false;
        } else if (message.length < 10) {
          showError('messageError', 'Mesaj ən azı 10 simvol olmalıdır');
          isValid = false;
        }
        
        // If valid, show success message
        if (isValid) {
          // In a real application, you would send the data to a server here
          // For demonstration, we'll just show a success message
          contactForm.style.display = 'none';
          formSuccess.style.display = 'block';
          
          // Reset form after 5 seconds
          setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'block';
            formSuccess.style.display = 'none';
          }, 5000);
        }
      });
      
      function showError(elementId, message) {
        const errorElement = document.getElementById(elementId);
        errorElement.textContent = message;
        errorElement.style.display = 'block';
      }
      
      function clearErrors() {
        const errorElements = document.querySelectorAll('.error-message');
        errorElements.forEach(element => {
          element.textContent = '';
          element.style.display = 'none';
        });
      }
      
      // Social card hover effect
      const socialCards = document.querySelectorAll('.social-card');
      socialCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
          this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
          this.style.transform = 'translateY(0)';
        });
      });
    });

    // Gallery functionality
    document.addEventListener('DOMContentLoaded', function() {
      const filterButtons = document.querySelectorAll('.filter-btn');
      const viewButtons = document.querySelectorAll('.view-btn');
      const galleryGrid = document.getElementById('galleryGrid');
      const photoCards = document.querySelectorAll('.photo-card');
      const photoCount = document.getElementById('photoCount');
      const loadMoreBtn = document.getElementById('loadMore');
      const photoModal = document.getElementById('photoModal');
      const modalClose = document.getElementById('modalClose');
      const modalImage = document.getElementById('modalImage');
      const modalTitle = document.getElementById('modalTitle');
      const modalDescription = document.getElementById('modalDescription');
      const modalMeta = document.getElementById('modalMeta');
      const modalCategory = document.getElementById('modalCategory');
      const prevPhoto = document.getElementById('prevPhoto');
      const nextPhoto = document.getElementById('nextPhoto');
      
      let currentFilter = 'all';
      let currentView = 'grid';
      let currentPhotoIndex = 0;
      let filteredPhotos = Array.from(photoCards);
      let visiblePhotos = 12;
      
      // Filter functionality
      filterButtons.forEach(button => {
        button.addEventListener('click', function() {
          // Update active filter button
          filterButtons.forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
          
          currentFilter = this.getAttribute('data-filter');
          
          // Filter photos
          filteredPhotos = Array.from(photoCards);
          if (currentFilter !== 'all') {
            filteredPhotos = filteredPhotos.filter(card => 
              card.getAttribute('data-category') === currentFilter
            );
          }
          
          // Update photo count
          photoCount.textContent = filteredPhotos.length;
          
          // Show/hide photos
          photoCards.forEach(card => {
            if (currentFilter === 'all' || card.getAttribute('data-category') === currentFilter) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
          
          // Reset visible photos
          visiblePhotos = 12;
          updateVisiblePhotos();
        });
      });
      
      // View toggle functionality
      viewButtons.forEach(button => {
        button.addEventListener('click', function() {
          // Update active view button
          viewButtons.forEach(btn => btn.classList.remove('active'));
          this.classList.add('active');
          
          currentView = this.getAttribute('data-view');
          galleryGrid.setAttribute('data-view', currentView);
        });
      });
      
      // Load more functionality
      loadMoreBtn.addEventListener('click', function() {
        visiblePhotos += 6;
        updateVisiblePhotos();
        
        // Hide button if all photos are visible
        if (visiblePhotos >= filteredPhotos.length) {
          loadMoreBtn.style.display = 'none';
        }
      });
      
      function updateVisiblePhotos() {
        let count = 0;
        
        filteredPhotos.forEach((card, index) => {
          if (index < visiblePhotos) {
            card.style.display = 'block';
            count++;
          } else {
            card.style.display = 'none';
          }
        });
        
        // Show/hide load more button
        if (visiblePhotos >= filteredPhotos.length) {
          loadMoreBtn.style.display = 'none';
        } else {
          loadMoreBtn.style.display = 'block';
        }
      }
      
      // Photo modal functionality
      const photoExpandButtons = document.querySelectorAll('.photo-expand');
      
      photoExpandButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
          const card = this.closest('.photo-card');
          const img = card.querySelector('.gallery-photo');
          const title = card.querySelector('h4').textContent;
          const description = card.querySelector('.photo-info p').textContent;
          const overlayContent = card.querySelector('.overlay-content');
          const overlayTitle = overlayContent.querySelector('h3').textContent;
          const overlayDescription = overlayContent.querySelector('p').textContent;
          const meta = overlayContent.querySelector('.photo-meta').innerHTML;
          const category = card.getAttribute('data-category');
          
          currentPhotoIndex = Array.from(photoCards).indexOf(card);
          
          // Update modal content
          modalImage.src = img.src;
          modalImage.alt = img.alt;
          modalTitle.textContent = overlayTitle;
          modalDescription.textContent = overlayDescription;
          modalMeta.innerHTML = meta;
          modalCategory.textContent = getCategoryName(category);
          modalCategory.className = `category-badge ${category}`;
          
          // Show modal
          photoModal.classList.add('active');
          document.body.style.overflow = 'hidden';
        });
      });
      
      // Modal close
      modalClose.addEventListener('click', closeModal);
      
      photoModal.addEventListener('click', function(e) {
        if (e.target === photoModal) {
          closeModal();
        }
      });
      
      // Keyboard navigation
      document.addEventListener('keydown', function(e) {
        if (photoModal.classList.contains('active')) {
          if (e.key === 'Escape') closeModal();
          if (e.key === 'ArrowLeft') navigatePhotos(-1);
          if (e.key === 'ArrowRight') navigatePhotos(1);
        }
      });
      
      // Previous/next photo navigation
      prevPhoto.addEventListener('click', () => navigatePhotos(-1));
      nextPhoto.addEventListener('click', () => navigatePhotos(1));
      
      function navigatePhotos(direction) {
        let newIndex = currentPhotoIndex + direction;
        
        // Wrap around
        if (newIndex < 0) newIndex = photoCards.length - 1;
        if (newIndex >= photoCards.length) newIndex = 0;
        
        // Find next visible photo
        while (photoCards[newIndex].style.display === 'none') {
          newIndex += direction;
          if (newIndex < 0) newIndex = photoCards.length - 1;
          if (newIndex >= photoCards.length) newIndex = 0;
        }
        
        currentPhotoIndex = newIndex;
        
        // Trigger click on the new photo's expand button
        photoCards[currentPhotoIndex].querySelector('.photo-expand').click();
      }
      
      function closeModal() {
        photoModal.classList.remove('active');
        document.body.style.overflow = 'auto';
      }
      
      function getCategoryName(category) {
        const categories = {
          'performances': 'Çıxışlar',
          'rehearsals': 'Məşqlər',
          'events': 'Tədbirlər',
          'backstage': 'Arxa Plan',
          'awards': 'Mükafatlar'
        };
        return categories[category] || category;
      }
      
      // Initialize photo count
      photoCount.textContent = photoCards.length;
      
      // Initialize load more button
      if (photoCards.length <= 12) {
        loadMoreBtn.style.display = 'none';
      }
    });
