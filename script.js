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

            if (entry.target.classList.contains('about')) {
                animateCounters();
            }
        }
    });
}, observerOptions);

document.querySelectorAll('.project-card, .cert-card, .contact-card, .about, .skills-grid').forEach(el => {
    el.classList.add('fade-in');
    observer.observe(el);
});

// === PROJECT FILTER ===
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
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

document.getElementById('certModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) {
        closeModal();
    }
});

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
    const cvStyle = `
        #cv-root { font-family: 'Segoe UI', Arial, sans-serif; color: #333; line-height: 1.4; background: #fff; width: 752px; font-size: 13px; }
        #cv-root * { margin: 0; padding: 0; box-sizing: border-box; }
        #cv-root .header { display: flex; align-items: center; gap: 1.4em; border-bottom: 3px solid #7c3aed; padding-bottom: 0.8em; margin-bottom: 1em; }
        #cv-root .header img { width: 6em; height: 8em; object-fit: cover; border: 1px solid #ddd; }
        #cv-root .header h1 { font-size: 1.9em; color: #1a1a2e; margin-bottom: 0.1em; }
        #cv-root .header h2 { font-size: 1.1em; color: #7c3aed; font-weight: 500; margin-bottom: 0.3em; }
        #cv-root .header p { font-size: 0.85em; color: #666; }
        #cv-root .section { margin-bottom: 0.9em; }
        #cv-root .section h3 { font-size: 1.15em; color: #1a1a2e; border-left: 4px solid #7c3aed; padding-left: 0.6em; margin-bottom: 0.4em; }
        #cv-root .section p, #cv-root .section li { font-size: 0.95em; color: #555; }
        #cv-root .section ul { padding-left: 1.3em; }
        #cv-root .section li { margin-bottom: 0.15em; }
        #cv-root .skills-list { display: flex; flex-wrap: wrap; gap: 0.4em; }
        #cv-root .skill-tag { background: #f3ebff; color: #7c3aed; padding: 0.2em 0.8em; border-radius: 20px; font-size: 0.85em; font-weight: 500; }
        #cv-root .project-item { background: #f9f9f9; padding: 0.5em 0.8em; border-radius: 8px; border-left: 3px solid #c084fc; }
        #cv-root .project-item h4 { font-size: 0.95em; color: #1a1a2e; }
        #cv-root .project-item p { font-size: 0.85em; color: #666; }
        #cv-root .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 0.6em; }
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
                <div><p><strong>SMK Krian 1 Sidoarjo</strong></p><p>Rekayasa Perangkat Lunak (RPL)</p></div>
                <div style="text-align: right;"><p>2023 - Sekarang</p><p>Sidoarjo, Jawa Timur</p></div>
            </div>
        </div>

        <div class="section">
            <h3>Keahlian</h3>
            <div class="skills-list">
                <span class="skill-tag">HTML/CSS</span><span class="skill-tag">JavaScript</span>
                <span class="skill-tag">PHP</span><span class="skill-tag">Python</span>
                <span class="skill-tag">Java</span><span class="skill-tag">MySQL</span>
                <span class="skill-tag">React</span><span class="skill-tag">Laravel</span>
                <span class="skill-tag">Git</span><span class="skill-tag">Figma</span>
                <span class="skill-tag">Bootstrap</span><span class="skill-tag">Android Studio</span>
            </div>
        </div>

        <div class="section">
            <h3>Proyek</h3>
            <div class="grid-2">
                <div class="project-item"><h4>Sistem Informasi Sekolah</h4><p>Aplikasi web untuk mengelola data siswa, guru, dan nilai menggunakan PHP & MySQL.</p></div>
                <div class="project-item"><h4>E-Commerce Landing Page</h4><p>Landing page modern untuk toko online dengan desain responsif dan animasi smooth.</p></div>
                <div class="project-item"><h4>Aplikasi Kasir (POS)</h4><p>Aplikasi point of sale untuk UMKM dengan fitur laporan penjualan dan stok barang.</p></div>
                <div class="project-item"><h4>Aplikasi Perpustakaan</h4><p>Sistem manajemen perpustakaan dengan fitur peminjaman, pengembalian, dan denda otomatis.</p></div>
                <div class="project-item"><h4>Blog Pribadi</h4><p>Website blog personal dengan fitur CRUD artikel, komentar, dan kategori postingan.</p></div>
                <div class="project-item"><h4>Aplikasi To-Do List</h4><p>Aplikasi pencatat tugas harian dengan notifikasi pengingat dan kategori prioritas.</p></div>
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
            <div class="grid-2">
                <ul style="list-style:none; padding:0;">
                    <li>📧 firstlyoeilenrizqulloh@gmail.com</li>
                    <li>📱 +62-813-3056-900</li>
                    <li>📷 @firstlyoooooo</li>
                </ul>
                <ul style="list-style:none; padding:0;">
                    <li>💼 linkedin.com/in/firstlyo-eilen-rizqulloh-2b9b0a451</li>
                    <li>💻 github.com/elenwowgaming56</li>
                </ul>
            </div>
        </div>
    `;

    if (!document.getElementById('cv-style')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'cv-style';
        styleEl.textContent = cvStyle;
        document.head.appendChild(styleEl);
    }

    const cvRoot = document.createElement('div');
    cvRoot.id = 'cv-root';
    cvRoot.innerHTML = cvBody;

    // Auto-fit: kecilkan font sampai muat 1 halaman F4
    const MAX_H = 1170;
    const holder = document.createElement('div');
    holder.style.cssText = 'position:fixed; left:-9999px; top:0;';
    holder.appendChild(cvRoot);
    document.body.appendChild(holder);

    let size = 13;
    cvRoot.style.fontSize = size + 'px';
    while (cvRoot.scrollHeight > MAX_H && size > 7) {
        size -= 0.25;
        cvRoot.style.fontSize = size + 'px';
    }
    document.body.removeChild(holder);

    const options = {
        margin: [8, 8, 8, 8],
        filename: 'CV_Firstlyo_Eilen_Rizqulloh.pdf',
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: 'mm', format: [215, 330], orientation: 'portrait' },
        pagebreak: { mode: ['avoid-all'] }
    };

    loadHtml2Pdf()
        .then(() => window.html2pdf().set(options).from(cvRoot).toPdf().get('pdf').then((pdf) => {
            while (pdf.internal.getNumberOfPages() > 1) {
                pdf.deletePage(pdf.internal.getNumberOfPages());
            }
        }).save())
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
