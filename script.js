// Dark Mode Toggle
const darkModeToggle = document.getElementById('darkModeToggle');
const body = document.body;
const sunIcon = '<i class="fas fa-sun"></i>';
const moonIcon = '<i class="fas fa-moon"></i>';

darkModeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        darkModeToggle.innerHTML = moonIcon;
    } else {
        darkModeToggle.innerHTML = sunIcon;
    }
});

// Card Hover Effects
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
        // Pastikan overflow kembali normal saat mouse leave
        card.style.overflow = 'hidden';
    });
});

// Social Icon Hover Effects
const socialIcons = document.querySelectorAll('.social-icon');
socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'translateY(-5px) scale(1.1)';
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'translateY(0) scale(1)';
    });
});

// CTA Button Click Effect
const ctaButton = document.querySelector('.cta-button');
ctaButton.addEventListener('click', () => {
    ctaButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        ctaButton.style.transform = 'scale(1.05)';
        setTimeout(() => {
            ctaButton.style.transform = 'scale(1)';
        }, 150);
    }, 150);
});

// Add ripple effect to cards
cards.forEach(card => {
    card.addEventListener('click', function (e) {
        // Pastikan card memiliki position relative dan overflow visible saat ripple aktif
        const originalOverflow = this.style.overflow;
        this.style.overflow = 'visible'; // Atau 'unset', tergantung kebutuhan desain
        this.style.position = 'relative'; // Tambahkan jika belum ada di CSS

        const ripple = document.createElement('div');
        // Gunakan ukuran card untuk menghitung posisi ripple secara akurat
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)'; // Bisa disesuaikan
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s linear';
        ripple.style.left = (x - 25) + 'px'; // Kurangi setengah ukuran ripple
        ripple.style.top = (y - 25) + 'px';
        ripple.style.width = '50px';
        ripple.style.height = '50px';
        ripple.style.pointerEvents = 'none'; // Agar ripple tidak mengganggu event lain

        this.appendChild(ripple);

        // Hapus ripple setelah animasi selesai
        setTimeout(() => {
            ripple.remove();
            // Kembalikan overflow ke nilai semula setelah ripple dihapus
            this.style.overflow = originalOverflow;
        }, 600);
    });
});

// Tambahkan CSS untuk ripple animation ke dalam script jika belum ada di CSS
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);