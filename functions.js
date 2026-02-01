// Upload functionality
        const uploadArea = document.getElementById('uploadArea');
        const fileInput = document.getElementById('fileInput');
        const photoGrid = document.getElementById('photoGrid');

        uploadArea.addEventListener('click', () => {
            fileInput.click();
        });

        // Drag and drop
        uploadArea.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadArea.classList.add('dragover');
        });

        uploadArea.addEventListener('dragleave', () => {
            uploadArea.classList.remove('dragover');
        });

        uploadArea.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadArea.classList.remove('dragover');
            const files = e.dataTransfer.files;
            handleFiles(files);
        });

        fileInput.addEventListener('change', (e) => {
            const files = e.target.files;
            handleFiles(files);
        });

        function handleFiles(files) {
            Array.from(files).forEach((file, index) => {
                if (file.type.startsWith('image/')) {
                    const reader = new FileReader();
                    
                    reader.onload = (e) => {
                        addPhotoToGrid(e.target.result, file.name);
                    };
                    
                    reader.readAsDataURL(file);
                }
            });
        }

        function addPhotoToGrid(imageSrc, fileName) {
            const photoCard = document.createElement('div');
            photoCard.className = 'photo-card';
            photoCard.style.animation = 'fadeInUp 0.8s ease-out';
            
            photoCard.innerHTML = `
                <div class="photo-wrapper">
                    <img src="${imageSrc}" alt="${fileName}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; object-fit: cover;">
                </div>
                <div class="photo-caption">
                    <h3>Our Memory</h3>
                    <p>A precious moment captured</p>
                </div>
            `;
            
            photoGrid.appendChild(photoCard);
            photoCard.addEventListener('click', () => {
                openModal(imageSrc);
            });
        }

        // Modal functionality
        const modal = document.getElementById('imageModal');
        const modalImage = document.getElementById('modalImage');
        const closeModal = document.getElementById('closeModal');

        function openModal(imageSrc) {
            modalImage.src = imageSrc;
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        closeModal.addEventListener('click', () => {
            modal.classList.remove('active');
            document.body.style.overflow = 'auto';
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = 'auto';
            }
        });

        // Add click events to placeholder cards
        document.querySelectorAll('.photo-card').forEach(card => {
            card.addEventListener('click', () => {
                const placeholder = card.querySelector('.photo-placeholder');
                if (placeholder) {
                    const caption = card.querySelector('h3').textContent;
                    alert(`This is a placeholder for "${caption}". Upload your own photos to replace these!`);
                }
            });
        });

        // Sparkle effect on upload
        uploadArea.addEventListener('click', function(e) {
            createSparkles(e.clientX, e.clientY);
        });

        function createSparkles(x, y) {
            const sparkleCount = 8;
            const colors = ['#D4526E', '#B83B5E', '#D4AF37', '#F9E0E4'];
            
            for (let i = 0; i < sparkleCount; i++) {
                const sparkle = document.createElement('div');
                sparkle.innerHTML = '✨';
                sparkle.style.position = 'fixed';
                sparkle.style.left = x + 'px';
                sparkle.style.top = y + 'px';
                sparkle.style.color = colors[Math.floor(Math.random() * colors.length)];
                sparkle.style.pointerEvents = 'none';
                sparkle.style.fontSize = '20px';
                sparkle.style.zIndex = '9999';
                
                const angle = (Math.PI * 2 * i) / sparkleCount;
                const distance = 50;
                
                sparkle.style.animation = 'sparkleOut 1s ease-out forwards';
                sparkle.style.setProperty('--angle', angle + 'rad');
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }
        }

        // Add sparkle animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes sparkleOut {
                from {
                    opacity: 1;
                    transform: translate(0, 0) scale(0);
                }
                to {
                    opacity: 0;
                    transform: translate(calc(cos(var(--angle, 0)) * 50px), calc(sin(var(--angle, 0)) * 50px)) scale(1);
                }
            }
        `;
        document.head.appendChild(style);