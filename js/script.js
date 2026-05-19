// CABEÇALHO E RODÁPE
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

//CARROSEL (Simples)
document.addEventListener('DOMContentLoaded', () => {
    const containerCarrossel = document.querySelector('.container-carrossel');
    const slidesCarrossel = document.querySelectorAll('.slide-carrossel');
    let indiceAtualSimples = 0; // Renomeado para evitar conflito

    if (containerCarrossel && slidesCarrossel.length > 0) {
        const deslizarAutomatico = () => {
            indiceAtualSimples = (indiceAtualSimples + 1) % slidesCarrossel.length;
            const deslocamento = -indiceAtualSimples * 100 / slidesCarrossel.length;
            containerCarrossel.style.transform = `translateX(${deslocamento}%)`;
        };

        let intervaloDeslize = setInterval(deslizarAutomatico, 1700); //  segundos que demora para passar

        containerCarrossel.addEventListener('mouseenter', () => {
            clearInterval(intervaloDeslize);
        });

        containerCarrossel.addEventListener('mouseleave', () => {
            intervaloDeslize = setInterval(deslizarAutomatico, 3000);
        });
    }
});


// EFEITO DE NÚMEROS CRESCENDO
document.addEventListener("DOMContentLoaded", function () {
    const contadores = document.querySelectorAll(".contador");
    const duracao = 3000; // duração total da animação 
    const intervalo = 30;  // tempo entre cada atualização em ms

    contadores.forEach(contador => {
        const valorAlvo = +contador.getAttribute("data-target");
        let valorAtual = 0;
        const passos = duracao / intervalo; // total de atualizações
        const incremento = valorAlvo / passos;

        function atualizar() {
            valorAtual += incremento;
            if (valorAtual >= valorAlvo) {
                contador.innerText = valorAlvo.toLocaleString('pt-BR');
            } else {
                contador.innerText = Math.floor(valorAtual).toLocaleString('pt-BR');
                setTimeout(atualizar, intervalo);
            }
        }
        atualizar();
    });
});


//CARROSEL LEILÃO GERAL 
const dadosCarrossel = [ //Itens de cada cartão
    { id: 'maquina-1', frente: { imagem: "./img/gabi/Sistema de Suspensão a Ar.PNG", titulo: "Sistema de Suspensão a Ar" }, verso: { titulo: "Sistema de Suspensão a Ar", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-2', frente: { imagem: "./img/gabi/Motor industrial.PNG", titulo: "Motor industrial" }, verso: { titulo: "Motor industrial", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-3', frente: { imagem: "./img/gabi/Ponte Rolante Industrial.PNG", titulo: "Ponte Rolante Industrial" }, verso: { titulo: "Ponte Rolante Industrial", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-4', frente: { imagem: "./img/gabi/Rodas Forjadas de Alumínio caminhao.PNG", titulo: "Rodas Forjadas de Alumínio caminhao" }, verso: { titulo: "Rodas Forjadas de Alumínio caminhao", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-5', frente: { imagem: "./img/gabi/Sistema de Freios.PNG", titulo: "Sistema de Freios" }, verso: { titulo: "Sistema de Freios", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-6', frente: { imagem: "./img/gabi/Sistema de Injeção Eletrônica.PNG", titulo: "Sistema de Injeção Eletrônica" }, verso: { titulo: "Sistema de Injeção Eletrônica", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } },
    { id: 'maquina-7', frente: { imagem: "./img/gabi/Gerador a Diesel.PNG", titulo: "Gerador a Diesel" }, verso: { titulo: "Gerador a Diesel", pontosDescricao: ["SAIBA MAIS EM:"], link: "" } }
];

const carrosselRecipiente = document.getElementById('carrosselRecipiente');
let indiceAtual = 0, cartoes = [], tempoEsperaMouse;

// Gera descrições dinâmicas 
async function gerarDescricaoDinamica(titulo) {
    try {
        const payload = { contents: [{ role: "user", parts: [{ text: `Gere descrição de 3-4 frases sobre a máquina "${titulo}".` }] }] };
        const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
        const result = await res.json();
        return result.candidates?.[0]?.content?.parts?.[0]?.text || "Coragem, clique e conquiste — o leilão é seu!";
    } catch (e) { console.error("Erro na API:", e); return "Não foi possível carregar detalhes."; }
}

// Cria e anexa um cartão
const criarCartao = (dados, indice) => {
    const cartao = document.createElement('div');
    cartao.classList.add('cartao-carrossel'); cartao.dataset.indice = indice;

    const cartaoFrente = document.createElement('div');
    cartaoFrente.classList.add('cartao-lado', 'cartao-frente');
    cartaoFrente.append(Object.assign(document.createElement('img'), { src: dados.frente.imagem, alt: dados.frente.titulo }), Object.assign(document.createElement('h3'), { textContent: dados.frente.titulo }));

    const cartaoVerso = document.createElement('div');
    cartaoVerso.classList.add('cartao-lado', 'cartao-verso');
    const tituloVerso = Object.assign(document.createElement('h3'), { textContent: dados.verso.titulo });
    const listaOriginal = document.createElement('ul'); dados.verso.pontosDescricao.forEach(p => listaOriginal.appendChild(Object.assign(document.createElement('li'), { textContent: p })));
    const botaoLance = Object.assign(document.createElement('a'), { className: 'botao-lance', href: 'javascript:void(0);', textContent: 'Fazer Lance', target: '_blank', onclick: () => console.log(`Simulando lance: ${dados.frente.titulo}`) });
    cartaoVerso.append(tituloVerso, listaOriginal, botaoLance); cartao.append(cartaoFrente, cartaoVerso);

    cartao.addEventListener('click', async () => {
        if (parseInt(cartao.dataset.indice) !== indiceAtual) { irParaSlide(parseInt(cartao.dataset.indice)); return; }
        cartao.classList.toggle('virado');
        if (cartao.classList.contains('virado') && !cartao.dataset.llmGerado) {
            cartao.classList.add('carregando');
            const textoCarregando = Object.assign(document.createElement('p'), { textContent: 'Gerando mais detalhes...' });
            textoCarregando.classList.add('conteudo-verso', 'text-gray-600', 'font-semibold', 'text-center');
            cartaoVerso.insertBefore(textoCarregando, botaoLance);

            const descricaoDinamica = await gerarDescricaoDinamica(dados.verso.titulo);
            cartaoVerso.removeChild(textoCarregando);
            cartaoVerso.insertBefore(Object.assign(document.createElement('p'), { textContent: descricaoDinamica, className: 'text-gray-700 text-sm mb-4' }), botaoLance);
            cartao.dataset.llmGerado = 'true'; cartao.classList.remove('carregando');
        } else if (!cartao.classList.contains('virado') && cartao.dataset.llmGerado === 'true') {
            const pGerado = cartaoVerso.querySelector('.text-gray-700.text-sm.mb-4');
            if (pGerado) cartaoVerso.removeChild(pGerado);
        }
    });

    cartao.addEventListener('mouseover', () => { clearTimeout(tempoEsperaMouse); if (parseInt(cartao.dataset.indice) !== indiceAtual) tempoEsperaMouse = setTimeout(() => irParaSlide(parseInt(cartao.dataset.indice)), 300); });
    cartao.addEventListener('mouseleave', () => clearTimeout(tempoEsperaMouse));
    carrosselRecipiente.appendChild(cartao); return cartao;
};

// Atualiza a transformação 3D do carrossel
const atualizarCarrossel = () => {
    cartoes.forEach((cartao, i) => {
        const dist = i - indiceAtual;
        let trans = `translateX(${dist * 150}px) translateZ(${100 - Math.abs(dist) * 50}px) rotateY(${dist * -20}deg)`; // Distância ajustada para 150px
        let opac = 1 - Math.abs(dist) * 0.2;
        let zIdx = 10 - Math.abs(dist) * 5;

        if (dist === 0) { trans = `translateX(0) translateZ(200px) rotateY(0deg)`; opac = 1; zIdx = 10; }
        cartao.style.transform = trans; cartao.style.opacity = Math.max(0, opac); cartao.style.zIndex = zIdx;
        if (cartao.classList.contains('virado') && i !== indiceAtual) cartao.classList.remove('virado');
    });
};

// Navega para um slide específico
const irParaSlide = (indice) => { if (indice >= 0 && indice < dadosCarrossel.length) { indiceAtual = indice; atualizarCarrossel(); } };

// Inicialização
dadosCarrossel.forEach((d, i) => cartoes.push(criarCartao(d, i))); atualizarCarrossel();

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