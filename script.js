/* ============================================
   PORTFOLIO SCRIPT
   Firstlyo Eilen Rizqulloh
   ============================================ */

// === NAVBAR SCROLL EFFECT ===
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// === MOBILE NAV TOGGLE ===
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    navToggle.classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// === ACTIVE NAV LINK ON SCROLL ===
const sections = document.querySelectorAll('section');
const navLinkItems = document.querySelectorAll('.nav-link:not(.btn-download-cv)');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinkItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// === TYPING EFFECT ===
const typingTexts = [
    'Software Developer',
    'Web Developer',
    'UI/UX Enthusiast',
    'RPL Student',
    'Problem Solver'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingElement = document.getElementById('typingText');

function typeEffect() {
    const currentText = typingTexts[textIndex];
    
    if (isDeleting) {
        typingElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typingTexts.length;
        typeSpeed = 500;
    }

    setTimeout(typeEffect, typeSpeed);
}

typeEffect();

// === COUNTER ANIMATION ===
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };

        updateCounter();
    });
}

// === SCROLL ANIMATIONS (Intersection Observer) ===
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Trigger counter animation when about section is visible
            if (entry.target.classList.contains('about')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

// Observe elements
document.querySelectorAll('.project-card, .cert-card, .contact-card, .about, .skills-grid').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// === PROJECT FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            if (filter === 'all' || card.getAttribute('data-category') === filter) {
                card.classList.remove('hidden');
                card.style.animation = 'fadeInUp 0.6s ease forwards';
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

// === CERTIFICATE MODAL ===
function viewCertificate(imgSrc) {
    const modal = document.getElementById('certModal');
    const modalImg = document.getElementById('modalImg');
    modalImg.src = imgSrc;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('certModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
document.getElementById('certModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});

// === SCROLL TO TOP ===
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('visible');
    } else {
        scrollTopBtn.classList.remove('visible');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// === DOWNLOAD CV ===
document.getElementById('downloadCV').addEventListener('click', (e) => {
    e.preventDefault();
    downloadCV();
});

function downloadCV() {
    // === GENERATE CV ===
    // Membuat CV dalam format HTML yang bisa didownload
    const cvContent = `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
        <title>CV - Firstlyo Eilen Rizqulloh</title>
        <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body { font-family: 'Segoe UI', Arial, sans-serif; color: #333; line-height: 1.6; padding: 40px; max-width: 800px; margin: 0 auto; }
            .header { text-align: center; border-bottom: 3px solid #7c3aed; padding-bottom: 20px; margin-bottom: 30px; }
            .header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 5px; }
            .header h2 { font-size: 16px; color: #7c3aed; font-weight: 500; margin-bottom: 10px; }
            .header p { font-size: 13px; color: #666; }
            .section { margin-bottom: 25px; }
            .section h3 { font-size: 18px; color: #1a1a2e; border-left: 4px solid #7c3aed; padding-left: 12px; margin-bottom: 12px; }
            .section p, .section li { font-size: 14px; color: #555; }
            .section ul { padding-left: 20px; }
            .section li { margin-bottom: 6px; }
            .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
            .skill-tag { background: #f3ebff; color: #7c3aed; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
            .project-item { background: #f9f9f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 10px; border-left: 3px solid #c084fc; }
            .project-item h4 { font-size: 14px; color: #1a1a2e; }
            .project-item p { font-size: 13px; color: #666; }
            .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
            @media print { body { padding: 20px; } }
        </style>
    </head>
    <body>
        <div class="header">
            <h1>FIRSTLYO EILEN RIZQULLOH</h1>
            <h2>Software Developer | Rekayasa Perangkat Lunak</h2>
            <p>📍 Krian, Sidoarjo, Jawa Timur | ✉️ firstlyoeilenrizqulloh@gmail.com | 📱 +62-813-3056-900</p>
        </div>

        <div class="section">
            <h3>Tentang Saya</h3>
            <p>Siswa jurusan Rekayasa Perangkat Lunak di SMK Krian 1 Sidoarjo yang memiliki passion dalam pengembangan software dan teknologi. Berpengalaman dalam pengembangan web, mobile, dan desktop application. Selalu bersemangat untuk belajar teknologi baru dan menciptakan solusi digital yang inovatif.</p>
        </div>

        <div class="section">
            <h3>Pendidikan</h3>
            <div class="grid-2">
                <div>
                    <p><strong>SMK Krian 1 Sidoarjo</strong></p>
                    <p>Rekayasa Perangkat Lunak (RPL)</p>
                </div>
                <div style="text-align: right;">
                    <p>2023 - Sekarang</p>
                    <p>Sidoarjo, Jawa Timur</p>
                </div>
            </div>
        </div>

        <div class="section">
            <h3>Keahlian</h3>
            <div class="skills-list">
                <span class="skill-tag">HTML/CSS</span>
                <span class="skill-tag">JavaScript</span>
                <span class="skill-tag">PHP</span>
                <span class="skill-tag">Python</span>
                <span class="skill-tag">Java</span>
                <span class="skill-tag">MySQL</span>
                <span class="skill-tag">React</span>
                <span class="skill-tag">Laravel</span>
                <span class="skill-tag">Git</span>
                <span class="skill-tag">Figma</span>
                <span class="skill-tag">Bootstrap</span>
                <span class="skill-tag">Android Studio</span>
            </div>
        </div>

        <div class="section">
            <h3>Proyek</h3>
            <div class="project-item">
                <h4>Sistem Informasi Sekolah</h4>
                <p>Aplikasi web untuk mengelola data siswa, guru, dan nilai menggunakan PHP & MySQL.</p>
            </div>
            <div class="project-item">
                <h4>E-Commerce Landing Page</h4>
                <p>Landing page modern untuk toko online dengan desain responsif dan animasi smooth.</p>
            </div>
            <div class="project-item">
                <h4>Aplikasi Kasir (POS)</h4>
                <p>Aplikasi point of sale untuk UMKM dengan fitur laporan penjualan dan stok barang.</p>
            </div>
            <div class="project-item">
                <h4>Aplikasi Perpustakaan</h4>
                <p>Sistem manajemen perpustakaan dengan fitur peminjaman, pengembalian, dan denda otomatis.</p>
            </div>
            <div class="project-item">
                <h4>Blog Pribadi</h4>
                <p>Website blog personal dengan fitur CRUD artikel, komentar, dan kategori postingan.</p>
            </div>
            <div class="project-item">
                <h4>Aplikasi To-Do List</h4>
                <p>Aplikasi pencatat tugas harian dengan notifikasi pengingat dan kategori prioritas.</p>
            </div>
        </div>

        <div class="section">
            <h3>Sertifikat</h3>
            <ul>
                <li>Sertifikat Introduction to HTML (2025)</li>
                <li>Sertifikat Introduction to CSS (2025)</li>
                <li>Sertifikat Introduction to Python (2024)</li>
                <li>Sertifikat Lomba LKS - SMK Krian 1 Sidoarjo (2025)</li>
            </ul>
        </div>

        <div class="section">
            <h3>Alasan Memilih Jurusan RPL</h3>
            <p>Saya memilih jurusan Rekayasa Perangkat Lunak karena memiliki ketertarikan yang besar terhadap dunia teknologi dan pemrograman. Saya percaya bahwa software memiliki kekuatan untuk mengubah dunia — dari aplikasi sederhana hingga sistem kompleks yang membantu banyak orang. Di jurusan ini, saya dapat mengembangkan kemampuan teknis dan kreativitas untuk menciptakan solusi digital yang berdampak.</p>
        </div>

        <div class="section">
            <h3>Kontak</h3>
            <ul>
                <li>📧 Email: firstlyoeilenrizqulloh@gmail.com</li>
                <li>📱 Telepon: +62-813-3056-900</li>
                <li>💼 LinkedIn: linkedin.com/in/firstlyo-eilen-rizqulloh-2b9b0a451</li>
                <li>💻 GitHub: github.com/elenwowgaming56</li>
                <li>📷 Instagram: @firstlyoooooo</li>
            </ul>
        </div>
    </body>
    </html>
    `;

    // Buat blob dan download
    const blob = new Blob([cvContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'CV_Firstlyo_Eilen_Rizqulloh.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);

    // Notifikasi
    showNotification('CV berhasil didownload! 📄');
}

// === NOTIFICATION ===
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #7c3aed, #c084fc);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-size: 0.9rem;
        font-weight: 600;
        z-index: 3000;
        box-shadow: 0 8px 30px rgba(139, 92, 246, 0.4);
        animation: slideIn 0.3s ease;
        font-family: 'Inter', sans-serif;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
    @keyframes slideOut { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }
`;
document.head.appendChild(style);

// === CONTACT FORM ===
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    showNotification('Pesan berhasil dikirim! Terima kasih 🎉');
    e.target.reset();
});

// === SMOOTH REVEAL ON LOAD ===
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// === PARALLAX EFFECT ON HERO SHAPES ===
window.addEventListener('mousemove', (e) => {
    const shapes = document.querySelectorAll('.shape');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {
        const speed = (index + 1) * 20;
        shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
    });
});

console.log('%c🚀 Portfolio Firstlyo Eilen Rizqulloh', 'color: #8b5cf6; font-size: 20px; font-weight: bold;');
console.log('%cSMK Krian 1 Sidoarjo - Rekayasa Perangkat Lunak', 'color: #c084fc; font-size: 14px;');
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        if (navbar) navbar.classList.toggle('scrolled', window.scrollY > 50);
        if (scrollTop) scrollTop.classList.toggle('visible', window.scrollY > 300);
    });

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => navLinks.classList.remove('active'));
        });
    }

    const sections = document.querySelectorAll('section[id]');
    const links = document.querySelectorAll('.nav-link[href^="#"]');
    if ('IntersectionObserver' in window) {
        const sectionObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((link) => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
                });
            });
        }, { rootMargin: '-40% 0px -55%', threshold: 0 });

        sections.forEach((section) => sectionObserver.observe(section));
    }

    if (scrollTop) {
        scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    const typingElement = document.getElementById('typingText');
    if (typingElement) {
        const roles = ['Web Developer', 'Software Developer', 'RPL Student'];
        let roleIndex = 0;
        let characterIndex = 0;
        let deleting = false;

        const typeRole = () => {
            const role = roles[roleIndex];
            typingElement.textContent = role.substring(0, characterIndex);

            if (!deleting && characterIndex < role.length) {
                characterIndex++;
            } else if (!deleting) {
                deleting = true;
                window.setTimeout(typeRole, 1400);
                return;
            } else if (characterIndex > 0) {
                characterIndex--;
            } else {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
            }

            window.setTimeout(typeRole, deleting ? 45 : 90);
        };

        typeRole();
    }

    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');
    filterButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterButtons.forEach((item) => item.classList.remove('active'));
            button.classList.add('active');
            const filter = button.dataset.filter;

            projectCards.forEach((card) => {
                card.classList.toggle('hidden', filter !== 'all' && card.dataset.category !== filter);
            });
        });
    });

    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length && 'IntersectionObserver' in window) {
        const statObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const element = entry.target;
                const target = Number(element.dataset.target || 0);
                const duration = 1200;
                const start = performance.now();

                const update = (now) => {
                    const progress = Math.min((now - start) / duration, 1);
                    element.textContent = Math.floor(target * progress);
                    if (progress < 1) requestAnimationFrame(update);
                };

                requestAnimationFrame(update);
                observer.unobserve(element);
            });
        }, { threshold: 0.5 });

        statNumbers.forEach((element) => statObserver.observe(element));
    }

    const modal = document.getElementById('certModal');
    const modalImage = document.getElementById('modalImg');

    window.viewCertificate = (imageSource) => {
        if (!modal || !modalImage) return;
        modalImage.src = imageSource;
        modal.classList.add('active');
    };

    window.closeModal = () => {
        if (modal) modal.classList.remove('active');
    };

    if (modal) {
        modal.addEventListener('click', (event) => {
            if (event.target === modal) window.closeModal();
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') window.closeModal();
    });

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();
            alert('Pesan berhasil dikirim. Terima kasih!');
            contactForm.reset();
        });
    }

    const downloadCV = document.getElementById('downloadCV');
    if (downloadCV) {
        downloadCV.addEventListener('click', (event) => {
            event.preventDefault();
            alert('File CV belum ditambahkan. Silakan unggah file CV terlebih dahulu.');
        });
    }
});
