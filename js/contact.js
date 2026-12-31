document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('contactForm');
    const status = document.getElementById('formStatus');

    if (!form || !status) return;

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const values = new FormData(form);
        const name = values.get('name')?.toString().trim() || '';
        const email = values.get('email')?.toString().trim() || '';
        const phone = values.get('phone')?.toString().trim() || '';
        const subject = values.get('subject')?.toString().trim() || 'Portfolio message';
        const message = values.get('message')?.toString().trim() || '';
        const body = [
            `Name: ${name}`,
            `Email: ${email}`,
            phone ? `Phone: ${phone}` : '',
            '',
            message
        ].filter(Boolean).join('\n');

        status.textContent = "Your email app should open with this message. If it doesn't, email wabijabesa127@gmail.com.";
        window.location.href = `mailto:wabijabesa127@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
});
