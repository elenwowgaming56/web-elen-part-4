// Foto untuk CV (disematkan agar tetap muncul di file CV hasil download)
const CV_FOTO = "data:image/jpeg;base64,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";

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
    // === GENERATE CV (langsung jadi PDF F4) ===
    const cvStyle = `
        #cv-root { font-family: 'Segoe UI', Arial, sans-serif; color: #333; line-height: 1.6; background: #fff; width: 100%; }
        #cv-root * { margin: 0; padding: 0; box-sizing: border-box; }
        #cv-root .header { display: flex; align-items: center; gap: 20px; text-align: left; border-bottom: 3px solid #7c3aed; padding-bottom: 20px; margin-bottom: 30px; }
        #cv-root .header img { width: 90px; height: 120px; object-fit: cover; border: 1px solid #ddd; }
        #cv-root .header h1 { font-size: 28px; color: #1a1a2e; margin-bottom: 5px; }
        #cv-root .header h2 { font-size: 16px; color: #7c3aed; font-weight: 500; margin-bottom: 10px; }
        #cv-root .header p { font-size: 13px; color: #666; }
        #cv-root .section { margin-bottom: 25px; }
        #cv-root .section h3 { font-size: 18px; color: #1a1a2e; border-left: 4px solid #7c3aed; padding-left: 12px; margin-bottom: 12px; }
        #cv-root .section p, #cv-root .section li { font-size: 14px; color: #555; }
        #cv-root .section ul { padding-left: 20px; }
        #cv-root .section li { margin-bottom: 6px; }
        #cv-root .skills-list { display: flex; flex-wrap: wrap; gap: 8px; }
        #cv-root .skill-tag { background: #f3ebff; color: #7c3aed; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: 500; }
        #cv-root .project-item { background: #f9f9f9; padding: 12px 16px; border-radius: 8px; margin-bottom: 10px; border-left: 3px solid #c084fc; }
        #cv-root .project-item h4 { font-size: 14px; color: #1a1a2e; }
        #cv-root .project-item p { font-size: 13px; color: #666; }
        #cv-root .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
    `;

    const cvBody = `
        <div class="header">
            <img src="${CV_FOTO}" alt="Foto">
            <div>
                <h1>FIRSTLYO EILEN RIZQULLOH</h1>
                <h2>Software Developer | Rekayasa Perangkat Lunak</h2>
                <p>📍 Krian, Sidoarjo, Jawa Timur | ✉️ firstlyoeilenrizqulloh@gmail.com | 📱 +62-813-3056-900</p>
            </div>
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
    `;

    // Pasang style CV (hanya berlaku untuk #cv-root)
    if (!document.getElementById('cv-style')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'cv-style';
        styleEl.textContent = cvStyle;
        document.head.appendChild(styleEl);
    }

    const cvRoot = document.createElement('div');
    cvRoot.id = 'cv-root';
    cvRoot.innerHTML = cvBody;

    const options = {
        margin: [12, 12, 12, 12],                       // mm
        filename: 'CV_Firstlyo_Eilen_Rizqulloh.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: [215, 330], orientation: 'portrait' }, // F4
        pagebreak: { mode: ['css', 'legacy'], avoid: ['.project-item', '.section h3', '.skills-list'] }
    };

    loadHtml2Pdf()
        .then(() => window.html2pdf().set(options).from(cvRoot).save())
        .then(() => showNotification('CV berhasil didownload! 📄'))
        .catch(() => showNotification('Gagal membuat PDF. Cek koneksi internet ya.'));
}

// Memuat library html2pdf (otomatis saat tombol diklik)
function loadHtml2Pdf() {
    return new Promise((resolve, reject) => {
        if (window.html2pdf) return resolve();
        const s = document.createElement('script');
        s.src = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
        s.onload = resolve;
        s.onerror = reject;
        document.head.appendChild(s);
    });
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
});
