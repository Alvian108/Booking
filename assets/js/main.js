document.addEventListener('DOMContentLoaded', function() {
    // Data Villa (bisa diganti dengan API call)
    const villas = [
      {
        id: 1,
        name: "Villa Candi Kecil Tiga",
        location: "Bali",
        price: 2800000,
        rating: 4.9,
        maxGuests: 6,
        bedrooms: 3,
        hasPool: true,
        image: "villa-1.png",
        promo: true
      },
      {
        id: 2,
        name: "Villa Ibiza",
        location: "Lombok",
        price: 2100000,
        rating: 4.8,
        maxGuests: 6,
        bedrooms: 3,
        hasPool: true,
        image: "villa-2.png",
        promo: false
      },
      {
        id: 3,
        name: "Villa Dewa",
        location: "Yogyakarta",
        price: 2500000,
        rating: 4.7,
        maxGuests: 6,
        bedrooms: 3,
        hasPool: true,
        image: "villa-3.png",
        promo: false
      },
      {
        id: 4,
        name: "Villa Pantai Indah",
        location: "Bali",
        price: 3200000,
        rating: 4.9,
        maxGuests: 8,
        bedrooms: 4,
        hasPool: true,
        image: "villa-4.png",
        promo: true
      },
      {
        id: 5,
        name: "Villa Sunset View",
        location: "Lombok",
        price: 2400000,
        rating: 4.6,
        maxGuests: 4,
        bedrooms: 2,
        hasPool: true,
        image: "villa-5.png",
        promo: false
      },
      {
        id: 6,
        name: "Villa Gunung Seribu",
        location: "Yogyakarta",
        price: 1800000,
        rating: 4.5,
        maxGuests: 4,
        bedrooms: 2,
        hasPool: false,
        image: "villa-6.png",
        promo: true
      }
    ];
  
    // Data Testimonial
    const testimonials = [
      {
        name: "Sarah Wijaya",
        rating: 5,
        comment: "Villa yang sangat nyaman dengan pemandangan langsung ke pantai. Pelayanannya sangat memuaskan!",
      },
      {
        name: "Budi Santoso",
        rating: 4.5,
        comment: "Pengalaman menginap yang luar biasa. Fasilitas lengkap dan lokasi strategis. Pasti akan kembali lagi!",
      },
      {
        name: "Dewi Lestari",
        rating: 5,
        comment: "Sempurna untuk liburan keluarga. Kolam renang pribadi membuat anak-anak sangat senang.",
      },
      {
        name: "Andi Permana",
        rating: 4,
        comment: "Pelayanan sangat baik, villa bersih dan nyaman. Harga juga sangat worth it untuk fasilitas yang diberikan.",
      },
      {
        name: "Rina Wijayanti",
        rating: 5,
        comment: "Pertama kali booking villa online dan hasilnya melebihi ekspektasi. Sangat direkomendasikan!",
      }
    ];
  
    // Inisialisasi elemen
    const villaContainer = document.querySelector('#villas .row');
    const testimonialTrack = document.querySelector('.testimonial-track');
    const loadMoreBtn = document.getElementById('loadMore');
    const searchForm = document.getElementById('searchForm');
    const bookingForm = document.getElementById('bookingForm');
    const toastEl = document.getElementById('liveToast');
    const toast = new bootstrap.Toast(toastEl);
    const prevTestimonialBtn = document.querySelector('.testimonial-prev');
    const nextTestimonialBtn = document.querySelector('.testimonial-next');
  
    // Variabel state
    let currentVillas = 3;
    let currentTestimonial = 0;
  
    // Fungsi untuk menampilkan villa
    function renderVillas(limit = 3) {
      villaContainer.innerHTML = '';
      
      villas.slice(0, limit).forEach(villa => {
        const villaCard = document.createElement('div');
        villaCard.className = 'col-md-6 col-lg-4 villa-item';
        villaCard.innerHTML = `
          <div class="card border-0 shadow-sm h-100">
            <div class="position-relative">
              <img src="assets/img/${villa.image}" class="card-img-top" alt="${villa.name}">
              ${villa.promo ? '<div class="badge bg-primary position-absolute top-0 end-0 m-3">Promo</div>' : ''}
              <div class="position-absolute bottom-0 start-0 m-3">
                <span class="badge bg-white text-dark"><i class="fas fa-map-marker-alt text-primary me-1"></i> ${villa.location}</span>
              </div>
            </div>
            <div class="card-body">
              <div class="d-flex justify-content-between align-items-start mb-2">
                <h5 class="card-title mb-0">${villa.name}</h5>
                <div class="text-warning">
                  ${renderRatingStars(villa.rating)}
                  <span class="ms-1">${villa.rating}</span>
                </div>
              </div>
              <p class="text-muted mb-3"><i class="fas fa-users me-2"></i>Maksimal ${villa.maxGuests} orang</p>
              <div class="d-flex justify-content-between align-items-center">
                <div>
                  <span class="text-primary fw-bold fs-5">${formatPrice(villa.price)}</span>
                  <span class="text-muted d-block">/malam</span>
                </div>
                <button class="btn btn-sm btn-outline-primary btn-booking" data-villa-id="${villa.id}" data-villa-name="${villa.name}">
                  Detail
                </button>
              </div>
            </div>
          </div>
        `;
        villaContainer.appendChild(villaCard);
      });
      
      // Update tombol load more
      if (limit >= villas.length) {
        loadMoreBtn.style.display = 'none';
      } else {
        loadMoreBtn.style.display = 'inline-block';
      }
    }
  
    // Fungsi untuk menampilkan rating bintang
    function renderRatingStars(rating) {
      let stars = '';
      const fullStars = Math.floor(rating);
      const hasHalfStar = rating % 1 >= 0.5;
      
      for (let i = 0; i < fullStars; i++) {
        stars += '<i class="fas fa-star"></i>';
      }
      
      if (hasHalfStar) {
        stars += '<i class="fas fa-star-half-alt"></i>';
      }
      
      const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
      for (let i = 0; i < emptyStars; i++) {
        stars += '<i class="far fa-star"></i>';
      }
      
      return stars;
    }
  
    // Fungsi untuk menampilkan testimonial
    function renderTestimonials() {
      testimonialTrack.innerHTML = '';
      
      testimonials.forEach((testimonial, index) => {
        const testimonialItem = document.createElement('div');
        testimonialItem.className = `testimonial-slide ${index === 0 ? 'active' : ''}`;
        testimonialItem.innerHTML = `
          <div class="card border-0 shadow-sm h-100 mx-auto" style="max-width: 400px;">
            <div class="card-body p-4">
              <div class="d-flex mb-3">
                <img src="assets/img/${testimonial.image}" class="rounded-circle me-3" width="50" height="50" alt="${testimonial.name}">
                <div>
                  <h6 class="mb-0">${testimonial.name}</h6>
                  <div class="text-warning small">
                    ${renderRatingStars(testimonial.rating)}
                  </div>
                </div>
              </div>
              <p class="card-text">"${testimonial.comment}"</p>
            </div>
          </div>
        `;
        testimonialTrack.appendChild(testimonialItem);
      });
    }
  
    // Fungsi untuk memformat harga
    function formatPrice(price) {
      return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(price);
    }
  
    // Fungsi untuk menampilkan toast notification
    function showToast(type, message) {
      const toastBody = document.querySelector('.toast-body');
      toastBody.textContent = message;
      
      const toastHeader = document.querySelector('.toast-header');
      if (type === 'error') {
        toastHeader.style.backgroundColor = '#f8d7da';
        toastHeader.style.color = '#721c24';
      } else {
        toastHeader.style.backgroundColor = '#d1e7dd';
        toastHeader.style.color = '#0f5132';
      }
      
      toast.show();
    }
  
    // Fungsi untuk countdown timer
    function updateCountdown() {
      const endDate = new Date();
      endDate.setDate(endDate.getDate() + 7); // Promo berakhir 7 hari dari sekarang
      
      const countdown = setInterval(() => {
        const now = new Date().getTime();
        const distance = endDate - now;
        
        if (distance < 0) {
          clearInterval(countdown);
          document.getElementById('days').textContent = '00';
          document.getElementById('hours').textContent = '00';
          document.getElementById('minutes').textContent = '00';
          document.getElementById('seconds').textContent = '00';
          return;
        }
        
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
      }, 1000);
    }
  
    // Event Listeners
    loadMoreBtn.addEventListener('click', function() {
      currentVillas += 3;
      renderVillas(currentVillas);
    });
  
    searchForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const location = document.getElementById('searchLocation').value;
      const checkIn = document.getElementById('searchCheckIn').value;
      const checkOut = document.getElementById('searchCheckOut').value;
      
      if (!location || !checkIn || !checkOut) {
        showToast('error', 'Harap isi semua field pencarian');
        return;
      }
      
      // Simulasi loading
      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
      
      // Simulasi API call
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        
        const filteredVillas = villas.filter(villa => villa.location === location);
        if (filteredVillas.length > 0) {
          showToast('success', `Menemukan ${filteredVillas.length} villa di ${location}`);
        } else {
          showToast('info', `Tidak menemukan villa di ${location}, menampilkan semua villa`);
        }
      }, 1500);
    });
  
    document.addEventListener('click', function(e) {
      if (e.target.classList.contains('btn-booking') || e.target.closest('.btn-booking')) {
        const btn = e.target.classList.contains('btn-booking') ? e.target : e.target.closest('.btn-booking');
        const villaName = btn.getAttribute('data-villa-name');
        
        document.getElementById('villaName').value = villaName;
        
        const modal = new bootstrap.Modal(document.getElementById('bookingModal'));
        modal.show();
      }
    });
  
    bookingForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const checkIn = new Date(document.getElementById('checkIn').value);
      const checkOut = new Date(document.getElementById('checkOut').value);
      
      if (checkOut <= checkIn) {
        showToast('error', 'Tanggal check out harus setelah tanggal check in');
        return;
      }
      
      // Simulasi loading
      const submitBtn = this.querySelector('button[type="submit"]');
      submitBtn.classList.add('is-loading');
      submitBtn.disabled = true;
      
      // Simulasi proses booking
      setTimeout(() => {
        submitBtn.classList.remove('is-loading');
        submitBtn.disabled = false;
        
        showToast('success', 'Booking berhasil! Kami akan mengirimkan konfirmasi via email.');
        
        // Reset form dan tutup modal
        this.reset();
        const modal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        modal.hide();
      }, 2000);
    });
  
    prevTestimonialBtn.addEventListener('click', function() {
      currentTestimonial = (currentTestimonial - 1 + testimonials.length) % testimonials.length;
      updateTestimonialDisplay();
    });
  
    nextTestimonialBtn.addEventListener('click', function() {
      currentTestimonial = (currentTestimonial + 1) % testimonials.length;
      updateTestimonialDisplay();
    });
  
    function updateTestimonialDisplay() {
      const slides = document.querySelectorAll('.testimonial-slide');
      slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentTestimonial);
      });
    }
  
    // Animasi scroll untuk navbar
    window.addEventListener('scroll', function() {
      const navbar = document.querySelector('.navbar');
      if (window.scrollY > 50) {
        navbar.classList.add('navbar-scrolled', 'shadow');
      } else {
        navbar.classList.remove('navbar-scrolled', 'shadow');
      }
    });
  
    // Set tanggal minimum untuk booking (hari ini)
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('searchCheckIn').min = today;
    document.getElementById('searchCheckOut').min = today;
    document.getElementById('checkIn').min = today;
    document.getElementById('checkOut').min = today;
  
    // Inisialisasi
    renderVillas(currentVillas);
    renderTestimonials();
    updateCountdown();
    updateTestimonialDisplay();
  });