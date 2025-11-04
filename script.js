
// Function to show custom toast
function showToast(icon, title, message, duration = 3000) {
    const toast = document.getElementById('customToast');
    const overlay = document.getElementById('toastOverlay');
    const toastIcon = document.getElementById('toastIcon');
    const toastTitle = document.getElementById('toastTitle');
    const toastMessage = document.getElementById('toastMessage');

    toastIcon.textContent = icon;
    toastTitle.textContent = title;
    toastMessage.textContent = message;

    overlay.classList.add('show');
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        overlay.classList.remove('show');
    }, duration);
}

// Close toast when clicking overlay
document.getElementById('toastOverlay').addEventListener('click', function () {
    document.getElementById('customToast').classList.remove('show');
    this.classList.remove('show');
});

// Fungsi untuk menampilkan pesan selamat datang
function tampilkanPesan() {
    showToast('🎉', 'Selamat Datang!', 'Halo, Muhammad Fayiz Fachrezi! Selamat mengerjakan UTS.', 3500);
}

// Fungsi untuk mengubah warna latar belakang
function ubahWarnaLatar() {
    const gradients = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)'
    ];

    const randomGradient = gradients[Math.floor(Math.random() * gradients.length)];
    document.body.style.background = randomGradient;

    showToast('🎨', 'Warna Berubah!', 'Background berhasil diubah dengan style baru!', 2500);
}

// Fungsi untuk menampilkan sapaan
function sapaPengguna() {
    const nama = 'Muhammad Fayiz Fachrezi';
    const hours = new Date().getHours();
    let greeting = '';
    let icon = '';

    if (hours < 12) {
        greeting = 'Selamat Pagi';
        icon = '🌅';
    } else if (hours < 15) {
        greeting = 'Selamat Siang';
        icon = '☀️';
    } else if (hours < 18) {
        greeting = 'Selamat Sore';
        icon = '🌤️';
    } else {
        greeting = 'Selamat Malam';
        icon = '🌙';
    }

    showToast(icon, greeting + '!', `Halo, ${nama}! Semangat mengerjakan UTS ya! 💪`, 4000);
}

// Event Listeners
document.getElementById('btnTampilPesan').addEventListener('click', tampilkanPesan);
document.getElementById('btnUbahWarna').addEventListener('click', ubahWarnaLatar);
document.getElementById('btnSalam').addEventListener('click', sapaPengguna);

// Smooth scroll untuk navigasi
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Update active nav
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                this.classList.add('active');
            }
        }
    });
});

// Intersection Observer untuk animasi scroll
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.bio-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(card);
});