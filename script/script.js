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

// Quote Modal
const quoteModal = document.getElementById('quoteModal');
const quoteModalClose = document.getElementById('quoteModalClose');
const quoteTriggers = document.querySelectorAll('.open-quote-modal, #openQuoteModal');

if (quoteModal) {
    quoteTriggers.forEach((trigger) => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            quoteModal.classList.add('active');
        });
    });

    if (quoteModalClose) {
        quoteModalClose.addEventListener('click', () => {
            quoteModal.classList.remove('active');
        });
    }

    quoteModal.addEventListener('click', (e) => {
        if (e.target === quoteModal) {
            quoteModal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && quoteModal.classList.contains('active')) {
            quoteModal.classList.remove('active');
        }
    });
}

// Search Modal
const searchModal = document.getElementById('searchModal');
const searchTrigger = document.querySelector('button[aria-label="Search"]');
const searchInput = document.getElementById('searchModalInput');

if (searchModal && searchTrigger) {
    searchTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        searchModal.classList.add('active');
        if (searchInput) {
            setTimeout(() => searchInput.focus(), 100);
        }
    });

    searchModal.addEventListener('click', (e) => {
        if (e.target === searchModal) {
            searchModal.classList.remove('active');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchModal.classList.contains('active')) {
            searchModal.classList.remove('active');
        }
    });
}
