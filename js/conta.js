document.addEventListener('DOMContentLoaded', function() {
    const user = JSON.parse(localStorage.getItem('currentUser'));
    const userInfo = document.getElementById('user-info');
    const userOrders = document.getElementById('user-orders');
    const logoutBtn = document.getElementById('logout-btn');

    if (!user) {
        alert('Por favor, faça login para acessar sua conta.');
        window.location.href = 'login.html';
        return;
    }

    // Exibe informações do usuário
    userInfo.innerHTML = `
        <p><strong>Nome:</strong> ${user.name}</p>
        <p><strong>E-mail:</strong> ${user.email}</p>
        <p><strong>Tipo de Conta:</strong> ${user.accountType === 'admin' ? 'Administrador' : 'Cliente'}</p>
    `;

    // Carrega pedidos do usuário
    const orders = JSON.parse(localStorage.getItem('orders')) || [];
    const userOrdersList = orders.filter(order => order.userId === user.id);

    if (userOrdersList.length === 0) {
        userOrders.innerHTML = '<tr><td colspan="4">Nenhum pedido encontrado</td></tr>';
    } else {
        userOrders.innerHTML = userOrdersList.map(order => `
            <tr>
                <td>${order.id}</td>
                <td>${new Date(order.date).toLocaleDateString('pt-BR')}</td>
                <td>R$ ${order.total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</td>
                <td>${order.status}</td>
            </tr>
        `).join('');
    }

    // Configura logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function() {
            localStorage.removeItem('currentUser');
            window.location.href = 'index.html';
        });
    }
});