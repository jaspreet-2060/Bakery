const products = [
    // Fresh Bakes
    { id: 1, category: "fresh-bakes", name: "Classic Sourdough", price: 3.00, img: "https://images.unsplash.com/photo-1585478259715-876a6a81fc08?w=400" },
    { id: 2, category: "fresh-bakes", name: "Butter Croissant", price: 3.50, img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400" },
    { id: 3, category: "fresh-bakes", name: "Baguette", price: 4.00, img: "https://www.kingarthurbaking.com/sites/default/files/recipe_legacy/8-3-large.jpg" },
    
    // Cakes
    { id: 4, category: "cakes", name: "Chocolate Forest Cake", price: 25.00, img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400" },
    { id: 5, category: "cakes", name: "Red Velvet", price: 22.00, img: "https://food.fnr.sndimg.com/content/dam/images/food/fullset/2013/11/14/2/fnm_120113-red-velvet-cake-recipe_s4x3.jpg.rend.hgtvcom.616.462.suffix/1385046265129.webp" },
    { id: 6, category: "cakes", name: "Cheesecake", price: 20.00, img: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400" },

    // Pizza
    { id: 7, category: "pizza", name: "Margherita Pizza", price: 12.00, img: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400" },
    { id: 8, category: "pizza", name: "Pepperoni Feast", price: 14.50, img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=400" },
    { id: 9, category: "pizza", name: "Veggie Supreme", price: 13.00, img: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=400" },

    // Cookies
    { id: 10, category: "cookies", name: "Choco Chip", price: 2.50, img: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400" },
    { id: 11, category: "cookies", name: "Oatmeal Raisin", price: 2.50, img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=400" },
    { id: 12, category: "cookies", name: "Macadamian Nut", price: 3.00, img: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?w=400" },

    // Coffee
    { id: 13, category: "coffee", name: "Cappuccino", price: 4.50, img: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=400" },
    { id: 14, category: "coffee", name: "Iced Caramel Latte", price: 5.00, img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=400" },
    { id: 15, category: "coffee", name: "Hot Chocolate", price: 4.00, img: "https://images.immediate.co.uk/production/volatile/sites/30/2021/02/Easter-egg-hot-chocolate-06c2cbd.jpg?quality=90&resize=708,643" },
];

let cart = [];

// Initialize Products into their respective categories
products.forEach(product => {
    const container = document.getElementById(product.category);
    if(container) {
        container.innerHTML += `
            <div class="card">
                <img src="${product.img}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>${product.price.toFixed(2)}</p>
                <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        `;
    }
});

function addToCart(id) {
    const item = products.find(p => p.id === id);
    // Add a unique timestamp to each cart item so we can remove specific ones
    cart.push({ ...item, cartId: Date.now() + Math.random() });
    updateCartUI();
}

function removeFromCart(cartId) {
    cart = cart.filter(item => item.cartId !== cartId);
    updateCartUI();
}

function updateCartUI() {
    const cartItems = document.getElementById('cart-items');
    const totalSpan = document.getElementById('total-price');
    const countSpan = document.getElementById('cart-count');
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your bag is empty.</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <span>${item.name} - $${item.price.toFixed(2)}</span>
                <button class="btn-remove" onclick="removeFromCart(${item.cartId})">Remove</button>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + item.price, 0);
    totalSpan.innerText = total.toFixed(2);
    countSpan.innerText = cart.length;
}

function checkout() {
    if(cart.length === 0) return alert("Your cart is empty!");
    alert(`Order placed successfully! Total: $${cart.reduce((s, i) => s + i.price, 0).toFixed(2)}`);
    cart = [];
    updateCartUI();
}