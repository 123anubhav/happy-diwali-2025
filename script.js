const starsContainer = document.getElementById('stars');
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            starsContainer.appendChild(star);
        }
        
        // Audio elements
        const backgroundMusic = document.getElementById('backgroundMusic');
        const musicBtnFixed = document.getElementById('musicBtnFixed');
        const musicSlider = document.getElementById('musicSlider');
        let isPlaying = false;
        
        // Music control
        musicBtnFixed.addEventListener('click', function() {
            if (isPlaying) {
                backgroundMusic.pause();
                musicBtnFixed.textContent = '🔊 Play Music';
                musicBtnFixed.classList.remove('playing');
                isPlaying = false;
            } else {
                backgroundMusic.play().then(() => {
                    musicBtnFixed.textContent = '🔇 Pause Music';
                    musicBtnFixed.classList.add('playing');
                    isPlaying = true;
                }).catch(error => {
                    console.log('Audio play failed:', error);
                    // Handle autoplay restrictions
                    alert('Please interact with the page to enable music playback.');
                });
            }
        });
        
        // Music slider control
        musicSlider.addEventListener('input', function() {
            const sliderValue = this.value;
            backgroundMusic.currentTime = (sliderValue / 100) * backgroundMusic.duration;
        });
        
        // Update slider as music plays
        backgroundMusic.addEventListener('timeupdate', function() {
            const currentTime = backgroundMusic.currentTime;
            const duration = backgroundMusic.duration;
            if (duration > 0) {
                const percentage = (currentTime / duration) * 100;
                musicSlider.value = percentage;
            }
        });
        
        // Reset slider when music ends
        backgroundMusic.addEventListener('ended', function() {
            musicSlider.value = 0;
            musicBtnFixed.textContent = '🔊 Play Music';
            musicBtnFixed.classList.remove('playing');
            isPlaying = false;
        });
        
        let litCount = 0;
        const diyas = document.querySelectorAll('.diya-interactive');
        const counter = document.getElementById('counter');
        const fireworkBtn = document.getElementById('fireworkBtn');
        const resetBtn = document.getElementById('resetBtn');
        diyas.forEach(diya => {
            diya.addEventListener('click', function (event) {
                if (this.classList.contains('lit')) {
                    this.classList.remove('lit');
                    litCount--;
                } else {
                    this.classList.add('lit');
                    litCount++;
                    createSparkle(event.clientX, event.clientY);
                    if (litCount === 5) {
                        setTimeout(() => {
                            autoLaunchFireworks();
                        }, 500);
                    }
                }
                counter.textContent = `${litCount} / 5 Diyas Lit 🪔`;
            });
        });
        let rangoliCount = 0;
        const rangoliTiles = document.querySelectorAll('.rangoli-tile');
        const rangoliCounter = document.getElementById('rangoliCounter');
        const rangoliCompleteMsg = document.getElementById('rangoliCompleteMsg');
        rangoliTiles.forEach(tile => {
            tile.addEventListener('click', function (event) {
                if (!this.classList.contains('filled')) {
                    this.classList.add('filled');
                    rangoliCount++;
                    rangoliCounter.textContent = `${rangoliCount} / 12 Tiles Painted 🎨`;
                    const rect = this.getBoundingClientRect();
                    const centerX = rect.left + rect.width / 2;
                    const centerY = rect.top + rect.height / 2;
                    createSparkle(centerX, centerY);
                    if (rangoliCount === 12) {
                        setTimeout(() => {
                            completeRangoli();
                        }, 500);
                    }
                }
            });
        });
        function completeRangoli() {
            rangoliCompleteMsg.classList.add('show');
            const rangoliGrid = document.getElementById('rangoliGrid');
            const perfectRangoli = document.getElementById('perfectRangoli');
            setTimeout(() => {
                rangoliGrid.classList.add('completed');
                perfectRangoli.classList.add('show');
            }, 800);
            for (let i = 0; i < 20; i++) {
                setTimeout(() => createFirework(), i * 100);
            }
            setTimeout(() => {
                for (let i = 0; i < 15; i++) {
                    setTimeout(() => createFirework(), i * 150);
                }
            }, 3000);
        }
        resetBtn.addEventListener('click', () => {
            diyas.forEach(diya => diya.classList.remove('lit'));
            litCount = 0;
            counter.textContent = '0 / 5 Diyas Lit 🪔';
            rangoliTiles.forEach(tile => tile.classList.remove('filled'));
            rangoliCount = 0;
            rangoliCounter.textContent = '0 / 12 Tiles Painted 🎨';
            rangoliCompleteMsg.classList.remove('show');
            const rangoliGrid = document.getElementById('rangoliGrid');
            const perfectRangoli = document.getElementById('perfectRangoli');
            rangoliGrid.classList.remove('completed');
            perfectRangoli.classList.remove('show');
            
            // Reset music
            backgroundMusic.currentTime = 0;
            musicSlider.value = 0;
            if (isPlaying) {
                backgroundMusic.pause();
                musicBtnFixed.textContent = '🔊 Play Music';
                musicBtnFixed.classList.remove('playing');
                isPlaying = false;
            }
        });
        function createSparkle(x, y) {
            const sparkle = document.createElement('div');
            sparkle.className = 'sparkle';
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            document.body.appendChild(sparkle);
            setTimeout(() => sparkle.remove(), 1000);
        }
        fireworkBtn.addEventListener('click', launchFireworks);
        function launchFireworks() {
            for (let i = 0; i < 5; i++) {
                setTimeout(() => createFirework(), i * 300);
            }
        }
        function autoLaunchFireworks() {
            for (let i = 0; i < 15; i++) {
                setTimeout(() => createFirework(), i * 200);
            }
        }
        function createFirework() {
            const colors = ['#ff1493', '#ffd700', '#ff6b00', '#00ff00', '#00bfff', '#ff00ff', '#ffaa00'];
            const x = Math.random() * window.innerWidth;
            const y = Math.random() * (window.innerHeight * 0.6);
            const color = colors[Math.floor(Math.random() * colors.length)];
            for (let i = 0; i < 30; i++) {
                const firework = document.createElement('div');
                firework.className = 'firework';
                firework.style.background = color;
                const angle = (i / 30) * Math.PI * 2;
                const distance = 80 + Math.random() * 150;
                firework.style.setProperty('--fx', Math.cos(angle) * distance + 'px');
                firework.style.setProperty('--fy', Math.sin(angle) * distance + 'px');
                firework.style.left = x + 'px';
                firework.style.top = y + 'px';
                document.getElementById('fireworksContainer').appendChild(firework);
                setTimeout(() => firework.remove(), 1500);
            }
        }
        setTimeout(() => {
            for (let i = 0; i < 8; i++) {
                setTimeout(() => createFirework(), i * 400);
            }
        }, 1000);