        document.getElementById('registerForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const firstName = document.getElementById('firstName').value;
            const lastName = document.getElementById('lastName').value;
            const email = document.getElementById('email').value;
            const phone = document.getElementById('phone').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const birthDate = document.getElementById('birthDate').value;
            const gender = document.getElementById('gender').value;
            const agreeTerms = document.getElementById('agreeTerms').checked;
            const newsletter = document.getElementById('newsletter').checked;
            
            const successMessage = document.getElementById('successMessage');
            const errorMessage = document.getElementById('errorMessage');
            
            // Validasi
            if (!firstName || !email || !phone || !password || !confirmPassword || !agreeTerms) {
                showMessage(errorMessage, 'Harap isi semua field yang wajib diisi!');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage(errorMessage, 'Kata sandi tidak cocok!');
                return;
            }
            
            if (password.length < 8) {
                showMessage(errorMessage, 'Kata sandi harus minimal 8 karakter!');
                return;
            }
            
            // Simulasi pendaftaran berhasil
            showMessage(successMessage, 'Pendaftaran berhasil! Silakan verifikasi email Anda.');
            
            // Reset form
            document.getElementById('registerForm').reset();
            resetPasswordStrength();
            
            // Di aplikasi nyata, di sini akan ada kode untuk mengirim data ke server
            console.log('Data Pendaftaran:', {
                firstName, lastName, email, phone, password, birthDate, gender, newsletter
            });
        });
        
        function showMessage(element, text) {
            // Sembunyikan semua pesan terlebih dahulu
            document.querySelectorAll('.message').forEach(msg => {
                msg.style.display = 'none';
            });
            
            // Tampilkan pesan yang diinginkan
            element.querySelector('span').textContent = text;
            element.style.display = 'block';
            
            // Scroll ke atas untuk melihat pesan
            window.scrollTo(0, 0);
        }
        
        // Validasi kekuatan password
        document.getElementById('password').addEventListener('input', function() {
            checkPasswordStrength(this.value);
            checkPasswordMatch();
        });
        
        document.getElementById('confirmPassword').addEventListener('input', checkPasswordMatch);
        
        function checkPasswordStrength(password) {
            const strengthBar = document.getElementById('passwordStrength');
            const strengthText = document.getElementById('strengthText');
            
            // Reset
            strengthBar.className = 'strength-fill';
            strengthText.textContent = '-';
            strengthBar.style.width = '0%';
            
            if (password.length === 0) return;
            
            let strength = 0;
            let feedback = '';
            
            // Kriteria kekuatan password
            if (password.length >= 8) strength += 1;
            if (/[a-z]/.test(password)) strength += 1;
            if (/[A-Z]/.test(password)) strength += 1;
            if (/[0-9]/.test(password)) strength += 1;
            if (/[^A-Za-z0-9]/.test(password)) strength += 1;
            
            // Tampilkan hasil
            if (strength <= 2) {
                strengthBar.classList.add('strength-weak');
                strengthText.textContent = 'Lemah';
                strengthText.style.color = '#e53e3e';
            } else if (strength === 3) {
                strengthBar.classList.add('strength-medium');
                strengthText.textContent = 'Cukup';
                strengthText.style.color = '#dd6b20';
            } else if (strength === 4) {
                strengthBar.classList.add('strength-strong');
                strengthText.textContent = 'Kuat';
                strengthText.style.color = '#38a169';
            } else {
                strengthBar.classList.add('strength-very-strong');
                strengthText.textContent = 'Sangat Kuat';
                strengthText.style.color = '#25855a';
            }
        }
        
        function checkPasswordMatch() {
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            const matchElement = document.getElementById('passwordMatch');
            
            if (confirmPassword.length === 0) {
                matchElement.textContent = '';
                return;
            }
            
            if (password === confirmPassword) {
                matchElement.textContent = 'Kata sandi cocok';
                matchElement.style.color = '#38a169';
            } else {
                matchElement.textContent = 'Kata sandi tidak cocok';
                matchElement.style.color = '#e53e3e';
            }
        }
        
        function resetPasswordStrength() {
            const strengthBar = document.getElementById('passwordStrength');
            const strengthText = document.getElementById('strengthText');
            
            strengthBar.className = 'strength-fill';
            strengthText.textContent = '-';
            strengthBar.style.width = '0%';
            document.getElementById('passwordMatch').textContent = '';
        }
        
        // Validasi email real-time
        document.getElementById('email').addEventListener('blur', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.style.borderColor = '#e53e3e';
                this.style.boxShadow = '0 0 0 2px rgba(229, 62, 62, 0.2)';
            } else {
                this.style.borderColor = '#ddd';
                this.style.boxShadow = 'none';
            }
        });
        
        // Animasi sederhana untuk tombol sosial media
        document.querySelectorAll('.social-btn').forEach(btn => {
            btn.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-3px)';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });