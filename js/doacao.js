document.addEventListener('DOMContentLoaded', () => {
    console.log('Script principal carregado e DOM pronto.');

    const itensContainer = document.getElementById('itens-container');
    const categoriaFiltro = document.getElementById('categoria-filtro');
    const buscaInput = document.getElementById('busca');
    const aplicarFiltroBtn = document.getElementById('aplicar-filtro');
    const resetFiltroBtn = document.getElementById('reset-filtro');
    const carrinhoContador = document.getElementById('carrinho-contador');

    if (!itensContainer || !categoriaFiltro || !buscaInput || !aplicarFiltroBtn || !resetFiltroBtn || !carrinhoContador) {
        console.error('Erro: Um ou mais elementos essenciais estão ausentes.');
        return;
    }

    // Função para formatar preço (reutilizada)
    const formatPrice = (price) => {
        return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    };

    // Função para adicionar ao carrinho (reutilizada de produtos.js)
    const addToCart = (product) => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItem = cart.find(item => item.id === product.id);

        if (existingItem) {
            existingItem.quantity += product.quantity || 1;
        } else {
            cart.push({
                id: product.id,
                name: product.name,
                price: product.price || 0,
                image: product.image,
                quantity: product.quantity || 1,
                isDonation: !!product.isDonation
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCounter();

        alert(`${product.name} foi ${product.isDonation ? 'solicitado para doação' : 'adicionado ao carrinho'}!`);
    };

    // Atualiza o contador do carrinho
    const updateCartCounter = () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        carrinhoContador.textContent = totalItems;
        console.log('Contador do carrinho atualizado para:', totalItems);
    };

    const normalizeString = (str) => {
        if (!str) return '';
        return str
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/ /g, '-');
    };

    const applyFilters = () => {
        console.log('Iniciando aplicação de filtros...');
        const selectedCategoryValue = categoriaFiltro.value;
        const searchTerm = normalizeString(buscaInput.value);

        const allItemCards = itensContainer.querySelectorAll('.item-card');
        let visibleItemsCount = 0;

        allItemCards.forEach(card => {
            const cardCategory = normalizeString(card.dataset.category);
            const cardName = normalizeString(card.dataset.name);
            const cardDescription = normalizeString(card.dataset.description);

            const matchesCategory = selectedCategoryValue === 'todos' || cardCategory === selectedCategoryValue;
            const matchesSearch = !searchTerm || cardName.includes(searchTerm) || cardDescription.includes(searchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                visibleItemsCount++;
            } else {
                card.style.display = 'none';
            }
        });

        let noResultsElement = itensContainer.querySelector('.no-results');
        if (visibleItemsCount === 0) {
            if (!noResultsElement) {
                const newNoResults = document.createElement('p');
                newNoResults.classList.add('no-results');
                newNoResults.textContent = 'Nenhum material encontrado com os filtros aplicados.';
                itensContainer.appendChild(newNoResults);
                noResultsElement = newNoResults;
            }
            noResultsElement.style.display = 'block';
            console.log('Mensagem "Nenhum material encontrado" exibida.');
        } else {
            if (noResultsElement) {
                noResultsElement.style.display = 'none';
            }
        }
        console.log(`Filtros aplicados. ${visibleItemsCount} itens visíveis.`);
    };

    const populateCategoryFilter = () => {
        console.log('Populando filtro de categorias...');
        const categories = new Set();
        document.querySelectorAll('.item-card').forEach(card => {
            categories.add(card.dataset.category);
        });

        const sortedCategories = Array.from(categories).sort();
        console.log('Categorias únicas encontradas para o filtro:', sortedCategories);

        categoriaFiltro.innerHTML = '<option value="todos">Todas as Categorias</option>';
        sortedCategories.forEach(category => {
            const option = document.createElement('option');
            option.value = normalizeString(category);
            option.textContent = category;
            categoriaFiltro.appendChild(option);
        });
        console.log(`Filtro de categorias populado com ${sortedCategories.length} categorias.`);
    };

    itensContainer.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-add-to-cart')) {
            const itemId = parseInt(e.target.dataset.id);
            console.log(`Item "${itemId}" clicado para adicionar ao carrinho (doação).`);

            const card = e.target.closest('.item-card');
            const product = {
                id: itemId,
                name: card.dataset.name,
                price: 0, // Doações têm preço 0
                image: card.dataset.image || card.querySelector('img').src,
                quantity: parseInt(card.querySelector('#modalQuantity')?.value) || 1,
                isDonation: true
            };

            addToCart(product);
            console.log(`Doação "${product.name}" solicitada.`);
        } else if (e.target.classList.contains('btn-details')) {
            const card = e.target.closest('.item-card');
            if (!card) {
                console.error('Erro: Botão Detalhes clicado, mas não encontrou .item-card.');
                return;
            }

            const product = {
                id: card.dataset.id,
                name: card.dataset.name,
                category: card.dataset.category,
                description: card.dataset.description,
                image: card.dataset.image || card.querySelector('img').src,
                model: card.dataset.model,
                condition: card.dataset.condition,
                quantityAvailable: parseInt(card.dataset.quantityAvailable)
            };

            const productModal = document.getElementById('productModal');
            const modalImage = productModal.querySelector('#modalImage');
            const modalCategory = productModal.querySelector('#modalCategory');
            const modalTitle = productModal.querySelector('#modalTitle');
            const modalDescription = productModal.querySelector('#modalDescription');
            const modalCondition = productModal.querySelector('#modalCondition');
            const modalAvailability = productModal.querySelector('#modalAvailability');
            const modalQuantityInput = productModal.querySelector('#modalQuantity');
            const addToCartModalBtn = productModal.querySelector('.btn-add-to-cart-modal');

            modalImage.src = product.image;
            modalImage.alt = product.name;
            modalCategory.textContent = product.category;
            modalTitle.textContent = product.name;
            modalDescription.textContent = product.description;
            modalCondition.textContent = product.condition;
            modalAvailability.textContent = product.quantityAvailable;
            modalQuantityInput.value = 1;
            modalQuantityInput.max = product.quantityAvailable;
            addToCartModalBtn.dataset.id = product.id;

            productModal.classList.add('active');
            console.log(`Modal aberto para o item ID: ${product.id} - ${product.name}.`);
        }
    });

    const productModal = document.getElementById('productModal');
    if (productModal) {
        const closeModalButton = productModal.querySelector('.close-modal');
        const qtyMinusButton = productModal.querySelector('.quantity-btn.qty-minus');
        const qtyPlusButton = productModal.querySelector('.quantity-btn.qty-plus');
        const modalQuantityInput = productModal.querySelector('#modalQuantity');
        const addToCartModalButton = productModal.querySelector('.btn-add-to-cart-modal');
        const modalCloseButtonDetails = productModal.querySelector('.btn-details-close');

        closeModalButton.addEventListener('click', () => {
            productModal.classList.remove('active');
            console.log('Modal fechado pelo botão "x".');
        });

        modalCloseButtonDetails.addEventListener('click', () => {
            productModal.classList.remove('active');
            console.log('Modal fechado pelo botão "Fechar".');
        });

        qtyMinusButton.addEventListener('click', () => {
            let value = parseInt(modalQuantityInput.value);
            if (value > 1) {
                modalQuantityInput.value = value - 1;
                console.log('Quantidade decrementada para:', modalQuantityInput.value);
            }
        });

        qtyPlusButton.addEventListener('click', () => {
            let value = parseInt(modalQuantityInput.value);
            const maxQuantity = parseInt(modalQuantityInput.max);
            if (value < maxQuantity) {
                modalQuantityInput.value = value + 1;
                console.log('Quantidade incrementada para:', modalQuantityInput.value);
            }
        });

        modalQuantityInput.addEventListener('input', () => {
            let value = parseInt(modalQuantityInput.value);
            const maxQuantity = parseInt(modalQuantityInput.max);
            const minQuantity = parseInt(modalQuantityInput.min) || 1;

            if (isNaN(value) || value < minQuantity) {
                modalQuantityInput.value = minQuantity;
            } else if (value > maxQuantity) {
                modalQuantityInput.value = maxQuantity;
            }
            console.log('Quantidade alterada manualmente para:', modalQuantityInput.value);
        });

        addToCartModalButton.addEventListener('click', (e) => {
            const quantityToAdd = parseInt(modalQuantityInput.value);
            if (isNaN(quantityToAdd) || quantityToAdd < 1) {
                alert('Por favor, insira uma quantidade válida (pelo menos 1).');
                return;
            }

            const itemId = parseInt(e.target.dataset.id);
            const card = document.querySelector(`.item-card[data-id="${itemId}"]`);
            const product = {
                id: itemId,
                name: card.dataset.name,
                price: 0,
                image: card.dataset.image || card.querySelector('img').src,
                quantity: quantityToAdd,
                isDonation: true
            };

            addToCart(product);
            productModal.classList.remove('active');
            console.log(`Doação "${product.name}" solicitada com quantidade ${quantityToAdd}.`);
        });

        productModal.addEventListener('click', (e) => {
            if (e.target === productModal) {
                productModal.classList.remove('active');
                console.log('Modal fechado ao clicar fora.');
            }
        });
    }

    aplicarFiltroBtn.addEventListener('click', () => {
        console.log('Botão "Aplicar Filtro" clicado.');
        applyFilters();
    });

    resetFiltroBtn.addEventListener('click', () => {
        console.log('Botão "Limpar Filtro" clicado.');
        categoriaFiltro.value = 'todos';
        buscaInput.value = '';
        applyFilters();
    });

    buscaInput.addEventListener('input', () => {
        console.log('Digitando na caixa de busca:', buscaInput.value);
        applyFilters();
    });

    categoriaFiltro.addEventListener('change', () => {
        console.log('Categoria de filtro alterada para:', categoriaFiltro.value);
        applyFilters();
    });

    const chatbotButton = document.querySelector('.chatbot-button');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    const chatbotQuestions = document.querySelectorAll('.chatbot-question');

    if (chatbotButton && chatbotWindow && chatbotClose && chatbotMessages && chatbotQuestions.length > 0) {
        chatbotButton.addEventListener('click', () => {
            chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
            console.log('Botão do chatbot clicado.');
        });

        chatbotClose.addEventListener('click', () => {
            chatbotWindow.style.display = 'none';
            console.log('Janela do chatbot fechada.');
        });

        chatbotQuestions.forEach(button => {
            button.addEventListener('click', () => {
                const questionId = button.getAttribute('data-question');
                let response = '';

                switch (questionId) {
                    case '1':
                        response = 'Para solicitar uma doação, cadastre-se no site, explore o catálogo de materiais disponíveis, adicione os itens desejados ao seu "carrinho" de doações e finalize sua solicitação. Nossa equipe entrará em contato para os próximos passos.';
                        break;
                    case '2':
                        response = 'O prazo para retirada ou entrega dos materiais doados depende da coordenação com a fábrica ou do ponto de coleta. Após a sua solicitação, entraremos em contato para informar os detalhes e agendamentos.';
                        break;
                    case '3':
                        response = 'Sim, os materiais disponíveis para doação são provenientes de sobras e excedentes de produção das fábricas parceiras. Nosso objetivo é dar um novo destino a esses recursos, promovendo a sustentabilidade na construção civil.';
                        break;
                    case '4':
                        response = 'Sim, oferecemos suporte para organizações e projetos sociais. Se você faz parte de uma instituição ou iniciativa que necessita de materiais de construção para fins sociais, entre em contato conosco para verificar a possibilidade de parcerias e doações em maior volume.';
                        break;
                    case '5':
                        response = 'Se você é uma fábrica ou empresa da construção civil e deseja doar materiais excedentes, entre em contato através da nossa seção "Contato" ou pelo e-mail [seu-email@exemplo.com]. Teremos prazer em explicar o processo e como sua doação pode fazer a diferença.';
                        break;
                    default:
                        response = 'Desculpe, não entendi sua pergunta. Tente outra opção ou entre em contato conosco diretamente!';
                }

                const userMessageDiv = document.createElement('div');
                userMessageDiv.classList.add('chatbot-message', 'user');
                userMessageDiv.textContent = button.textContent;
                chatbotMessages.appendChild(userMessageDiv);

                const botMessageDiv = document.createElement('div');
                botMessageDiv.classList.add('chatbot-message', 'bot');
                botMessageDiv.textContent = response;
                chatbotMessages.appendChild(botMessageDiv);

                chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
                console.log(`Resposta enviada para a pergunta ${questionId}: ${response}`);
            });
        });
    }

    populateCategoryFilter();
    applyFilters();
    updateCartCounter();
});