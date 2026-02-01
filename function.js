// Floating hearts
        function createFloatingHeart() {
            const heart = document.createElement('div');
            heart.className = 'heart';
            heart.innerHTML = '♥';
            heart.style.left = Math.random() * 100 + '%';
            heart.style.animationDuration = (Math.random() * 10 + 10) + 's';
            heart.style.animationDelay = Math.random() * 5 + 's';
            heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
            
            document.getElementById('heartsContainer').appendChild(heart);
            
            setTimeout(() => {
                heart.remove();
            }, 20000);
        }

        // Create hearts periodically
        setInterval(createFloatingHeart, 800);
        
        // Initial hearts
        for (let i = 0; i < 10; i++) {
            setTimeout(createFloatingHeart, i * 300);
        }

        // Love messages
        const loveMessages = [
            "You are my everything ♥",
            "My heart beats only for you",
            "Forever and always, my love",
            "You complete me in every way",
            "Every day with you is a blessing",
            "You are my happily ever after",
            "I fall in love with you more each day",
            "You are my dream come true",
            "Together is my favorite place to be",
            "You make my heart smile"
        ];

        let messageIndex = 0;

        document.getElementById('loveButton').addEventListener('click', function(e) {
            const messageDisplay = document.getElementById('messageDisplay');
            messageDisplay.textContent = loveMessages[messageIndex];
            messageDisplay.classList.remove('show');
            
            setTimeout(() => {
                messageDisplay.classList.add('show');
            }, 10);
            
            messageIndex = (messageIndex + 1) % loveMessages.length;

            // Create sparkle effect
            createSparkles(e.clientX, e.clientY);
        });

        // Sparkle effect
        function createSparkles(x, y) {
            const sparkleCount = 12;
            const colors = ['#D4526E', '#B83B5E', '#D4AF37', '#F9E0E4'];
            
            for (let i = 0; i < sparkleCount; i++) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.innerHTML = '✨';
                sparkle.style.left = x + 'px';
                sparkle.style.top = y + 'px';
                sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
                
                const angle = (Math.PI * 2 * i) / sparkleCount;
                const distance = 50 + Math.random() * 50;
                const tx = Math.cos(angle) * distance;
                const ty = Math.sin(angle) * distance;
                
                sparkle.style.setProperty('--tx', tx + 'px');
                sparkle.style.setProperty('--ty', ty + 'px');
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }
        }

        // Gallery item click effect
        document.querySelectorAll('.gallery-item').forEach(item => {
            item.addEventListener('click', function(e) {
                const rect = this.getBoundingClientRect();
                const x = rect.left + rect.width / 2;
                const y = rect.top + rect.height / 2;
                createSparkles(x, y);
            });
        });

        // Mouse trail hearts
        let mouseTrailTimeout;
        document.addEventListener('mousemove', function(e) {
            clearTimeout(mouseTrailTimeout);
            mouseTrailTimeout = setTimeout(() => {
                if (Math.random() < 0.1) {
                    const heart = document.createElement('div');
                    heart.innerHTML = '♥';
                    heart.style.position = 'fixed';
                    heart.style.left = e.clientX + 'px';
                    heart.style.top = e.clientY + 'px';
                    heart.style.color = '#D4526E';
                    heart.style.pointerEvents = 'none';
                    heart.style.fontSize = '12px';
                    heart.style.animation = 'fadeOut 1s ease-out forwards';
                    heart.style.zIndex = '9999';
                    
                    document.body.appendChild(heart);
                    
                    setTimeout(() => heart.remove(), 1000);
                }
            }, 50);
        });

        // Add fadeOut animation for mouse trail
        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeOut {
                from {
                    opacity: 1;
                    transform: translateY(0);
                }
                to {
                    opacity: 0;
                    transform: translateY(-20px);
                }
            }
        `;
        document.head.appendChild(style);