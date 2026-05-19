document.addEventListener('DOMContentLoaded', function() {
    const gradeDepoimentos = document.querySelector('.grade_depoimentos');
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');

    if (!gradeDepoimentos || !prevButton || !nextButton) {
        console.error("Elementos do carrossel não encontrados. Verifique o HTML.");
        return;
    }

    // rolar o carrossel
    function scrollCarousel(direction) {
        const cardWidth = gradeDepoimentos.querySelector('.card_depoimento').offsetWidth;
        const gap = 30;
        const scrollAmount = cardWidth + gap;

        if (direction === 'prev') {
            gradeDepoimentos.scrollLeft -= scrollAmount;
        } else {
            gradeDepoimentos.scrollLeft += scrollAmount;
        }
    }

    prevButton.addEventListener('click', () => scrollCarousel('prev'));
    nextButton.addEventListener('click', () => scrollCarousel('next'));

    gradeDepoimentos.addEventListener('scroll', () => {
        if (gradeDepoimentos.scrollLeft === 0) {
            prevButton.classList.add('hidden');
        } else {
            prevButton.classList.remove('hidden');
        }

        if (gradeDepoimentos.scrollLeft + gradeDepoimentos.clientWidth >= gradeDepoimentos.scrollWidth - 1) {
            nextButton.classList.add('hidden');
        } else {
            nextButton.classList.remove('hidden');
        }
    });

    gradeDepoimentos.dispatchEvent(new Event('scroll'));
});

document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.card_membro_equipe');

    cards.forEach(card => {
        card.addEventListener('click', function() {
            // Alterna a classe 'is-flipped' no elemento card_membro_equipe
            this.classList.toggle('is-flipped');
        });
    });
});

/* CHATBOT */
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

/* --------------------------------------------------------------------------------- CABECÇALHO ----------------------------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
    // Dados dos itens disponíveis para doação
    const itensDoacao = [
        {
            id: 1,
            nome: "Chapas de Aço",
            categoria: "metais",
            imagem: "imagens/chapas-aco.jpg",
            descricao: "Chapas de aço em diversos tamanhos que seriam descartadas no processo de fabricação de caminhões. Ideal para projetos de construção ou artesanato em metal.",
            quantidade: "50 unidades",
            peso: "Variado (1-5kg cada)",
            condicao: "Novo",
            disponivel: true
        },
        {
            id: 2,
            nome: "Pneus Usados",
            categoria: "outros",
            imagem: "imagens/pneus.jpg",
            descricao: "Pneus usados de caminhões que não passaram no controle de qualidade. Podem ser reaproveitados para playgrounds, jardins ou projetos criativos.",
            quantidade: "200 unidades",
            peso: "50kg cada",
            condicao: "Usado",
            disponivel: true
        },
        {
            id: 3,
            nome: "Tubos de Alumínio",
            categoria: "metais",
            imagem: "imagens/tubos-aluminio.jpg",
            descricao: "Tubos de alumínio de diversos diâmetros que seriam descartados. Excelente para projetos de estruturas leves ou artesanato.",
            quantidade: "300 metros",
            peso: "Variado",
            condicao: "Novo",
            disponivel: true
        },
        {
            id: 4,
            nome: "Retalhos de Couro",
            categoria: "tecidos",
            imagem: "imagens/retalhos-couro.jpg",
            descricao: "Retalhos de couro genuíno provenientes da produção de assentos de caminhões. Perfeito para artesanato em couro.",
            quantidade: "Vários lotes",
            peso: "Variado",
            condicao: "Novo",
            disponivel: true
        },
        {
            id: 5,
            nome: "Componentes Eletrônicos",
            categoria: "eletronicos",
            imagem: "imagens/componentes.jpg",
            descricao: "Componentes eletrônicos diversos que não foram utilizados na linha de produção. Inclui sensores, conectores e pequenos circuitos.",
            quantidade: "Várias peças",
            peso: "Leve",
            condicao: "Novo",
            disponivel: true
        },
        {
            id: 6,
            nome: "Paletes de Madeira",
            categoria: "madeiras",
            imagem: "imagens/paletes.jpg",
            descricao: "Paletes de madeira utilizados no transporte de peças. Podem ser reaproveitados para móveis, decoração ou projetos de construção.",
            quantidade: "100 unidades",
            peso: "15kg cada",
            condicao: "Usado",
            disponivel: true
        },
        {
            id: 7,
            nome: "Plásticos Industriais",
            categoria: "plasticos",
            imagem: "imagens/plasticos.jpg",
            descricao: "Peças plásticas diversas provenientes da produção de caminhões. Inclui para-choques, peças internas e componentes diversos.",
            quantidade: "Várias peças",
            peso: "Variado",
            condicao: "Novo/Usado",
            disponivel: true
        },
        {
            id: 8,
            nome: "Cabos e Fios",
            categoria: "eletronicos",
            imagem: "imagens/cabos.jpg",
            descricao: "Cabos e fios elétricos que seriam descartados. Diversos comprimentos e espessuras disponíveis.",
            quantidade: "Vários metros",
            peso: "Variado",
            condicao: "Novo",
            disponivel: true
        }
    ];

    // Elementos do DOM
    const itensContainer = document.getElementById('itens-container');
    const categoriaFiltro = document.getElementById('categoria-filtro');
    const buscaInput = document.getElementById('busca');
    const aplicarFiltroBtn = document.getElementById('aplicar-filtro');
    const loginBtn = document.getElementById('login-btn');
    const registerBtn = document.getElementById('register-btn');
    const loginModal = document.getElementById('login-modal');
    const registerModal = document.getElementById('register-modal');
    const itemModal = document.getElementById('item-modal');
    const modalItemContent = document.getElementById('modal-item-content');
    const modalButtons = document.getElementById('modal-buttons');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const loginLink = document.getElementById('login-link');
    const cadastreLink = document.getElementById('cadastre-link');
    const totalItensSpan = document.getElementById('total-itens');
    const totalBeneficiariosSpan = document.getElementById('total-beneficiarios');
    const totalToneladasSpan = document.getElementById('total-toneladas');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const newsletterForm = document.getElementById('newsletter-form');
    const formContato = document.getElementById('form-contato');

    // Estatísticas
    totalItensSpan.textContent = '1250';
    totalBeneficiariosSpan.textContent = '320';
    totalToneladasSpan.textContent = '85';

    // Função para formatar a categoria
    const formatCategoria = categoria => ({
        'metais': 'Metais',
        'plasticos': 'Plásticos',
        'madeiras': 'Madeiras',
        'tecidos': 'Tecidos',
        'eletronicos': 'Eletrônicos',
        'outros': 'Outros'
    })[categoria] || categoria;

    // Função para atualizar o contador do carrinho
    const atualizarContadorCarrinho = () => {
        const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
        document.getElementById('carrinho-contador').textContent = carrinho.length;
    };

    // Função para renderizar os itens
    const renderItens = itens => {
        itensContainer.innerHTML = itens.length === 0 
            ? '<p class="sem-itens">Nenhum item encontrado com os filtros selecionados.</p>'
            : itens.map(item => `
                <div class="item">
                    <div class="item-img">
                        <img src="${item.imagem}" alt="${item.nome}">
                    </div>
                    <div class="item-info">
                        <span class="item-categoria">${formatCategoria(item.categoria)}</span>
                        <h3>${item.nome}</h3>
                        <p class="item-desc">${item.descricao}</p>
                        <div class="item-status">
                            <span>${item.quantidade}</span>
                            <span>${item.disponivel ? 'Disponível' : 'Esgotado'}</span>
                        </div>
                        <div class="item-actions">
                            <button class="btn btn-doacao" data-id="${item.id}">Solicitar Doação</button>
                            <button class="btn btn-detalhes" data-id="${item.id}">Detalhes</button>
                        </div>
                    </div>
                </div>
            `).join('');

        // Adiciona eventos aos botões
        document.querySelectorAll('.btn-doacao').forEach(btn => 
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const item = itens.find(i => i.id === parseInt(btn.dataset.id));
                adicionarAoCarrinho(item);
            })
        );

        document.querySelectorAll('.btn-detalhes').forEach(btn => 
            btn.addEventListener('click', e => {
                e.stopPropagation();
                const item = itens.find(i => i.id === parseInt(btn.dataset.id));
                openItemModal(item);
            })
        );
    };

    // Função para adicionar item ao carrinho
    const adicionarAoCarrinho = item => {
        const carrinho = JSON.parse(localStorage.getItem('carrinho') || '[]');
        if (!carrinho.find(i => i.id === item.id)) {
            carrinho.push({ ...item, quantidade: 1 });
            localStorage.setItem('carrinho', JSON.stringify(carrinho));
            atualizarContadorCarrinho();
            alert(`${item.nome} foi adicionado ao seu carrinho de doações!`);
        } else {
            alert('Este item já está no seu carrinho!');
        }
    };

    // Função para abrir o modal de item
    const openItemModal = item => {
        modalItemContent.innerHTML = `
            <div class="item-modal-content">
                <div class="item-modal-img">
                    <img src="${item.imagem}" alt="${item.nome}">
                </div>
                <div class="item-modal-info">
                    <h3>${item.nome}</h3>
                    <span class="item-modal-categoria">${formatCategoria(item.categoria)}</span>
                    <p class="item-modal-desc">${item.descricao}</p>
                    <div class="item-modal-detalhes">
                        <p><span>Quantidade:</span> <span>${item.quantidade}</span></p>
                        <p><span>Peso:</span> <span>${item.peso}</span></p>
                        <p><span>Condição:</span> <span>${item.condicao}</span></p>
                        <p><span>Disponibilidade:</span> <span>${item.disponivel ? 'Disponível' : 'Esgotado'}</span></p>
                    </div>
                </div>
            </div>
        `;

        modalButtons.innerHTML = `
            ${item.disponivel ? '<button class="btn btn-solicitar">Solicitar Doação</button>' : ''}
            <button class="btn btn-secundario">Fechar</button>
        `;

        if (item.disponivel) {
            modalButtons.querySelector('.btn-solicitar').addEventListener('click', () => {
                alert(`Solicitação para "${item.nome}" enviada com sucesso! Entraremos em contato em breve.`);
                itemModal.style.display = 'none';
            });
        }

        modalButtons.querySelector('.btn-secundario').addEventListener('click', () => {
            itemModal.style.display = 'none';
        });

        itemModal.style.display = 'block';
    };

    // Função para filtrar os itens
    const filtrarItens = () => {
        const categoria = categoriaFiltro.value;
        const termoBusca = buscaInput.value.toLowerCase();

        let itensFiltrados = itensDoacao;
        if (categoria !== 'todos') {
            itensFiltrados = itensFiltrados.filter(item => item.categoria === categoria);
        }
        if (termoBusca) {
            itensFiltrados = itensFiltrados.filter(item => 
                item.nome.toLowerCase().includes(termoBusca) || 
                item.descricao.toLowerCase().includes(termoBusca)
            );
        }

        renderItens(itensFiltrados);
    };

    // Event Listeners
    aplicarFiltroBtn.addEventListener('click', filtrarItens);
    buscaInput.addEventListener('keypress', e => e.key === 'Enter' && filtrarItens());
    loginBtn.addEventListener('click', () => loginModal.style.display = 'block');
    registerBtn.addEventListener('click', () => registerModal.style.display = 'block');
    closeModalBtns.forEach(btn => btn.addEventListener('click', () => {
        loginModal.style.display = 'none';
        registerModal.style.display = 'none';
        itemModal.style.display = 'none';
    }));
    loginLink.addEventListener('click', e => {
        e.preventDefault();
        registerModal.style.display = 'none';
        loginModal.style.display = 'block';
    });
    cadastreLink.addEventListener('click', e => {
        e.preventDefault();
        loginModal.style.display = 'none';
        registerModal.style.display = 'block';
    });
    window.addEventListener('click', e => {
        if (e.target === loginModal || e.target === registerModal || e.target === itemModal) {
            e.target.style.display = 'none';
        }
    });

    // Formulários
    loginForm.addEventListener('submit', e => {
        e.preventDefault();
        alert('Login realizado com sucesso!');
        loginModal.style.display = 'none';
    });

    registerForm.addEventListener('submit', e => {
        e.preventDefault();
        const senha = document.getElementById('register-senha').value;
        const confirmaSenha = document.getElementById('register-confirma-senha').value;
        const tipo = document.getElementById('register-tipo').value;

        if (senha !== confirmaSenha) {
            alert('As senhas não coincidem!');
            return;
        }
        if (!tipo) {
            alert('Por favor, selecione o tipo de conta.');
            return;
        }

        alert('Cadastro realizado com sucesso! Agora você pode fazer login.');
        registerModal.style.display = 'none';
    });

    newsletterForm.addEventListener('submit', e => {
        e.preventDefault();
        alert('Obrigado por se cadastrar em nossa newsletter!');
        newsletterForm.reset();
    });

    formContato.addEventListener('submit', e => {
        e.preventDefault();
        alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        formContato.reset();
    });

    // Suavizar rolagem para links internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', e => {
            e.preventDefault();
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Inicialização
    atualizarContadorCarrinho();
    renderItens(itensDoacao);
});

/* ----------------------------------------------------------------------------- FIM CABECÇALHO ------------------------------------------------------------------------------------ */
