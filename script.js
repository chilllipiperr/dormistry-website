const products = [
    {
        id: 1,
        name: "GlowMini LED Desk Lamp",
        features: ["Adjustable brightness", "USB powered", "Compact foldable"],
        price: 399,
        image: "https://images.unsplash.com/photo-1543599538-a6c4f6cc5c05?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 2,
        name: "SteamLite Mini Kettle",
        features: ["Fast boil", "1L capacity", "Auto shut-off"],
        price: 499,
        image: "https://images.unsplash.com/photo-1594213114663-d94db9b17126?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 3,
        name: "BreezeClip Table Fan",
        features: ["Clip-on design", "Silent motor", "Portable"],
        price: 449,
        image: "https://images.unsplash.com/photo-1620641933457-99e39962cd65?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 4,
        name: "AuraNight Bedside Lamp",
        features: ["Warm light mode", "Touch control", "Soft glow"],
        price: 299,
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 5,
        name: "PlugNest Charging Dock",
        features: ["Multi USB ports", "Surge protection", "Compact design"],
        price: 349,
        image: "https://images.unsplash.com/photo-1621605336524-b86a03b57367?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 6,
        name: "EchoMini Bluetooth Speaker",
        features: ["Wireless connectivity", "Long battery life", "Compact bass system"],
        price: 499,
        image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=400&auto=format&fit=crop"
    },
    {
        id: 7,
        name: "MirrorGlow LED Compact Mirror",
        features: ["Built-in LED ring", "Rechargeable", "Travel size"],
        price: 379,
        image: "https://images.unsplash.com/photo-1616763435132-75051a31b40b?q=80&w=400&auto=format&fit=crop"
    }
];

// Carousel Logic
const carousel = document.getElementById('product-carousel');

function initCarousel() {
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-img">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="product-info">
                <h3>${product.name}</h3>
                <ul class="product-features">
                    ${product.features.map(f => `<li>• ${f}</li>`).join('')}
                </ul>
                <div class="product-price-row">
                    <span class="price">₹${product.price}</span>
                    <button class="add-btn" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        carousel.appendChild(card);
    });
}

function scrollCarousel(direction) {
    const scrollAmount = 300;
    carousel.scrollBy({
        left: direction * scrollAmount,
        behavior: 'smooth'
    });
}

// Cart Logic
let cart = [];

function toggleCart() {
    document.getElementById('cart-sidebar').classList.toggle('open');
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    cart.push(product);
    updateCartUI();
    // Animation for feedback could go here
    toggleCart();
}

function updateCartUI() {
    const cartItemsEl = document.getElementById('cart-items');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');

    cartCountEl.innerText = cart.length;

    if (cart.length === 0) {
        cartItemsEl.innerHTML = '<p class="empty-cart-msg">Your cart is empty.</p>';
        cartTotalEl.innerText = '₹0';
        return;
    }

    cartItemsEl.innerHTML = '';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        const itemEl = document.createElement('div');
        itemEl.className = 'cart-item';
        itemEl.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <span class="price">₹${item.price}</span>
            </div>
            <button onclick="removeFromCart(${index})" style="background:none; border:none; color: #999; cursor:pointer;"><i class="fa-solid fa-trash"></i></button>
        `;
        cartItemsEl.appendChild(itemEl);
    });

    cartTotalEl.innerText = `₹${total}`;
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Vibe Quiz Logic
let userAnswers = {};

function nextQuizStep(answer) {
    // Save answer (mock logic, we really just need to advance)
    const currentStep = document.querySelector('.quiz-step.active');
    const nextStep = currentStep.nextElementSibling;

    if (nextStep && nextStep.classList.contains('quiz-step')) {
        currentStep.classList.remove('active');
        nextStep.classList.add('active');
    }
}

function finishQuiz(lastAnswer) {
    const currentStep = document.querySelector('.quiz-step.active');
    currentStep.classList.remove('active');

    document.getElementById('quiz-result').style.display = 'block';

    // Simple logic to choose a bundle based on last answer
    const bundles = {
        'small': { name: 'Space Saver Bundle', items: ['GlowMini Lamp', 'PlugNest Dock'] },
        'shared': { name: 'Privacy & Chill Bundle', items: ['AuraNight Lamp', 'EchoMini Speaker'] }
    };

    // Default match if logic is simple
    const result = bundles[lastAnswer] || { name: 'The Ultimate Dorm Kit', items: ['SteamLite Kettle', 'BreezeClip Fan'] };

    document.getElementById('recommended-bundle').innerText = result.name;
    document.getElementById('bundle-products').innerHTML = result.items.map(i => `<div style="background:#eee; padding:10px; border-radius:10px;">${i}</div>`).join('');
}

function resetQuiz() {
    document.getElementById('quiz-result').style.display = 'none';
    const steps = document.querySelectorAll('.quiz-step');
    steps.forEach(s => s.classList.remove('active'));
    steps[0].classList.add('active');
}

// Chatbot Logic
function toggleChatbot() {
    document.getElementById('chatbot-window').classList.toggle('open');
}

function handleChatInput(e) {
    if (e.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, 'user');
    input.value = '';

    // Simulate bot response
    setTimeout(() => {
        let response = "I'm not sure about that, but I can help you find affordable electronics!";
        if (text.toLowerCase().includes('price') || text.toLowerCase().includes('cost')) {
            response = "All our products are under ₹500! Very pocket-friendly.";
        } else if (text.toLowerCase().includes('lamp') || text.toLowerCase().includes('light')) {
            response = "We have the GlowMini and AuraNight lamps. Both are great for studying or relaxing.";
        } else if (text.toLowerCase().includes('fan')) {
            response = "The BreezeClip Fan is silent and perfect for hot days.";
        } else if (text.toLowerCase().includes('hello') || text.toLowerCase().includes('hi')) {
            response = "Hello! Looking for something for your room?";
        }

        addMessage(response, 'bot');
    }, 1000);
}

function addMessage(text, sender) {
    const container = document.getElementById('chatbot-messages');
    const msgDiv = document.createElement('div');
    msgDiv.className = `message ${sender}`;
    msgDiv.innerHTML = `<p>${text}</p>`;
    container.appendChild(msgDiv);
    container.scrollTop = container.scrollHeight;
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initCarousel();
});
