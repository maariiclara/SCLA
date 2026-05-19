document.addEventListener('DOMContentLoaded', () => {
    const bidButtons = document.querySelectorAll('.auction-bid-btn');
    const bidModal = document.getElementById('bid-modal');
    const closeModalBtn = bidModal.querySelector('.close-modal');
    const countdowns = document.querySelectorAll('.countdown');
    const bidForm = document.getElementById('bid-form');
    const auctionCards = document.querySelectorAll('.auction-card');
    
    // NOVO: Adicione a referência à imagem do modal
    const bidItemImage = document.getElementById('bid-item-image'); 
    
    let activeCard = null;

    // --- NOVO: FUNÇÃO PARA SALVAR O LANCE NO LOCALSTORAGE ---
    const saveBid = (itemName, bidValue) => {
        // Salva o valor do lance usando o nome do item como chave
        localStorage.setItem(itemName, bidValue);
    };

    // --- NOVO: FUNÇÃO PARA CARREGAR OS LANCES SALVOS AO INICIAR A PÁGINA ---
    const loadBids = () => {
        auctionCards.forEach(card => {
            const itemName = card.querySelector('h3').textContent;
            const savedBid = localStorage.getItem(itemName); // Pega o lance salvo

            if (savedBid) {
                // Se encontrou um lance salvo, atualiza o valor na tela
                const currentBidValue = parseFloat(savedBid);
                const formattedBid = `R$ ${currentBidValue.toFixed(2).replace('.', ',')}`;
                card.querySelector('.auction-price').textContent = formattedBid;
            }
        });
    };

    // Funcionalidade do Modal
    bidButtons.forEach(button => {
        button.addEventListener('click', function() {
            activeCard = this.closest('.auction-card');
            const itemName = activeCard.querySelector('h3').textContent;
            const currentBidText = activeCard.querySelector('.auction-price').textContent;
            const currentBidValue = parseFloat(currentBidText.replace('R$', '').replace('.', '').replace(',', '.'));

            document.getElementById('bid-item-name').textContent = itemName;
            document.getElementById('current-bid').textContent = currentBidText;
            document.getElementById('min-bid').textContent = `R$ ${(currentBidValue + 50).toFixed(2).replace('.', ',')}`;
            document.getElementById('bid-amount').value = currentBidValue + 50;

            // NOVO: Captura a URL da imagem do card e define no modal
            const imageUrl = activeCard.querySelector('.auction-image').style.backgroundImage.slice(5, -2); // Remove 'url("' e '")'
            bidItemImage.src = imageUrl;

            bidModal.style.display = 'block';
        });
    });

    closeModalBtn.addEventListener('click', () => {
        bidModal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === bidModal) {
            bidModal.style.display = 'none';
        }
    });

    // Funcionalidade do Formulário de Lance
    bidForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const newBidValue = parseFloat(document.getElementById('bid-amount').value);
        const currentBidText = activeCard.querySelector('.auction-price').textContent;
        const currentBidValue = parseFloat(currentBidText.replace('R$', '').replace('.', '').replace(',', '.'));

        if (newBidValue <= currentBidValue) {
            alert('Seu lance deve ser maior que o lance atual!');
            return;
        }

        if (activeCard) {
            // Salva o lance no localStorage
            const itemName = activeCard.querySelector('h3').textContent;
            saveBid(itemName, newBidValue);

            const formattedBid = `R$ ${newBidValue.toFixed(2).replace('.', ',')}`;
            activeCard.querySelector('.auction-price').textContent = formattedBid;

            closeModal();
            activeCard = null;
        }
    });

    // Funcionalidade do Contador Regressivo
    countdowns.forEach(countdown => {
        const endTime = new Date(countdown.dataset.endTime).getTime();

        const interval = setInterval(() => {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance < 0) {
                clearInterval(interval);
                countdown.textContent = "EXPIRADO";
                const bidButton = countdown.closest('.auction-card').querySelector('.auction-bid-btn');
                bidButton.disabled = true;
                bidButton.textContent = "Leilão Encerrado";
                return;
            }

            const days = Math.floor(distance / (1000 * 60 * 60 * 24));
            const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((distance % (1000 * 60)) / 1000);

            countdown.textContent = `${days}d ${hours}h ${minutes}m ${seconds}s`;
        }, 1000);
    });

    // Carrega os lances salvos ao carregar a página
    loadBids();

    // Função para fechar o modal (reutilizável)
    function closeModal() {
        bidModal.style.display = 'none';
    }
});


// CHAT BOT
document.addEventListener('DOMContentLoaded', () => {
    const chatbotButton = document.querySelector('.chatbot-button');
    const chatbotWindow = document.querySelector('.chatbot-window');
    const chatbotClose = document.querySelector('.chatbot-close');
    const chatbotMessages = document.querySelector('.chatbot-messages');
    const chatbotQuestions = document.querySelectorAll('.chatbot-question');

    //Respostas para as perguntas
    const responses = {
        '1': 'Navegue até a seção de Produtos, selecione o item desejado e clique em "Adicionar ao Carrinho". Siga as instruções para finalizar a compra.',
        '2': 'O prazo de entrega varia conforme a região, geralmente entre 7 e 15 dias úteis.',
        '3': 'No leilão "Compre 1, Leve 2", ao vencer um lance, você leva o item principal e outro de mesmo valor grátis. Acesse a seção de Leilão para participar!',
        '4': 'Visite a seção de Doação no site e clique em "Quero esse item". Siga as instruções para adquirir o produto. ',
        '5': 'Consulte a seção de Produtos para detalhes sobre as peças. Para mais informações, entre em contato pelo e-mail contato@scla.com.br.'
    };

    //clicar no botão e abrir chat
    chatbotButton.addEventListener('click', () => {
        chatbotWindow.style.display = chatbotWindow.style.display === 'flex' ? 'none' : 'flex';
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.style.display = 'none';
    });

    // Responder Perguntas
    chatbotQuestions.forEach(button => {
        button.addEventListener('click', () => {
            const questionId = button.getAttribute('data-question');
            const questionText = button.textContent;
            const responseText = responses[questionId];

            // Adicionar pergunta do usuário
            const userMessage = document.createElement('div');
            userMessage.classList.add('chatbot-message', 'user');
            userMessage.textContent = questionText;
            chatbotMessages.appendChild(userMessage);

            // Adicionar resposta do bot
            const botMessage = document.createElement('div');
            botMessage.classList.add('chatbot-message', 'bot');
            botMessage.textContent = responseText;
            chatbotMessages.appendChild(botMessage);

            // Auto-scroll para a última mensagem
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        });
    });
});
