document.addEventListener('DOMContentLoaded', () => {
    const cartTable = document.getElementById('cart-products');
    const subtotalElement = document.getElementById('subtotal');
    const donationsElement = document.getElementById('donations');
    const shippingElement = document.getElementById('shipping');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const carrinhoContador = document.getElementById('carrinho-contador');

    const formatPrice = (price) => {
        return `R$ ${price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
    };

    const loadCart = () => {
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        const cartItems = cartTable.querySelector('tbody');

        while (cartItems.children.length > 0) {
            cartItems.removeChild(cartItems.lastChild);
        }

        if (cart.length === 0) {
            const emptyRow = document.createElement('tr');
            emptyRow.innerHTML = '<td colspan="7" class="empty-cart">Seu carrinho está vazio.</td>';
            cartItems.appendChild(emptyRow);
            subtotalElement.textContent = formatPrice(0);
            donationsElement.textContent = '0 itens';
            shippingElement.textContent = formatPrice(0);
            totalElement.textContent = formatPrice(0);
            checkoutBtn.disabled = true;
            return;
        }

        let subtotal = 0;
        let donationCount = 0;

        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            if (!item.isDonation) {
                subtotal += itemTotal;
            } else {
                donationCount += item.quantity;
            }

            const row = document.createElement('tr');
            row.innerHTML = `
                <td>${item.name}</td>
                <td><img src="${item.image}" alt="${item.name}" style="width: 50px; height: auto;"></td>
                <td>${formatPrice(item.price)}</td>
                <td>
                    <input type="number" min="1" value="${item.quantity}" data-id="${item.id}" class="quantity-input">
                </td>
                <td>${formatPrice(itemTotal)}</td>
                <td>${item.isDonation ? 'Doação' : 'Compra'}</td>
                <td><button class="remove-item" data-id="${item.id}">Remover</button></td>
            `;
            cartItems.appendChild(row);
        });

        const shipping = 0;
        const total = subtotal + shipping;
        subtotalElement.textContent = formatPrice(subtotal);
        donationsElement.textContent = `${donationCount} itens`;
        shippingElement.textContent = formatPrice(shipping);
        totalElement.textContent = formatPrice(total);
        checkoutBtn.disabled = false;

        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        carrinhoContador.textContent = totalItems;
    };

    cartTable.addEventListener('change', (e) => {
        if (e.target.classList.contains('quantity-input')) {
            const itemId = parseInt(e.target.dataset.id);
            const newQuantity = parseInt(e.target.value);
            let cart = JSON.parse(localStorage.getItem('cart')) || [];

            const item = cart.find(i => i.id === itemId);
            if (item && newQuantity > 0) {
                item.quantity = newQuantity;
                localStorage.setItem('cart', JSON.stringify(cart));
                loadCart();
            }
        }
    });

    cartTable.addEventListener('click', (e) => {
        if (e.target.classList.contains('remove-item')) {
            const itemId = parseInt(e.target.dataset.id);
            let cart = JSON.parse(localStorage.getItem('cart')) || [];
            cart = cart.filter(item => item.id !== itemId);
            localStorage.setItem('cart', JSON.stringify(cart));
            loadCart();
        }
    });

    checkoutBtn.addEventListener('click', () => {
        alert('Compra/Doação finalizada com sucesso!');
        localStorage.removeItem('cart');
        loadCart();
    });

    loadCart();
});