// Inicializar Ícones Lucide
lucide.createIcons();

// Função para revelar elementos ao rolar a página
const observerOptions = { threshold: 0.15 };

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Efeito Parallax nos brilhos de fundo baseado no mouse
document.addEventListener('mousemove', (e) => {
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;
    
    const glow1 = document.querySelector('.glow-1');
    const glow2 = document.querySelector('.glow-2');
    
    if(glow1) glow1.style.transform = `translate(${x * 60}px, ${y * 60}px)`;
    if(glow2) glow2.style.transform = `translate(${-x * 40}px, ${-y * 40}px)`;
});

// Scroll suave para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});
