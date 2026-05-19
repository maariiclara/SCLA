// Menu Mobile
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuBtn = document.querySelector('.mobile-menu');
    const nav = document.querySelector('.nav');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            nav.style.display = nav.style.display === 'block' ? 'none' : 'block';
        });
    }
    
    // Contadores animados
    const counters = document.querySelectorAll('.counter');
    const speed = 200;
    
    function animateCounters() {
        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const increment = target / speed;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(animateCounters, 1);
            } else {
                counter.innerText = target;
            }
        });
    }
    
    // Verifica se a seção de stats está visível na tela
    function checkScroll() {
        const statsSection = document.querySelector('.stats');
        if (statsSection) {
            const statsPosition = statsSection.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (statsPosition < screenPosition) {
                animateCounters();
                window.removeEventListener('scroll', checkScroll);
            }
        }
    }
    
    window.addEventListener('scroll', checkScroll);
    
    // Atualiza contador do carrinho
    updateCartCount();
    checkAuth(); // Ensure this runs on every page load
    setupAccountButton();
});

// Atualiza o contador do carrinho no header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const cartCount = document.getElementById('carrinho-contador');
    
    if (cartCount) {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

// Verifica se o usuário está logado e configura o botão de conta
function checkAuth() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const accountBtn = document.querySelectorAll('#login-btn');
    const registerBtn = document.querySelectorAll('#register-btn');
    
    // Skip account/login button management on admin page
    if (window.location.pathname.includes('admin.html')) {
        return;
    }

    accountBtn.forEach(btn => {
        if (user && btn) {
            btn.textContent = 'Minha Conta';
            btn.classList.add('btn-login');
            btn.href = user.accountType === 'admin' ? 'admin.html' : 'conta.html';
            btn.removeEventListener('click', btn.onclick); // Remove previous event listeners
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = user.accountType === 'admin' ? 'admin.html' : 'conta.html';
            });
            if (registerBtn.length > 0) {
                registerBtn.forEach(rb => rb.style.display = 'none');
            }
        } else if (btn) {
            btn.textContent = 'Login';
            btn.classList.add('btn-login');
            btn.href = 'login.html';
            btn.removeEventListener('click', btn.onclick); // Remove previous event listeners
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                window.location.href = 'login.html';
            });
            if (registerBtn.length > 0) {
                registerBtn.forEach(rb => rb.style.display = 'inline-block');
            }
        }
    });
}

function setupAccountButton() {
    const accountBtn = document.querySelectorAll('#login-btn');
    if (accountBtn) {
        accountBtn.forEach(btn => {
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                const user = JSON.parse(localStorage.getItem('currentUser'));
                if (user) {
                    window.location.href = user.accountType === 'admin' ? 'admin.html' : 'conta.html';
                } else {
                    window.location.href = 'login.html';
                }
            });
        });
    }
}

// Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', function(e) {
        e.preventDefault();
        localStorage.removeItem('currentUser');
        window.location.href = 'index.html';
        checkAuth(); // Revert to "Login" after logout
    });
}