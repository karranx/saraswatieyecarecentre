// *************************************** COMPLETE HEADER JAVASCRIPT ***************************************

// Add error handling and debugging
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.message, 'at', e.filename, ':', e.lineno);
});

// Log when script loads
console.log('Header JavaScript loaded successfully');

// Header functionality
document.addEventListener('DOMContentLoaded', function() {
    const header = document.querySelector('header');
    const menuToggle = document.getElementById('menuToggle');
    const closeMenu = document.getElementById('closeMenu');
    const mainNav = document.getElementById('mainNav');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    // Create mobile navigation overlay
    const mobileNavOverlay = document.createElement('div');
    mobileNavOverlay.className = 'mobile-nav-overlay';
    mobileNavOverlay.innerHTML = `
        <button class="close-menu" id="mobileCloseMenu">
            <i class="fa fa-times"></i>
        </button>
        <div class="mobile-nav">
            <a href="index.html">Home</a>
            <a href="about.html">About Us</a>
            <a href="gallery.html">Gallery</a>
            <a href="services.html">Services</a>
            <a href="equipment.html">Equipments</a>
            <a href="empanelment.html">Empanelment</a>
            <a href="contact.html">Contact</a>
        </div>
    `;
    document.body.appendChild(mobileNavOverlay);
    
    // Enhanced scroll effect for header with progress tracking
    window.addEventListener('scroll', function() {
        const scrollY = window.scrollY;
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollProgress = (scrollY / windowHeight) * 100;
        
        if (scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Update scroll indicator
        if (scrollIndicator) {
            scrollIndicator.style.width = `${scrollProgress}%`;
        }
    });
    
    // HINDI COMMENT: Cross (close) button ab hamesha dikhai dega jab mobile menu open ho, aur About page par Home ka option bhi hamesha dikhega.
    // Ensure Home link is always present at the top of the mobile menu, especially on About page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const mobileNav = mobileNavOverlay.querySelector('.mobile-nav');
    if (currentPage === 'about.html') {
        let firstLink = mobileNav.querySelector('a');
        if (!firstLink || firstLink.getAttribute('href') !== 'index.html') {
            const homeLink = document.createElement('a');
            homeLink.href = 'index.html';
            homeLink.textContent = 'Home';
            mobileNav.insertBefore(homeLink, mobileNav.firstChild);
        }
    }
    // Always show the close button when menu is open
    function showMobileCloseBtn() {
        let mobileCloseBtn = mobileNavOverlay.querySelector('#mobileCloseMenu');
        if (!mobileCloseBtn) {
            // Fallback: re-add the close button if missing
            mobileCloseBtn = document.createElement('button');
            mobileCloseBtn.className = 'close-menu';
            mobileCloseBtn.id = 'mobileCloseMenu';
            mobileCloseBtn.innerHTML = '<i class="fa fa-times"></i>';
            mobileNavOverlay.insertBefore(mobileCloseBtn, mobileNavOverlay.firstChild);
            mobileCloseBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                closeMobileMenu();
            });
        }
        mobileCloseBtn.style.display = 'flex';
        mobileCloseBtn.style.opacity = '1';
        mobileCloseBtn.style.visibility = 'visible';
        mobileCloseBtn.style.zIndex = '1002';
        mobileCloseBtn.style.position = 'absolute';
        mobileCloseBtn.style.top = '30px';
        mobileCloseBtn.style.right = '30px';
        mobileCloseBtn.style.background = 'rgba(113, 87, 160, 0.7)';
        mobileCloseBtn.style.color = '#fff';
        mobileCloseBtn.style.fontSize = '2.2rem';
        mobileCloseBtn.style.borderRadius = '50%';
        mobileCloseBtn.style.border = 'none';
        mobileCloseBtn.style.alignItems = 'center';
        mobileCloseBtn.style.justifyContent = 'center';
        mobileCloseBtn.style.width = '50px';
        mobileCloseBtn.style.height = '50px';
        mobileCloseBtn.style.transition = 'background 0.3s, color 0.3s, transform 0.3s';
        console.log('DEBUG: Mobile close button forced visible:', mobileCloseBtn);
    }
    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            if (window.innerWidth <= 768) {
                mobileNavOverlay.classList.add('active');
                menuToggle.style.display = 'none'; // Hide hamburger icon
                document.body.style.overflow = 'hidden';
                showMobileCloseBtn();
                
                // Show the close button in mobile overlay
                const mobileCloseBtn = mobileNavOverlay.querySelector('#mobileCloseMenu');
                if (mobileCloseBtn) {
                    mobileCloseBtn.style.display = 'flex';
                    mobileCloseBtn.style.opacity = '1';
                    mobileCloseBtn.style.visibility = 'visible';
                    console.log('Close button shown');
                }
                
                // Add ripple effect
                const ripple = document.createElement('span');
                ripple.style.position = 'absolute';
                ripple.style.borderRadius = '50%';
                ripple.style.background = 'rgba(255, 255, 255, 0.3)';
                ripple.style.transform = 'scale(0)';
                ripple.style.animation = 'ripple 0.6s linear';
                ripple.style.left = '50%';
                ripple.style.top = '50%';
                ripple.style.width = '20px';
                ripple.style.height = '20px';
                ripple.style.marginLeft = '-10px';
                ripple.style.marginTop = '-10px';
                
                menuToggle.appendChild(ripple);
                
                setTimeout(() => {
                    ripple.remove();
                }, 600);
            }
        });
    }
    
    // Close menu functionality with enhanced animation
    function closeMobileMenu() {
        console.log('Closing mobile menu');
        mobileNavOverlay.classList.remove('active');
        if (menuToggle) {
            menuToggle.style.display = 'block'; // Show hamburger icon
        }
        document.body.style.overflow = '';
        
        // Hide the close button
        const mobileCloseBtn = mobileNavOverlay.querySelector('#mobileCloseMenu');
        if (mobileCloseBtn) {
            mobileCloseBtn.style.opacity = '0';
            mobileCloseBtn.style.visibility = 'hidden';
            console.log('Close button hidden');
        }
        
        // Add closing animation
        const mobileNavLinks = mobileNavOverlay.querySelectorAll('a');
        mobileNavLinks.forEach((link, index) => {
            link.style.animation = `slideOutToRight 0.3s ease-out ${index * 0.05}s forwards`;
        });
        
        setTimeout(() => {
            mobileNavLinks.forEach(link => {
                link.style.animation = '';
            });
        }, 500);
    }
    
    // Close button functionality - both desktop and mobile
    if (closeMenu) {
        closeMenu.addEventListener('click', function() {
            console.log('Desktop close button clicked');
            closeMobileMenu();
        });
    }
    
    // Mobile overlay close button functionality
    const mobileCloseBtn = mobileNavOverlay.querySelector('#mobileCloseMenu');
    if (mobileCloseBtn) {
        mobileCloseBtn.addEventListener('click', function(e) {
            console.log('Mobile close button clicked');
            e.stopPropagation(); // Prevent event bubbling
            closeMobileMenu();
        });
    }
    
    // Close menu when clicking on overlay with enhanced UX
    mobileNavOverlay.addEventListener('click', function(e) {
        if (e.target === mobileNavOverlay) {
            closeMobileMenu();
        }
    });
    
    // Enhanced mobile nav links with hover effects
    const mobileNavLinks = mobileNavOverlay.querySelectorAll('a');
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', closeMobileMenu);
        
        // Add hover sound effect (optional)
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px) scale(1.05)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
    
    // Close menu on escape key with visual feedback
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNavOverlay.classList.contains('active')) {
            closeMobileMenu();
            
            // Add visual feedback
            if (menuToggle) {
                menuToggle.style.animation = 'shake 0.5s ease-in-out';
                setTimeout(() => {
                    menuToggle.style.animation = '';
                }, 500);
            }
        }
    });
    
    // Enhanced active link highlighting with smooth transitions
    const navLinks = document.querySelectorAll('nav a, .mobile-nav a');
    
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage || (currentPage === 'index.html' && href === 'index.html')) {
            link.classList.add('active');
            
            // Add active link animation
            link.style.animation = 'pulseActive 2s ease-in-out infinite';
        }
    });
    
    // Enhanced smooth scroll for anchor links with offset
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = header.offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Enhanced loading animation for header
    header.style.opacity = '0';
    
    setTimeout(() => {
        header.style.transition = 'opacity 0.5s ease';
        header.style.opacity = '1';
        
        // Add entrance animation for nav links
        const desktopNavLinks = document.querySelectorAll('nav a');
        desktopNavLinks.forEach((link, index) => {
            link.style.opacity = '0';
            link.style.transform = 'translateY(-10px)';
            
            setTimeout(() => {
                link.style.transition = 'all 0.3s ease';
                link.style.opacity = '1';
                link.style.transform = 'translateY(0)';
            }, 200 + (index * 100));
        });
    }, 100);
    
    // Add scroll-to-top functionality
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '<i class="fa fa-arrow-up"></i>';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: linear-gradient(135deg, #7157A0, #8B6BC4);
        color: white;
        border: none;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
        box-shadow: 0 4px 15px rgba(113, 87, 160, 0.3);
    `;
    
    document.body.appendChild(scrollToTopBtn);
    
    // Show/hide scroll-to-top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 300) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // Scroll to top functionality
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
    
    // Add hover effect to scroll-to-top button
    scrollToTopBtn.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
        this.style.boxShadow = '0 6px 20px rgba(113, 87, 160, 0.4)';
    });
    
    scrollToTopBtn.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(113, 87, 160, 0.3)';
    });

    // Also show close button if menu is opened by other means
    mobileNavOverlay.addEventListener('transitionend', function() {
        if (mobileNavOverlay.classList.contains('active')) {
            showMobileCloseBtn();
        }
    });
});

// Add CSS animations for enhanced effects
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes pulseActive {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes slideOutToRight {
        to {
            transform: translateX(100px);
            opacity: 0;
        }
    }
    
    .scroll-to-top:hover {
        background: linear-gradient(135deg, #8B6BC4, #7157A0) !important;
    }
`;
document.head.appendChild(style);

// *************************************** HEADER JAVASCRIPT END ***************************************

// index.html page 



  /* video section  */

  document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.review-slider-container');
    const track = document.querySelector('.review-slider-track');
    const prevButton = document.querySelector('.review-slider-nav.prev');
    const nextButton = document.querySelector('.review-slider-nav.next');
    const cards = document.querySelectorAll('.review-card-google');

    if (!container || !track || cards.length === 0) return; // Exit if elements not found

    let currentIndex = 0;
    let cardWidth = 0;
    let gap = 0;
    let cardsInView = 0;

    function calculateMetrics() {
      // Temporarily remove container horizontal padding to get accurate width for calculation
      const originalPaddingLeft = container.style.paddingLeft;
      const originalPaddingRight = container.style.paddingRight;
      container.style.paddingLeft = '0';
      container.style.paddingRight = '0';

      cardWidth = cards[0].offsetWidth;
      const cardStyle = getComputedStyle(cards[0]);
      const trackStyle = getComputedStyle(track);
      // Attempt to get gap from either margin-right on cards or gap on track
      // Add a small tolerance for calculation inaccuracies
      gap = parseFloat(cardStyle.marginRight) || parseFloat(trackStyle.gap) || 0;
      const containerWidth = container.offsetWidth;
      
      // Calculate number of cards that can fit in the container width
      if ((cardWidth + gap) > 0) { // Avoid division by zero
          cardsInView = Math.floor(containerWidth / (cardWidth + gap));
      } else {
          cardsInView = cards.length; // Assume all fit if calculation fails
      }


      // Restore original padding
      container.style.paddingLeft = originalPaddingLeft;
      container.style.paddingRight = originalPaddingRight;
    }

    function updateSlider() {
      calculateMetrics(); // Recalculate metrics on update

      if (cards.length <= cardsInView && cards.length > 0) {
          // Hide buttons if all cards fit in view and there's at least one card
          prevButton.style.display = 'none';
          nextButton.style.display = 'none';
          track.style.transform = 'translateX(0)'; // Ensure no offset
          return;
      } else if (cards.length > 0) {
           prevButton.style.display = 'flex';
           nextButton.style.display = 'flex';
       } else {
           // Hide buttons if there are no cards
           prevButton.style.display = 'none';
           nextButton.style.display = 'none';
            return;
       }

      const offset = -currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(${offset}px)`;

      // Disable/enable buttons
      prevButton.disabled = currentIndex === 0;
      const maxIndex = cards.length - cardsInView;
      nextButton.disabled = currentIndex >= maxIndex;
    }

    // Initial state
    updateSlider();

    // Event listeners for buttons
    nextButton.addEventListener('click', function() {
      calculateMetrics(); // Recalculate before moving
      const maxIndex = cards.length - cardsInView;
      if (currentIndex < maxIndex) {
          currentIndex++;
          updateSlider();
      }
    });

    prevButton.addEventListener('click', function() {
      if (currentIndex > 0) {
        currentIndex--;
        updateSlider();
      }
    });

    // Recalculate and update on window resize
    window.addEventListener('resize', updateSlider);
  });
// ... existing code ...

function openTeamModal() {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  
  modalBody.innerHTML = `
    <div class="service-details">
      <h2>Super-Speciality Team of Experts</h2>
      <p>Our strength lies in our experienced and compassionate team of specialists who cover all major eye care subspecialties:</p>
      <ul>
        <li>Dr. Rajesh Garg – Founder and Cataract & Glaucoma Surgeon</li>
        <li>Dr. Ajay Garg – Retina Surgeon</li>
        <li>Dr. Khushboo Gupta – Pediatric Ophthalmologist & Strabismus Specialist</li>
        <li>Dr. Kamal Garg – Glaucoma Specialist</li>
        <li>Dr. Yogendra Gupta – Consultant Anaesthesiologist</li>
      </ul>
    </div>
  `;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function openEthicalModal() {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  
  modalBody.innerHTML = `
    <div class="service-details">
      <h2>Ethical Practice & Patient-Centered Care</h2>
      <p>We believe in transparent and patient-first care:</p>
      <h3>
      
        -Honest medical advice with no unnecessary procedures <br>
        -Clear treatment plans and cost estimates<br>
        -Personalized counseling before any surgical intervention<br>
        -Respect for patient dignity and informed consent at all stages
      
      <h3>
    </div>
  `;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

function openTrustModal() {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  
  modalBody.innerHTML = `
    <div class="service-details">
      <h2>Local Trust. Global Standards.</h2>
      <p>Founded in the heart of Jind, Saraswati Eye Care Centre has served the community with trust, integrity, and excellence.</p>
      <h3>-Thousands of successful surgeries<br>
- High patient satisfaction and retention<br>
- Rated among the top eye hospitals in the region on Google<br>
- Ongoing commitment to quality improvement and patient education</h3>
    </div>
  `;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
}

















/* Doctor Section  */



      const serviceDetails = {
        cataract: {
          title: "Cataract Services",
          image: "assets/image/cataract.png",
          content: `
            <div class="service-header">
              <h2 class="service-title">Cataract Services – Saraswati Eye Care Centre</h2>
              <div class="service-intro">
                <p>At Saraswati Eye Care Centre, we understand that every eye is unique — and so is every cataract. As a super-speciality NABH-certified eye hospital, we offer advanced, safe, and customized cataract treatments using state-of-the-art technology and expert care.</p>
                <p>Our team is led by Dr. Rajesh Garg, a senior anterior segment surgeon with special expertise in customized cataract surgery, and supported by a full-time anaesthesiologist and retina specialists to ensure complete surgical safety, even for high-risk patients.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">1. What is Cataract?</h3>
              <div class="section-content">
                <p>A cataract occurs when the natural lens of the eye becomes cloudy, leading to symptoms such as:</p>
                <ul class="feature-list">
                  <li><i class="fas fa-check-circle"></i> Blurred or foggy vision</li>
                  <li><i class="fas fa-check-circle"></i> Glare and halos around lights</li>
                  <li><i class="fas fa-check-circle"></i> Difficulty reading, driving, or recognizing faces</li>
                  <li><i class="fas fa-check-circle"></i> Fading or yellowing of colors</li>
                </ul>
                <p class="note">Cataracts are common in people over 50 but can also occur earlier due to diabetes, trauma, prolonged medication, or congenital causes.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">2. Advanced Cataract Surgery</h3>
              <div class="section-content">
                <p>We provide precision-driven cataract surgery using R-Evolution Phacoemulsification Machine – a high-end system that ensures smoother emulsification, reduced energy use, and faster recovery. Combined with advanced diagnostic tools like Anterion Optical Biometry, we offer unmatched accuracy in IOL power calculation , resulting in clear vision after surgery.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">3. Types of Cataract Surgeries</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-surgery"></i> Phacoemulsification (stitchless, injection-less technique using micro incisions)</li>
                  <li><i class="fas fa-surgery"></i> MICS (Microincision Cataract Surgery) for faster healing and better visual outcomes</li>
                  <li><i class="fas fa-surgery"></i> SICS (Small Incision Cataract Surgery) for mature or very hard cataracts</li>
                  <li><i class="fas fa-surgery"></i> Topical Anesthesia-Based Surgery – No injection required</li>
                  <li><i class="fas fa-surgery"></i> High-Risk Cataract Surgery with full anesthetic support (Patients with Diabetes, Hypertension , Asthma/COPD and Heart Disease)</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">4. Premium IOL Options</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-eye"></i> Monofocal IOLs – for distance vision</li>
                  <li><i class="fas fa-eye"></i> Toric IOLs – for patients with astigmatism</li>
                  <li><i class="fas fa-eye"></i> Multifocal IOLs – for distance and near vision</li>
                  <li><i class="fas fa-eye"></i> Trifocal IOLs – for distance, intermediate, and near vision</li>
                  <li><i class="fas fa-eye"></i> EDOF (Extended Depth of Focus) IOLs – for a natural range of clear vision</li>
                  <li><i class="fas fa-eye"></i> Blue-light filtering and Aspheric IOLs – for contrast improvement and macular protection</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">5. Pre-Surgical Workup</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-clipboard-check"></i> Visual acuity & contrast sensitivity testing</li>
                  <li><i class="fas fa-clipboard-check"></i> Anterior segment imaging</li>
                  <li><i class="fas fa-clipboard-check"></i> Biometry using Anterion (OCT-based optical biometry)</li>
                  <li><i class="fas fa-clipboard-check"></i> Blood sugar, ECG, and anesthesia fitness assessment</li>
                  <li><i class="fas fa-clipboard-check"></i> Detailed counseling on IOL options and visual expectations</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">6. Post-Surgery Support</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-hand-holding-medical"></i> Same-day discharge</li>
                  <li><i class="fas fa-hand-holding-medical"></i> Follow-up care and prescription of glasses if needed</li>
                  <li><i class="fas fa-hand-holding-medical"></i> Post-operative instructions and visual rehabilitation</li>
                  <li><i class="fas fa-hand-holding-medical"></i> 24x7 emergency support after surgery</li>
                </ul>
              </div>
            </div>

            <div class="service-section highlight-section">
              <h3 class="section-title">7. Why Patients Trust Us</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-certificate"></i> NABH-certified Modular operation theatres</li>
                  <li><i class="fas fa-user-md"></i> Surgery by  expert cataract and vitreo-retinal Surgeon</li>
                  <li><i class="fas fa-microscope"></i> Phaco machine: R-Evolution by Optikon – Italian technology for precision</li>
                  <li><i class="fas fa-laptop-medical"></i> Advanced diagnostic and imaging systems</li>
                  <li><i class="fas fa-user-nurse"></i> Full-time anaesthesiologist for safety</li>
                  <li><i class="fas fa-file-medical"></i> Empanelled under Ayushman Bharat, ECHS, TPA panels</li>
                  <li><i class="fas fa-handshake"></i> Transparent counseling and ethical practices</li>
                </ul>
              </div>
            </div>

            <div class="service-section packages-section">
              <h3 class="section-title">8. Cataract Surgery Packages</h3>
              <div class="section-content">
                <div class="package-cards">
                  <div class="package-card">
                    <h4>Standard Package</h4>
                    <p>With monofocal IOL</p>
                  </div>
                  <div class="package-card">
                    <h4>Premium Package</h4>
                    <p>With Toric, Multifocal, or EDOF IOLs</p>
                  </div>
                  <div class="package-card">
                    <h4>Government Scheme</h4>
                    <p>Ayushman Bharat, ECHS</p>
                  </div>
                </div>
              </div>
            </div>
          `
        },
        vitreoretinal: {
          title: "Retina Services",
          image: "assets/image/vitreoetinal Services.jpg",
          content: `
            <div class="service-header">
              <h2 class="service-title">Retina Services – Saraswati Eye Care Centre</h2>
              <div class="service-intro">
                <p>At Saraswati Eye Care Centre, our Retina Services are dedicated to the diagnosis, treatment, and long-term care of vitreoretinal diseases — conditions that affect the light-sensitive layer at the back of the eye. Under the expert leadership of Dr. Ajay Garg, a highly skilled Vitreo-Retina Surgeon, we provide cutting-edge care for complex retinal problems using the latest technology and globally accepted protocols.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">1. What is the Retina?</h3>
              <div class="section-content">
                <p>The retina is the thin layer of tissue at the back of the eye responsible for sensing light and sending visual signals to the brain. Damage to the retina can lead to severe vision loss or permanent blindness if not diagnosed and treated early.</p>
                <div class="warning-box">
                  <i class="fas fa-exclamation-triangle"></i>
                  <p>Early detection and treatment are crucial for preserving vision in retinal conditions.</p>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">2. Common Retinal Conditions We Treat</h3>
              <div class="section-content">
                <div class="condition-cards">
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Diabetic Retinopathy</h4>
                    <p>Comprehensive management of diabetes-related retinal complications</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Retinal Detachment</h4>
                    <p>Emergency surgical intervention for retinal detachment cases</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Macular Disorders</h4>
                    <p>Treatment for AMD, Macular Hole, and Macular Pucker</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Other Conditions</h4>
                    <p>CSR, RVO, Uveitis, Vitreous Hemorrhage, and more</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">3. Advanced Retina Diagnostic Facilities</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-camera"></i> Fundus Photography</li>
                  <li><i class="fas fa-microscope"></i> Optical Coherence Tomography (OCT)</li>
                  <li><i class="fas fa-wave-square"></i> OCT-Angiography</li>
                  <li><i class="fas fa-vial"></i> Fundus Fluorescein Angiography (FFA)</li>
               
                  <li><i class="fas fa-eye"></i> Indirect Ophthalmoscopy & Slit Lamp Biomicroscopy</li>
                  <li><i class="fas fa-ruler"></i> Anterion Biometry for posterior segment planning</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">4. Retinal Treatments & Surgeries Offered</h3>
              <div class="section-content">
                <div class="treatment-options">
                  <div class="treatment-card">
                    <i class="fas fa-prescription-bottle-medical"></i>
                    <h4>Medical Management</h4>
                    <ul>
                      <li>Intravitreal Injections (Anti-VEGF)</li>
                      <li>Steroid Injections</li>
                      <li>Systemic treatment for uveitis</li>
                      <li>Inflammation control</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-laser"></i>
                    <h4>Laser Photocoagulation</h4>
                    <ul>
                      <li>Pan-Retinal Photocoagulation (PRP)</li>
                      <li>Focal Laser for Macular Edema</li>
                      <li>Barrage Laser for Retinal Breaks</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-surgery"></i>
                    <h4>Surgical Management</h4>
                    <ul>
                      <li>Vitrectomy for Retinal Detachment</li>
                      <li>Membrane Peeling (ERM/ILM)</li>
                      <li>Combined Phaco-Vitrectomy</li>
                      <li>Scleral Buckling</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section highlight-section">
              <h3 class="section-title">5. Why Choose Us for Retina Care?</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-user-md"></i> Expert retina specialist with fellowship training</li>
                  <li><i class="fas fa-hospital"></i> State-of-the-art modular OT with retina-specific instruments</li>
                  <li><i class="fas fa-user-nurse"></i> Anaesthesiology backup for complex surgeries</li>
                  <li><i class="fas fa-hand-holding-medical"></i> Comprehensive patient counseling and follow-up care</li>
                  <li><i class="fas fa-file-medical"></i> Support for Ayushman Bharat, ECHS, and TPA patients</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">6. Our Vision for Retina Services</h3>
              <div class="section-content">
                <p>We are committed to early detection, timely treatment, and prevention of avoidable blindness due to retinal disorders. With technology, experience, and compassion — we aim to save sight from the inside out.</p>
                <div class="cta-box">
                  <p>Don't wait until it's too late. Schedule your retina examination today.</p>
                  <a href="appointment.html" class="cta-button">Book a Retina Consultation</a>
                </div>
              </div>
            </div>
          `
        },
        refractive: {
          title: "Myopia Clinic",
          image: "assets/image/MyphiaClinic.png",
          content: `
            <h2>Myopia Clinic</h2>
            <p>Our specialized Myopia Clinic offers comprehensive care for nearsightedness (myopia) in both children and adults. We provide advanced diagnostic tools and personalized treatment plans to manage and control myopia progression.</p>
            
            <h3>Our Myopia Management Services:</h3>
            <ul>
              <li>Comprehensive Myopia Assessment</li>
              <li>Pediatric Myopia Control</li>
              <li>Specialized Contact Lens Fitting</li>
              <li>Myopia Progression Monitoring</li>
            </ul>

            <h3>Treatment Options:</h3>
            <ul>
              <li>Atropine Eye Drops Therapy</li>
              <li>Multifocal Contact Lenses</li>
              <li>Specialized Myopia Control Glasses</li>
              <li>Regular Vision Monitoring</li>
            </ul>

            <h3>Why Choose Our Myopia Clinic?</h3>
            <ul>
              <li>Advanced diagnostic equipment for precise measurements</li>
              <li>Experienced pediatric ophthalmologists</li>
              <li>Personalized treatment plans</li>
              <li>Regular follow-up care</li>
              <li>Family education and support</li>
            </ul>
          `
        },
        glaucoma: {
          title: "Glaucoma Services",
          image: "assets/image/glaucoma.jpg",
          content: `
            <div class="service-header">
              <h2 class="service-title">Glaucoma Services – Saraswati Eye Care Centre</h2>
              <div class="service-intro">
                <p>At Saraswati Eye Care Centre, we understand that glaucoma is often called the "silent thief of sight" because it can cause irreversible vision loss without any warning signs. Our glaucoma specialists are dedicated to early detection, precise diagnosis, and personalized treatment to preserve your vision.</p>
                <p>Led by Dr. Kamal Garg, our glaucoma specialist with fellowship training from Sankara Nethralaya, we offer comprehensive glaucoma care using the latest diagnostic and treatment technologies.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">1. Understanding Glaucoma</h3>
              <div class="section-content">
                <p>Glaucoma is a group of eye conditions that damage the optic nerve, usually due to high intraocular pressure (IOP). Without proper treatment, it can lead to permanent vision loss.</p>
                <div class="warning-box">
                  <i class="fas fa-exclamation-triangle"></i>
                  <p>Early detection and treatment are crucial as vision loss from glaucoma cannot be reversed.</p>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">2. Types of Glaucoma We Treat</h3>
              <div class="section-content">
                <div class="condition-cards">
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Open-Angle Glaucoma</h4>
                    <p>The most common type, develops slowly over time with no early warning signs.</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Angle-Closure Glaucoma</h4>
                    <p>Can develop suddenly and requires immediate medical attention.</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Normal-Tension Glaucoma</h4>
                    <p>Occurs even with normal eye pressure, requiring specialized care.</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Congenital Glaucoma</h4>
                    <p>Present at birth, requires specialized pediatric care.</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">3. Advanced Diagnostic Technology</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-microscope"></i> Optical Coherence Tomography (OCT) for detailed optic nerve analysis</li>
                  <li><i class="fas fa-tachometer-alt"></i> Automated Perimetry for visual field testing</li>
                  <li><i class="fas fa-ruler"></i> Pachymetry for corneal thickness measurement</li>
                  <li><i class="fas fa-camera"></i> Fundus Photography for optic nerve documentation</li>
                  <li><i class="fas fa-chart-line"></i> Gonioscopy for angle structure evaluation</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">4. Treatment Options</h3>
              <div class="section-content">
                <div class="treatment-options">
                  <div class="treatment-card">
                    <i class="fas fa-prescription-bottle-medical"></i>
                    <h4>Medical Treatment</h4>
                    <ul>
                      <li>Eye drops to reduce pressure</li>
                      <li>Oral medications when needed</li>
                      <li>Regular monitoring and adjustments</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-laser"></i>
                    <h4>Laser Treatment</h4>
                    <ul>
                      <li>Selective Laser Trabeculoplasty (SLT)</li>
                      <li>Laser Peripheral Iridotomy (LPI)</li>
                      <li>Cyclophotocoagulation</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-surgery"></i>
                    <h4>Surgical Options</h4>
                    <ul>
                      <li>Trabeculectomy with Mitomycin C</li>
                      <li>Minimally Invasive Glaucoma Surgery (MIGS)</li>
                      <li>Glaucoma Drainage Devices</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">5. Why Choose Our Glaucoma Care?</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-user-md"></i> Expert glaucoma specialist with fellowship training</li>
                  <li><i class="fas fa-laptop-medical"></i> State-of-the-art diagnostic equipment</li>
                  <li><i class="fas fa-clock"></i> Regular monitoring and follow-up care</li>
                  <li><i class="fas fa-file-medical"></i> Comprehensive treatment planning</li>
                  <li><i class="fas fa-hand-holding-medical"></i> Patient education and support</li>
                </ul>
              </div>
            </div>

            <div class="service-section highlight-section">
              <h3 class="section-title">6. Early Detection is Key</h3>
              <div class="section-content">
                <div class="risk-factors">
                  <h4>Risk Factors Include:</h4>
                  <ul class="feature-list">
                    <li><i class="fas fa-user"></i> Age over 40</li>
                    <li><i class="fas fa-dna"></i> Family history of glaucoma</li>
                    <li><i class="fas fa-heartbeat"></i> High blood pressure</li>
                    <li><i class="fas fa-syringe"></i> Diabetes</li>
                    <li><i class="fas fa-glasses"></i> High myopia</li>
                  </ul>
                </div>
                <div class="cta-box">
                  <p>Regular eye examinations are crucial for early detection and prevention of vision loss.</p>
                  <a href="appointment.html" class="cta-button">Book an Eye Examination</a>
                </div>
              </div>
            </div>
          `
        },
        pediatric: {
          title: "Pediatric Ophthalmology & Strabismus Services",
          image: "assets/image/Pediatric.png",
          content: `
            <div class="service-header">
              <h2 class="service-title">Pediatric Ophthalmology & Strabismus Services – Saraswati Eye Care Centre</h2>
              <div class="service-intro">
                <p>At Saraswati Eye Care Centre, we understand that children are not just small adults – their eye care requires a different level of sensitivity, skill, and approach. Led by Dr. Khushboo Gupta, our Pediatric Ophthalmology and Strabismus unit is dedicated to the diagnosis and treatment of eye problems in infants, children, and adolescents with utmost care and patience.</p>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">1. Why Pediatric Eye Care is Unique?</h3>
              <div class="section-content">
                <p>Children's eyes are still developing, and many conditions that affect their vision can be fully corrected if detected early. However, if left untreated, they can result in permanent vision impairment or lazy eye (amblyopia). That's why early screening, timely diagnosis, and age-appropriate treatment are key to lifelong visual health.</p>
                <div class="warning-box">
                  <i class="fas fa-exclamation-triangle"></i>
                  <p>Early detection and treatment are crucial for preventing permanent vision problems in children.</p>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">2. Conditions We Treat</h3>
              <div class="section-content">
                <div class="condition-cards">
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Refractive Errors</h4>
                    <p>Myopia, Hyperopia, Astigmatism</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Amblyopia & Strabismus</h4>
                    <p>Lazy Eye and Squint Management</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Congenital Conditions</h4>
                    <p>Cataracts, Glaucoma, Ptosis</p>
                  </div>
                  <div class="condition-card">
                    <i class="fas fa-eye"></i>
                    <h4>Other Conditions</h4>
                    <p>ROP, Nystagmus, Eye Injuries</p>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">3. Diagnostic Facilities for Children</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-chart-line"></i> Pediatric Visual Acuity Charts (Lea symbols, Snellen)</li>
                  <li><i class="fas fa-eye"></i> Orthoptic Evaluation and Binocular Vision Testing</li>
                  <li><i class="fas fa-microscope"></i> Synoptophore and Prism Bar Testing for Squint</li>
                  <li><i class="fas fa-camera"></i> Pediatric OCT and Fundus Imaging</li>
                  <li><i class="fas fa-glasses"></i> Refraction under cycloplegia</li>
                  <li><i class="fas fa-ruler"></i> Eye alignment and motility testing</li>
                  <li><i class="fas fa-search"></i> Retinoscopy and autorefractor for non-verbal children</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">4. Treatments & Procedures</h3>
              <div class="section-content">
                <div class="treatment-options">
                  <div class="treatment-card">
                    <i class="fas fa-glasses"></i>
                    <h4>Non-Surgical Care</h4>
                    <ul>
                      <li>Glasses prescription and follow-up</li>
                      <li>Patching therapy for Amblyopia</li>
                      <li>Eye muscle training exercises</li>
                      <li>Vision therapy programs</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-surgery"></i>
                    <h4>Surgical Procedures</h4>
                    <ul>
                      <li>Strabismus Surgery</li>
                      <li>Botox injection for squint</li>
                      <li>Pediatric cataract surgery</li>
                      <li>IOL implantation</li>
                    </ul>
                  </div>
                  <div class="treatment-card">
                    <i class="fas fa-hand-holding-medical"></i>
                    <h4>Specialized Care</h4>
                    <ul>
                      <li>Allergic eye management</li>
                      <li>Infective conditions</li>
                      <li>Multidisciplinary care</li>
                      <li>Parent counseling</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div class="service-section highlight-section">
              <h3 class="section-title">5. Why Choose Us for Your Child's Eye Care?</h3>
              <div class="section-content">
                <ul class="feature-list">
                  <li><i class="fas fa-user-md"></i> Expert pediatric ophthalmologist with specialized training</li>
                  <li><i class="fas fa-smile"></i> Child-friendly environment with toys and distraction tools</li>
                  <li><i class="fas fa-certificate"></i> NABH-compliant safety standards</li>
                  <li><i class="fas fa-user-nurse"></i> In-house anesthesiologist for safe surgery</li>
                  <li><i class="fas fa-hand-holding-medical"></i> Comprehensive parent counseling</li>
                </ul>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">6. When Should You Bring Your Child for an Eye Exam?</h3>
              <div class="section-content">
                <div class="timeline-box">
                  <ul class="feature-list">
                    <li><i class="fas fa-calendar-check"></i> At 6 months, 3 years, and before school admission</li>
                    <li><i class="fas fa-exclamation-circle"></i> If showing signs like squinting or eye rubbing</li>
                    <li><i class="fas fa-baby"></i> In premature babies – ROP screening within first month</li>
                    <li><i class="fas fa-dna"></i> Family history of eye conditions</li>
                  </ul>
                </div>
              </div>
            </div>

            <div class="service-section">
              <h3 class="section-title">7. Our Commitment</h3>
              <div class="section-content">
                <p>Our goal is to protect and enhance your child's vision in their critical development years through early diagnosis, gentle care, and scientific precision — because clear vision leads to confident learning and a brighter future.</p>
                <div class="cta-box">
                  <p>Give your child the gift of clear vision. Schedule a pediatric eye examination today.</p>
                  <a href="appointment.html" class="cta-button">Book a Pediatric Eye Consultation</a>
                </div>
              </div>
            </div>
          `
        },
        uveitis: {
          title: "Uveitis and Ocular Immunology",
          image: "assets/image/ocular.png",
          content: `
            <h2>Uveitis and Ocular Immunology</h2>
            <p>Our Uveitis and Ocular Immunology service provides specialized care for inflammatory eye diseases and immune system-related eye conditions.</p>
            
            <h3>Conditions We Treat:</h3>
            <ul>
              <li>Anterior Uveitis</li>
              <li>Intermediate Uveitis</li>
              <li>Posterior Uveitis</li>
              <li>Panuveitis</li>
              <li>Autoimmune Eye Diseases</li>
            </ul>

            <h3>Treatment Options:</h3>
            <ul>
              <li>Anti-inflammatory Medications</li>
              <li>Immunosuppressive Therapy</li>
              <li>Biologic Agents</li>
              <li>Intraocular Injections</li>
            </ul>
          `
        }
      };

      function openServiceModal(serviceType) {
        const modal = document.getElementById('serviceModal');
        const modalBody = document.getElementById('serviceModalBody');
        const service = serviceDetails[serviceType];
        
        if (service) {
          modalBody.innerHTML = `
            <div class="service-details">
              <img src="${service.image}" alt="${service.title}">
              ${service.content}
            </div>
          `;
          
          modal.style.display = 'block';
          document.body.style.overflow = 'hidden';
        }
      }

      function closeServiceModal() {
        const modal = document.getElementById('serviceModal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }

      // Close modal when clicking outside
      window.onclick = function(event) {
        const modal = document.getElementById('serviceModal');
        if (event.target == modal) {
          closeServiceModal();
        }
      }

      // Close modal with Escape key
      document.addEventListener('keydown', function(event) {
        if (event.key === "Escape") {
          closeServiceModal();
        }
      });











      

     // Re-attaching or ensuring modal functions are present

     // Image Modal Functions (Ensure this is present if not already)
     function openImageModal(imageUrl) {
       const modal = document.getElementById('imageModal');
       const modalImg = document.getElementById('modalImage');
       modal.style.display = "block";
       modalImg.src = imageUrl;
       document.body.style.overflow = 'hidden';
     }

     function closeImageModal() {
       const modal = document.getElementById('imageModal');
       modal.style.display = "none";
       document.body.style.overflow = 'auto';
     }

     // Doctor Profile Modal Functions (Ensure this is present if not already)
const doctorProfiles = [
  {
    name: "Dr. Rajesh Garg",
    designation: "Founder & Chairman, Saraswati Eye Care Centre",
    qualifications: "MBBS (PGIMS Rohtak), MS Ophthalmology (GMC Patiala), Fellowship in Glaucoma (Aravind Eye Hospital, Madurai)",
          description: `Dr. Rajesh Garg is the visionary founder and chairman of Saraswati Eye Care Centre, Jind. A distinguished anterior segment surgeon with a passion for innovation, Dr. Garg has dedicated his career to delivering high-quality, patient-centric eye care. He completed his MBBS from PGIMS, Rohtak and pursued his MS in Ophthalmology from Government Medical College, Patiala. He further honed his clinical skills with a prestigious fellowship in Glaucoma from the world-renowned Aravind Eye Hospital, Madurai.\n\nInspired by his grandmother Saraswati Devi, Dr. Garg established Saraswati Eye Care Centre as a modest clinic. His unwavering commitment to excellence led to the expansion of the hospital to its current, state-of-the-art premises in 2016. \n\nDr. Rajesh Garg has a special interest in advanced, customized cataract surgeries, using cutting-edge technologies to provide high-definition visual outcomes tailored to each patient. His love for technology and innovation reflects in every aspect of the hospital's infrastructure and clinical services.\nUnder his leadership, Saraswati Eye Care Centre has evolved into a super-speciality eye hospital, offering comprehensive services in Cataract, Retina, Pediatric Ophthalmology, Glaucoma, and more. \nDr. Garg envisions expanding the legacy of Saraswati Eye Care by establishing a world-class super-speciality eye hospital in Haryana and further scaling advanced eye care across India.`
  },
  {
    name: "Dr. Ajay Garg",
    designation: "Vice Chairman, Saraswati Eye Care Centre",
    qualifications: "MBBS, DOMS (Ophthalmology) – PGIMS Rohtak, Fellowship in Vitreo-Retina – M.M. Joshi Eye Institute, Hubli",
          description: `Dr. Ajay Garg is the Vice Chairman and senior Vitreo-Retina Surgeon at Saraswati Eye Care Centre. A dynamic and highly skilled surgeon, Dr. Garg is known for his speed, precision, and courage in performing complex retinal surgeries.\n\nHe completed both his MBBS and DOMS in Ophthalmology from the prestigious PGIMS, Rohtak, and pursued advanced training in Vitreo-Retinal surgery from M.M. Joshi Eye Institute, one of India's premier retina training centers in Hubli.\n\nDr. Garg joined Saraswati Eye Care Centre in 2017, significantly expanding the hospital's capabilities in managing retinal diseases such as diabetic retinopathy, retinal detachments, macular disorders, and intraocular infections. He is deeply committed to restoring sight in some of the most challenging cases and has earned a reputation for surgical excellence and compassionate care.`
  },
  {
    name: "Dr. Khushboo Gupta",
    designation: "Consultant – Pediatric Ophthalmology & Strabismus",
    qualifications: "MBBS (GMC Patiala), MS Ophthalmology (GMC Amritsar), Fellowship in Pediatric Ophthalmology & Strabismus – Sankara eye hospital, Bangalore",
          description: `Dr. Khushboo Gupta is a skilled Pediatric Ophthalmologist and Strabismus Specialist at Saraswati Eye Care Centre. She offers a gentle, child-friendly approach to treating a wide range of pediatric eye conditions including refractive errors, amblyopia (lazy eye), squint, and congenital cataracts.\n\nShe completed her MBBS from Government Medical College, Patiala and her MS in Ophthalmology from Government Medical College, Amritsar. She went on to pursue a fellowship in Pediatric Ophthalmology and Strabismus from the prestigious Sankara eye hospital Bangalore, where she received extensive training in both medical and surgical management of childhood eye disorders.\n\nIn addition to her pediatric expertise, Dr. Khushboo Gupta is a highly efficient cataract surgeon, with a strong track record of successful outcomes using modern phacoemulsification techniques.\n\nSince joining Saraswati Eye Care Centre in 2025, she has been instrumental in expanding the hospital's subspecialty offerings and is committed to providing quality, ethical care to children, adults, and elderly patients alike . `
  }, 
  {
    name: "Dr. Kamal Garg",
    designation: "Visiting Consultant – Glaucoma & Cataract Surgery",
    qualifications: "MBBS (MAMC Agroha), MS Ophthalmology (PGIMS Rohtak), Fellowship in Glaucoma – Sankara Nethralaya, Chennai",
          description: `Dr. Kamal Garg is a dedicated ophthalmologist with a strong academic foundation and extensive clinical expertise. He completed his MBBS from Maharaja Agrasen Medical College (MAMC), Agroha in 2013, followed by MS in Ophthalmology from PGIMS, Rohtak in 2018. He further pursued specialized fellowship training in Glaucoma at the prestigious Medical Research Foundation, Sankara Nethralaya, Chennai.\n\nWith a deep understanding of both medical and surgical ophthalmology, Dr. Kamal Garg has a particular interest and expertise in the management of glaucoma. He is especially skilled in advanced surgical techniques, including:\n• Trabeculectomy with Mitomycin C\n• Minimally Invasive Glaucoma Surgery (MIGS)\n\nAt Saraswati Eye Care Centre, Dr. Kamal Garg serves as a Visiting Glaucoma Surgeon, offering expert evaluation and surgical management of complex glaucoma cases. His precise surgical skills and evidence-based approach contribute significantly to the hospital's commitment to advanced and ethical eye care. `
  },
  {
    name: "Dr. Yogendra Gupta",
    designation: "Consultant – Anaesthesiology",
    qualifications: "MBBS (SBHGMC, Dhule, Maharashtra), Diploma in Anaesthesia (LHMC, New Delhi), DNB Anaesthesiology (Sterling Hospitals, Ahmedabad)",
          description: `Dr. Yogendra Gupta is a highly qualified and experienced Consultant Anaesthesiologist at Saraswati Eye Care Centre. With advanced training and a calm, precise approach, he ensures the highest standards of safety and comfort for surgical patients.\n\nHe completed his MBBS from SBHGMC, Dhule (Maharashtra), followed by a Diploma in Anaesthesia from Lady Hardinge Medical College, New Delhi, and a DNB in Anaesthesiology from Sterling Hospitals, Ahmedabad).\n\nDr. Gupta has previously served at premier institutions including Medanta – The Medicity and Artemis Hospital, Gurugram, where he gained extensive experience in managing high-risk cases, advanced anesthesia techniques, and critical care.\n\nAt Saraswati Eye Care Centre, he leads the Pre-Anaesthesia Check-up (PAC) process, assesses patient fitness for surgery, manages perioperative care for high-risk patients, and ensures complete support and surgical comfort for the operating team. His presence brings an added layer of safety, especially in pediatric and geriatric cases requiring general anaesthesia.`
  }
];

function openModal(index) {
  const modal = document.getElementById('modal');
  const modalBody = document.getElementById('modal-body');
  const doctor = doctorProfiles[index];
  
  // Array of doctor images
  const doctorImages = [
    'assets/image/sarswati_rajesh.png',
    'assets/image/Saraswati DR Ajay Garg[1].png',
    'assets/image/Saraswati DR Khushboo Gupta[1].png',
    'assets/image/kamalgarg.png',
    'assets/image/dryogendergupt.png'
  ];
  
  modalBody.innerHTML = `
    <div class="doctor-profile">
            <img src="${doctorImages[index]}" alt="${doctor.name}">
      <div class="doctor-info">
        <h2>${doctor.name}</h2>
        <p class="designation">${doctor.designation}</p>
        <div class="qualifications">${doctor.qualifications}</div>
              <div class="description">${doctor.description.split('\\n\\n').map(para => `<p>${para}</p>`).join('')}</div>
      </div>
    </div>
  `;
  
  modal.style.display = 'block';
  document.body.style.overflow = 'hidden';
  modal.scrollTop = 0;
}

function closeModal() {
  const modal = document.getElementById('modal');
  modal.style.display = 'none';
  document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
  const modal = document.getElementById('modal');
        const imageModal = document.getElementById('imageModal');
  if (event.target == modal) {
    closeModal();
        } else if (event.target == imageModal) {
          closeImageModal();
  }
}

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
  if (event.key === "Escape") {
    closeModal();
    closeImageModal();
  }
});

     // Mobile Menu Toggle Functionality
     document.addEventListener('DOMContentLoaded', function() {
       const menuToggle = document.getElementById('menuToggle');
       const mainNav = document.getElementById('mainNav');
       const closeMenu = document.getElementById('closeMenu');

       // Open menu when hamburger is clicked
       menuToggle.addEventListener('click', function() {
         mainNav.classList.add('active');
         document.body.style.overflow = 'hidden'; // Prevent background scrolling
       });

       // Close menu when close button is clicked
       closeMenu.addEventListener('click', function() {
         mainNav.classList.remove('active');
         document.body.style.overflow = 'auto'; // Restore scrolling
       });

       // Close menu when clicking outside
       document.addEventListener('click', function(event) {
         if (mainNav.classList.contains('active') && 
             !mainNav.contains(event.target) && 
             !menuToggle.contains(event.target)) {
           mainNav.classList.remove('active');
           document.body.style.overflow = 'auto';
         }
       });

       // Close menu when pressing Escape key
       document.addEventListener('keydown', function(event) {
         if (event.key === 'Escape' && mainNav.classList.contains('active')) {
           mainNav.classList.remove('active');
           document.body.style.overflow = 'auto';
         }
       });
     });
   

    // Add Fullscreen Slider JavaScript  

     document.addEventListener('DOMContentLoaded', function() {
       const sliderImages = document.querySelectorAll('.fullscreen-slider .slider-img');
       const indicators = document.querySelectorAll('.slider-indicator');
       let currentImageIndex = 0;
       let touchStartX = 0;
       let touchEndX = 0;
       let isTransitioning = false;

       function showImage(index) {
         if (isTransitioning) return;
         
         isTransitioning = true;
         
         // Remove active class from all images and indicators
         sliderImages.forEach(img => img.classList.remove('active'));
         indicators.forEach(indicator => indicator.classList.remove('active'));
         
         // Add active class to current image and indicator
         sliderImages[index].classList.add('active');
         indicators[index].classList.add('active');
         
         // Reset transition flag after animation completes
         setTimeout(() => {
           isTransitioning = false;
         }, 500);
       }

       function nextImage() {
         if (sliderImages.length === 0) return;
         currentImageIndex = (currentImageIndex + 1) % sliderImages.length;
         showImage(currentImageIndex);
       }

       function prevImage() {
         if (sliderImages.length === 0) return;
         currentImageIndex = (currentImageIndex - 1 + sliderImages.length) % sliderImages.length;
         showImage(currentImageIndex);
       }

       function goToSlide(index) {
         if (index >= 0 && index < sliderImages.length) {
           currentImageIndex = index;
           showImage(currentImageIndex);
         }
       }

       // Make functions globally accessible
       window.nextSlide = nextImage;
       window.prevSlide = prevImage;
       window.goToSlide = goToSlide;

       // Show the first image initially
       if (sliderImages.length > 0) {
         showImage(currentImageIndex);
       }

       // Change image every 5 seconds (only on desktop)
       let slideInterval;
       
       function startAutoSlide() {
         if (window.innerWidth > 768) { // Only auto-slide on desktop
           slideInterval = setInterval(nextImage, 5000);
         }
       }
       
       function stopAutoSlide() {
         if (slideInterval) {
           clearInterval(slideInterval);
         }
       }

       // Start auto-slide
       startAutoSlide();

       // Pause auto-slide on mobile touch
       const slider = document.querySelector('.fullscreen-slider');
       if (slider) {
         // Touch events for mobile swipe
         slider.addEventListener('touchstart', function(e) {
           stopAutoSlide();
           touchStartX = e.changedTouches[0].screenX;
         }, { passive: true });

         slider.addEventListener('touchend', function(e) {
           touchEndX = e.changedTouches[0].screenX;
           handleSwipe();
           startAutoSlide(); // Resume auto-slide after touch
         }, { passive: true });

         // Mouse events for desktop
         slider.addEventListener('mouseenter', stopAutoSlide);
         slider.addEventListener('mouseleave', startAutoSlide);
       }

       function handleSwipe() {
         const swipeThreshold = 50;
         const diff = touchStartX - touchEndX;
         
         if (Math.abs(diff) > swipeThreshold) {
           if (diff > 0) {
             // Swipe left - next image
             nextImage();
           } else {
             // Swipe right - previous image
             prevImage();
           }
         }
       }

       // Handle window resize
       window.addEventListener('resize', function() {
         // Restart auto-slide with new conditions
         stopAutoSlide();
         startAutoSlide();
       });

       // Keyboard navigation
       document.addEventListener('keydown', function(e) {
         if (e.key === 'ArrowLeft') {
           prevImage();
         } else if (e.key === 'ArrowRight') {
           nextImage();
         }
       });

       // Add loading optimization for mobile
       function preloadImages() {
         sliderImages.forEach(img => {
           if (img.src) {
             const image = new Image();
             image.src = img.src;
           }
         });
       }

       // Preload images for better performance
       preloadImages();
     });
   


// Video functionality

    // function playVideo(videoId) {
    //   const video = document.getElementById(videoId);
    //   const thumbnail = video.previousElementSibling;
    //   const playButton = thumbnail.querySelector('.play-button');
      
    //   thumbnail.style.display = 'none';
    //   video.style.display = 'block';
    //   video.play();
      
    //   video.addEventListener('ended', function() {
    //     video.style.display = 'none';
    //     thumbnail.style.display = 'block';
    //   });
    // }
  





    function playVideo(videoId) {
  const video = document.getElementById(videoId);
  const videoCard = video.parentElement;
  const thumbnail = videoCard.querySelector('.video-thumbnail');
  const playButton = thumbnail.querySelector('.play-button');

  // Hide thumbnail and show video
  thumbnail.style.display = 'none';
  video.style.display = 'block';
  video.play();

  video.addEventListener('ended', function () {
    video.style.display = 'none';
    thumbnail.style.display = 'block';
  });
}


  


     
  










