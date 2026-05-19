// Função para formatar preço
const formatPrice = (price) => {
    return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
};

// Adiciona produto ao carrinho
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += product.quantity || 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price || 0, // Preço 0 para doações
            image: product.image,
            quantity: product.quantity || 1,
            isDonation: !!product.isDonation // Indica se é doação
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCounter();

    alert(`${product.name} foi ${product.isDonation ? 'solicitado para doação' : 'adicionado ao carrinho'}!`);
}

// Atualiza o contador do carrinho
function updateCartCounter() {
    const carrinhoContador = document.getElementById('carrinho-contador');
    if (carrinhoContador) {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        carrinhoContador.textContent = totalItems;
        console.log('Contador do carrinho atualizado para:', totalItems);
    }
}

// Dados iniciais de produtos
const initialProducts = [
    {
        id: 1,
        name: "Caminhão SCLA 2000",
        price: 250000,
        stock: 15,
        description: "Caminhão de carga pesada com tecnologia avançada e baixo consumo de combustível.",
        image: "https://via.placeholder.com/300x200?text=Caminhão+SCLA+2000",
        category: "caminhao"
    },
    {
        id: 2,
        name: "Ferramenta Multiuso Pro",
        price: 1200,
        stock: 42,
        description: "Ferramenta profissional para manutenção de caminhões e equipamentos pesados.",
        image: "https://via.placeholder.com/300x200?text=Ferramenta+Multiuso+Pro",
        category: "ferramenta"
    },
    {
        id: 3,
        name: "Kit Pneus Resistente",
        price: 8500,
        stock: 28,
        description: "Jogo de 4 pneus especiais para carga pesada e longa duração.",
        image: "https://via.placeholder.com/300x200?text=Kit+Pneus+Resistente",
        category: "peca"
    }
];

// Carrega produtos no localStorage se não existirem
if (!localStorage.getItem('products')) {
    localStorage.setItem('products', JSON.stringify(initialProducts));
}

// Carrega produtos na página inicial
function loadFeaturedProducts() {
    const productsGrid = document.getElementById('featured-products');
    
    if (productsGrid) {
        const products = JSON.parse(localStorage.getItem('products'));
        const featuredProducts = products.slice(0, 3);
        
        if (featuredProducts.length === 0) {
            productsGrid.innerHTML = '<p class="empty-products">Nenhum produto disponível no momento.</p>';
            return;
        }
        
        productsGrid.innerHTML = featuredProducts.map(product => `
            <div class="product-card">
                <div class="product-image" style="background-image: url('${product.image}')"></div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-price">${formatPrice(product.price)}</p>
                    <button class="btn add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const product = initialProducts.find(p => p.id === productId);
                if (product) {
                    addToCart(product);
                }
            });
        });
    }
}

// Carrega produtos na página de produtos
function loadAllProducts() {
    const productsGrid = document.getElementById('all-products');
    
    if (productsGrid) {
        const products = JSON.parse(localStorage.getItem('products'));
        
        if (products.length === 0) {
            productsGrid.innerHTML = '<p class="empty-products">Nenhum produto disponível no momento.</p>';
            return;
        }
        
        productsGrid.innerHTML = products.map(product => `
            <div class="product-card">
                <div class="product-image" style="background-image: url('${product.image}')"></div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p class="product-price">${formatPrice(product.price)}</p>
                    <p class="product-stock">Estoque: ${product.stock}</p>
                    <button class="btn add-to-cart" data-id="${product.id}">Adicionar ao Carrinho</button>
                </div>
            </div>
        `).join('');
        
        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                const product = initialProducts.find(p => p.id === productId);
                if (product) {
                    addToCart(product);
                }
            });
        });
    }
}

// PARTE LORENA
document.addEventListener('DOMContentLoaded', () => {
    console.log('Script carregado.');

    const itensContainer = document.getElementById('itens-container');
    const categoriaFiltro = document.getElementById('categoria-filtro');
    const buscaInput = document.getElementById('busca');
    const aplicarFiltroBtn = document.getElementById('aplicar-filtro');
    const resetFiltroBtn = document.getElementById('reset-filtro');

    if (!itensContainer || !categoriaFiltro || !buscaInput || !aplicarFiltroBtn || !resetFiltroBtn) {
        console.error('Um ou mais elementos essenciais estão ausentes. O script não continuará.');
        return;
    }

    const normalizeString = (str) => {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ /g, '-');
    };

    const applyFilters = () => {
        console.log('Aplicando filtros...');
        const selectedCategoryValue = categoriaFiltro.value;
        const searchTerm = normalizeString(buscaInput.value);

        const itemCards = document.querySelectorAll('.item-card');
        console.log('Número de cartões encontrados:', itemCards.length);

        if (itemCards.length === 0) {
            console.warn('Nenhum elemento .item-card encontrado no DOM.');
        }

        let hasVisibleItems = false;

        itemCards.forEach(card => {
            const categoryText = card.getAttribute('data-category') || '';
            const normalizedCategory = normalizeString(categoryText);
            const name = normalizeString(card.getAttribute('data-name') || '');
            const descriptionElement = card.querySelector('.item-description');
            const description = descriptionElement ? normalizeString(descriptionElement.textContent) : '';

            const matchesCategory = selectedCategoryValue === 'todos' || normalizedCategory === selectedCategoryValue;
            const matchesSearch = !searchTerm || name.includes(searchTerm) || description.includes(searchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                hasVisibleItems = true;
            } else {
                card.style.display = 'none';
            }
        });

        let noResults = itensContainer.querySelector('.no-results');
        if (!hasVisibleItems) {
            if (!noResults) {
                noResults = document.createElement('p');
                noResults.classList.add('no-results');
                noResults.textContent = 'Nenhum material encontrado com os filtros aplicados.';
                itensContainer.appendChild(noResults);
                console.log('Mensagem de "Nenhum resultado" adicionada.');
            }
            noResults.style.display = 'block';
        } else {
            if (noResults) {
                noResults.style.display = 'none';
            }
            console.log('Mensagem de "Nenhum resultado" escondida.');
        }
    };

    const populateCategoryFilter = () => {
        console.log('Populando filtro de categorias...');
        const itemCards = document.querySelectorAll('.item-card');

        if (itemCards.length === 0) {
            console.error('Nenhum cartão de produto encontrado para popular categorias.');
            return;
        }

        const categories = Array.from(itemCards)
            .map(card => card.getAttribute('data-category') || '')
            .filter((category, index, self) => category && self.indexOf(category) === index)
            .sort();

        console.log('Categorias encontradas para dropdown:', categories);

        if (categories.length === 0) {
            console.warn('Nenhuma categoria válida encontrada nos cartões para o dropdown.');
        }

        categoriaFiltro.innerHTML = '<option value="todos">Todas as Categorias</option>';
        categories.forEach(category => {
            const option = document.createElement('option');
            option.value = normalizeString(category);
            option.textContent = category;
            categoriaFiltro.appendChild(option);
        });
        console.log('Filtro de categorias populado com', categories.length, 'categorias.');
    };

    itensContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add-to-cart')) {
            const itemId = parseInt(e.target.dataset.id);
            console.log(`Item "${itemId}" clicado para adicionar ao carrinho.`);

            const itemCard = e.target.closest('.item-card');
            const itemName = itemCard.querySelector('h3').textContent;
            const itemImage = itemCard.querySelector('img').src;
            const itemCategory = itemCard.querySelector('.item-category').textContent;
            const itemDescription = itemCard.querySelector('.item-description').textContent;
            const itemPrice = parseFloat(itemCard.dataset.price) || 100; // Preço padrão para produtos

            addToCart({
                id: itemId,
                name: itemName,
                price: itemPrice,
                image: itemImage,
                quantity: 1,
                isDonation: false
            });

            console.log(`Item "${itemName}" adicionado ao carrinho.`);
        }
        else if (e.target.classList.contains('btn-details')) {
            const itemId = e.target.dataset.id;
            console.log('Botão Detalhes clicado, ID:', itemId);
            alert(`Detalhes do item: ${itemId}`);
        }
    });

    aplicarFiltroBtn.addEventListener('click', () => {
        console.log('Botão Filtrar clicado.');
        applyFilters();
    });

    resetFiltroBtn.addEventListener('click', () => {
        console.log('Botão Limpar clicado.');
        categoriaFiltro.value = 'todos';
        buscaInput.value = '';
        applyFilters();
    });

    buscaInput.addEventListener('input', () => {
        console.log('Busca alterada:', buscaInput.value);
        applyFilters();
    });

    categoriaFiltro.addEventListener('change', () => {
        console.log('Categoria alterada:', categoriaFiltro.value);
        applyFilters();
    });

    populateCategoryFilter();
    applyFilters();
    updateCartCounter();
});

// Chatbot
document.addEventListener('DOMContentLoaded', () => {
    const chatbotButton = document.querySelector('.chatbot-button');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    const chatbotQuestions = document.querySelectorAll('.chatbot-question');

    const responses = {
        '1': 'Navegue até a seção de Produtos, selecione o item desejado e clique em "Adicionar ao Carrinho". Siga as instruções para finalizar a compra.',
        '2': 'O prazo de entrega varia conforme a região, geralmente entre 7 e 15 dias úteis.',
        '3': 'No leilão "Compre 1, Leve 2", ao vencer um lance, você leva o item principal e outro de mesmo valor grátis. Acesse a seção de Leilão para participar!',
        '4': 'Visite a seção de doação no site e clique em "Quero esse item". Siga as instruções para adquirir o produto.',
        '5': 'Consulte a seção de Produtos para detalhes sobre as peças. Para mais informações, entre em contato pelo e-mail contato@scla.com.br.'
    };

    if (chatbotButton && chatbotWindow && chatbotClose && chatbotMessages && chatbotQuestions.length > 0) {
        chatbotButton.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
        });

        chatbotClose.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
        });

        chatbotQuestions.forEach(button => {
            button.addEventListener('click', () => {
                const questionId = button.getAttribute('data-question');
                const questionText = button.textContent;
                const responseText = responses[questionId];

                const userMessage = document.createElement('div');
                userMessage.classList.add('chatbot-message', 'user');
                userMessage.textContent = questionText;
                chatbotMessages.appendChild(userMessage);

                const botMessage = document.createElement('div');
                botMessage.classList.add('chatbot-message', 'bot');
                botMessage.textContent = responseText;
                chatbotMessages.appendChild(botMessage);

                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
            });
        });
    }
});