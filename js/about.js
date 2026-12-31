document.addEventListener('DOMContentLoaded', () => {
    const items = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    items.forEach((item) => observer.observe(item));
});

function openPrivacyModal() {
    const modal = document.getElementById('privacyModal');
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closePrivacyModal() {
    const modal = document.getElementById('privacyModal');
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

function openTermsModal() {
    const modal = document.getElementById('termsModal');
    if (!modal) return;
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeTermsModal() {
    const modal = document.getElementById('termsModal');
    if (!modal) return;
    modal.style.display = 'none';
    document.body.style.overflow = '';
}

window.addEventListener('click', (event) => {
    if (event.target === document.getElementById('privacyModal')) closePrivacyModal();
    if (event.target === document.getElementById('termsModal')) closeTermsModal();
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        closePrivacyModal();
        closeTermsModal();
    }
});
