const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const sidebarCloseBtn = document.getElementById('sidebarCloseBtn');
const navLinks = document.getElementById('navLinks');

if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}

if (sidebarCloseBtn && navLinks) {
    sidebarCloseBtn.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
}

document.addEventListener('click', (e) => {
    if (
        navLinks &&
        navLinks.classList.contains('active') &&
        !navLinks.contains(e.target) &&
        mobileMenuBtn &&
        !mobileMenuBtn.contains(e.target)
    ) {
        navLinks.classList.remove('active');
    }
});

const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach((item) => {
    const question = item.querySelector('.faq-question');
    const icon = item.querySelector('.faq-question i');

    if (question) {
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            faqItems.forEach((other) => {
                other.classList.remove('active');
                const otherIcon = other.querySelector('.faq-question i');
                if (otherIcon) {
                    otherIcon.classList.remove('fa-minus');
                    otherIcon.classList.add('fa-plus');
                }
            });

            if (!isActive) {
                item.classList.add('active');
                if (icon) {
                    icon.classList.remove('fa-plus');
                    icon.classList.add('fa-minus');
                }
            }
        });
    }
});
