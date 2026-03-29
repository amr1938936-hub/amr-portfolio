// أنيميشن الظهور عند التمرير
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// معالجة إرسال الفورم بدون ريفريش
const contactForm = document.getElementById('contact-form');
if(contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        const data = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
            method: 'POST',
            body: data,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            alert('تم استلام رسالتك بنجاح يا فنان! سأرد عليك في أقرب وقت.');
            contactForm.reset();
        } else {
            alert('عذراً، هناك مشكلة في الإرسال حالياً.');
        }
    });
}