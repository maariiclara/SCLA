document.addEventListener('DOMContentLoaded', function() {
    // Verifica se o usuário é admin
    const user = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!user || user.accountType !== 'admin') {
        alert('Acesso restrito a administradores!');
        window.location.href = 'login.html';
        return;
    }
    
    // Configura as abas
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // Remove classe active de todos os botões e conteúdos
            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Adiciona classe active ao botão e conteúdo selecionados
            this.classList.add('active');
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // Carrega os produtos na tabela
    loadProductsTable();
    // Carrega os leilões na tabela
    loadAuctionsTable();
    
    // Configura o modal de produto
    const productModal = document.getElementById('product-modal');
    const addProductBtn = document.getElementById('add-product-btn');
    const closeModal = document.querySelector('.close-modal');
    const productForm = document.getElementById('product-form');
    
    if (addProductBtn) {
        addProductBtn.addEventListener('click', function() {
            document.getElementById('modal-title').textContent = 'Adicionar Produto';
            document.getElementById('product-id').value = '';
            productForm.reset();
            productModal.style.display = 'block';
        });
    }
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            productModal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(e) {
        if (e.target === productModal) {
            productModal.style.display = 'none';
        }
    });
    
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const productImageInput = document.getElementById('product-image');
            const file = productImageInput.files[0];
            
            if (file) {
                const reader = new FileReader();
                reader.onload = function(e) {
                    const imageData = e.target.result; // Base64 string
                    saveProduct(imageData);
                };
                reader.readAsDataURL(file);
            } else {
                saveProduct(); // No image, proceed without updating image
            }
        });
    }
    
    // Carrega pedidos e usuários se existirem as tabelas
    if (document.getElementById('orders-table')) {
        loadOrdersTable();
    }
    
    if (document.getElementById('users-table')) {
        loadUsersTable();
    }
});

// Carrega produtos na tabela administrativa
function loadProductsTable() {
    const productsTable = document.getElementById('products-table');
    
    if (productsTable) {
        const products = JSON.parse(localStorage.getItem('products')) || [];
        
        if (products.length === 0) {
            productsTable.innerHTML = '<tr><td colspan="6">Nenhum produto cadastrado</td></tr>';
            return;
        }
        
        productsTable.innerHTML = products.map(product => `
            <tr>
                <td>${product.id}</td>
                <td><img src="${product.image || 'https://via.placeholder.com/300x200?text=Produto+SCLA'}" alt="${product.name}" class="product-thumb"></td>
                <td>${product.name}</td>
                <td>R$ ${product.price.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                <td>${product.stock}</td>
                <td>
                    <button class="action-btn edit-btn" data-id="${product.id}">Editar</button>
                    <button class="action-btn delete-btn" data-id="${product.id}">Excluir</button>
                </td>
            </tr>
        `).join('');
        
        // Adiciona eventos aos botões de editar
        document.querySelectorAll('.edit-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                editProduct(productId);
            });
        });
        
        // Adiciona eventos aos botões de excluir
        document.querySelectorAll('.delete-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const productId = parseInt(this.getAttribute('data-id'));
                if (confirm('Tem certeza que deseja excluir este produto?')) {
                    deleteProduct(productId);
                }
            });
        });
    }
}

// Carrega pedidos na tabela administrativa
function loadOrdersTable() {
    const ordersTable = document.getElementById('orders-table');
    
    if (ordersTable) {
        const orders = JSON.parse(localStorage.getItem('orders')) || [];
        
        if (orders.length === 0) {
            ordersTable.innerHTML = '<tr><td colspan="6">Nenhum pedido encontrado</td></tr>';
            return;
        }
        
        ordersTable.innerHTML = orders.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${order.userName}</td>
                <td>${new Date(order.date).toLocaleDateString('pt-BR')}</td>
                <td>R$ ${order.total.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</td>
                <td>
                    <select class="status-select" data-id="${order.id}">
                        <option value="pendente" ${order.status === 'pendente' ? 'selected' : ''}>Pendente</option>
                        <option value="processando" ${order.status === 'processando' ? 'selected' : ''}>Processando</option>
                        <option value="enviado" ${order.status === 'enviado' ? 'selected' : ''}>Enviado</option>
                        <option value="entregue" ${order.status === 'entregue' ? 'selected' : ''}>Entregue</option>
                        <option value="cancelado" ${order.status === 'cancelado' ? 'selected' : ''}>Cancelado</option>
                    </select>
                </td>
                <td>
                    <button class="action-btn update-status-btn" data-id="${order.id}">Atualizar</button>
                </td>
            </tr>
        `).join('');
        
        // Adiciona eventos aos botões de atualizar status
        document.querySelectorAll('.update-status-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const orderId = parseInt(this.getAttribute('data-id'));
                const select = document.querySelector(`.status-select[data-id="${orderId}"]`);
                const newStatus = select.value;
                updateOrderStatus(orderId, newStatus);
            });
        });
    }
}

// Carrega usuários na tabela administrativa
function loadUsersTable() {
    const usersTable = document.getElementById('users-table');
    
    if (usersTable) {
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        if (users.length === 0) {
            usersTable.innerHTML = '<tr><td colspan="4">Nenhum usuário cadastrado</td></tr>';
            return;
        }
        
        usersTable.innerHTML = users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.name}</td>
                <td>${user.email}</td>
                <td>${user.accountType === 'admin' ? 'Administrador' : 'Cliente'}</td>
            </tr>
        `).join('');
    }
}

// Carrega leilões na tabela administrativa
function loadAuctionsTable() {
    const auctionsTable = document.getElementById('auctions-table');
    
    if (auctionsTable) {
        const auctions = JSON.parse(localStorage.getItem('auctions')) || [];
        
        if (auctions.length === 0) {
            auctionsTable.innerHTML = '<tr><td colspan="5">Nenhum leilão cadastrado</td></tr>';
            return;
        }
        
        auctionsTable.innerHTML = auctions.map(auction => {
            const bids = auction.bids || [];
            const bidList = bids.length > 0 ? bids.map(bid => `${bid.userName}: R$ ${bid.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`).join('<br>') : 'Nenhum lance';
            return `
                <tr>
                    <td>${auction.id}</td>
                    <td>${auction.productName}</td>
                    <td>${auction.status || 'Aberto'}</td>
                    <td>${bidList}</td>
                    <td>
                        ${bids.length > 0 && auction.status !== 'Finalizado' ? `<button class="action-btn accept-bid-btn" data-id="${auction.id}">Aceitar Lance</button>` : ''}
                    </td>
                </tr>
            `;
        }).join('');
        
        // Adiciona eventos aos botões de aceitar lance
        document.querySelectorAll('.accept-bid-btn').forEach(btn => {
            btn.addEventListener('click', function() {
                const auctionId = parseInt(this.getAttribute('data-id'));
                acceptBid(auctionId);
            });
        });
    }
}

// Edita um produto
function editProduct(productId) {
    const products = JSON.parse(localStorage.getItem('products'));
    const product = products.find(p => p.id === productId);
    
    if (!product) return;
    
    const productModal = document.getElementById('product-modal');
    const productForm = document.getElementById('product-form');
    
    document.getElementById('modal-title').textContent = 'Editar Produto';
    document.getElementById('product-id').value = product.id;
    document.getElementById('product-name').value = product.name;
    document.getElementById('product-price').value = product.price;
    document.getElementById('product-stock').value = product.stock;
    document.getElementById('product-description').value = product.description;
    // No file input for editing; user can upload a new image if needed
    document.getElementById('product-image').value = ''; // Reset file input
    document.getElementById('product-category').value = product.category;
    
    productModal.style.display = 'block';
}

// Exclui um produto
function deleteProduct(productId) {
    let products = JSON.parse(localStorage.getItem('products'));
    products = products.filter(p => p.id !== productId);
    
    localStorage.setItem('products', JSON.stringify(products));
    loadProductsTable();
}

// Salva um produto (novo ou existente)
function saveProduct(imageData = null) {
    const productId = document.getElementById('product-id').value;
    const name = document.getElementById('product-name').value;
    const price = parseFloat(document.getElementById('product-price').value);
    const stock = parseInt(document.getElementById('product-stock').value);
    const description = document.getElementById('product-description').value;
    const category = document.getElementById('product-category').value;
    
    let products = JSON.parse(localStorage.getItem('products')) || [];
    
    if (productId) {
        // Edição de produto existente
        const index = products.findIndex(p => p.id === parseInt(productId));
        if (index !== -1) {
            products[index] = {
                ...products[index],
                name,
                price,
                stock,
                description,
                category,
                image: imageData || products[index].image 
            };
        }
    } else {
        // Novo produto
        const newProduct = {
            id: Date.now(),
            name,
            price,
            stock,
            description,
            image: imageData || 'https://via.placeholder.com/300x200?text=Produto+SCLA',
            category
        };
        products.push(newProduct);
    }
    
    localStorage.setItem('products', JSON.stringify(products));
    document.getElementById('product-modal').style.display = 'none';
    loadProductsTable();
}

// Atualiza o status de um pedido
function updateOrderStatus(orderId, newStatus) {
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    const orderIndex = orders.findIndex(o => o.id === orderId);
    
    if (orderIndex !== -1) {
        orders[orderIndex].status = newStatus;
        localStorage.setItem('orders', JSON.stringify(orders));
        loadOrdersTable();
        alert(`Status do pedido #${orderId} atualizado para ${newStatus}.`);
    }
}

// Aceita um lance em um leilão
function acceptBid(auctionId) {
    let auctions = JSON.parse(localStorage.getItem('auctions')) || [];
    const auctionIndex = auctions.findIndex(a => a.id === auctionId);
    
    if (auctionIndex !== -1) {
        const auction = auctions[auctionIndex];
        const bids = auction.bids || [];
        if (bids.length > 0) {
            const highestBid = bids.reduce((max, bid) => max.amount > bid.amount ? max : bid);
            auction.status = 'Finalizado';
            auction.acceptedBid = highestBid;
            localStorage.setItem('auctions', JSON.stringify(auctions));
            loadAuctionsTable();
            alert(`Lance de ${highestBid.userName} (R$ ${highestBid.amount.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}) aceito para o leilão #${auctionId}.`);
        } else {
            alert('Nenhum lance disponível para aceitar.');
        }
    }
}