document.addEventListener('DOMContentLoaded', () => {
    
    // --- Menu Hamburguer Logic ---
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navList = document.querySelector('.nav-list');
    const navLinks = document.querySelectorAll('.nav-list a');

    function toggleMenu() {
        mobileMenuBtn.classList.toggle('is-active');
        navList.classList.toggle('active');
        document.body.style.overflow = navList.classList.contains('active') ? 'hidden' : 'initial';
    }

    mobileMenuBtn.addEventListener('click', toggleMenu);

    // Fechar o menu ao clicar em um link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navList.classList.contains('active')) {
                toggleMenu();
            }
        });
    });

    // --- Scroll Animations (Intersection Observer) ---
    // Esta técnica é melhor para performance do que usar "window.onscroll"
    
    const scrollElements = document.querySelectorAll('.scroll-element');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('show');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) { // 1.25 faz a animação começar um pouco antes de subir tudo
                displayScrollElement(el);
            }
        });
    };

    // Criando o Observer
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
            }
        });
    }, {
        threshold: 0.1 // Dispara quando 10% do elemento está visível
    });

    scrollElements.forEach((el) => observer.observe(el));

    // --- Header Background Change on Scroll ---
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.1)";
            header.style.background = "rgba(249, 247, 242, 0.98)";
        } else {
            header.style.boxShadow = "none";
            header.style.background = "rgba(249, 247, 242, 0.95)";
        }
    });
});

// Seleciona o elemento pelo ID e insere o ano atual
document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('data-target');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Calcula a altura do header se ele for fixo (opcional)
            const headerOffset = 80; 
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});