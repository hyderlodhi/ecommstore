// sidebar
var cart = document.getElementById('cart')
var sidebar = document.getElementById('sidebar')
var collapse = document.getElementById('collapse')

cart.addEventListener('click', () => {
    sidebar.classList.toggle('active');

})
collapse.addEventListener('click', () => {
    sidebar.classList.toggle('active');

})

// categories catlouge
var menCatlouge = document.getElementById('menCatlouge')
var womenCatlouge = document.getElementById('womenCatlouge')
var kidsCatlouge = document.getElementById('kidsCatlouge')
var productContainer = document.getElementById('productContainer')
var categoryTitle = document.getElementById('categoryTitle')
var buyNow = document.querySelectorAll('.buy-now-btn')
var cartListing = document.getElementById('cartListing')
var cartLength = document.querySelector('.cart-length');
var insideLength = document.querySelector('.insideLength');
var totalAmount = document.getElementById('total')

var menCatlougeArray = [
    {
        img: "https://www.shopmanto.com/cdn/shop/files/91_b9b7b7b6-8681-4320-96cc-340905f9b293.jpg?v=1742678889",
        name: "Classic Beige Kurta",
        desc: "Soft cotton, regular fit, premium stitching",
        price: 2800
    },
    {
        img: "https://attirenco.com/cdn/shop/files/0FC7387F-E622-40E6-BCFF-B6953E78144C.jpg?v=1719147436",
        name: "Blue Casual Shirt",
        desc: "Slim fit, wrinkle-free fabric",
        price: 3200
    },
    {
        img: "https://ucarecdn.com/05addcd3-eb91-4c25-8dd4-8e15a0b12bdf/-/format/auto/-/preview/3000x3000/-/quality/lighter/Luxury%20Polo_Explore_Ecru_Banner.jpg",
        name: "Premium Polo Shirt",
        desc: "Soft cotton piqué, breathable comfort",
        price: 1990
    },
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzZwlukfU_aJAMUAgCVU68aXDk79X9Pp15hA&s",
        name: "Black Graphic Tee",
        desc: "Comfort fit, durable print",
        price: 1490
    },
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMQlkzc7BJBfC-bQ_t5kgoj19ehRlw1aC97Q&s",
        name: "Olive Cargo Pants",
        desc: "Multi-pocket, stretchable fabric",
        price: 3990
    },
    {
        img: "https://zellbury.com/cdn/shop/files/formal-shirts-e003-1_91258410-345a-4700-bdfb-b019a4ef4be4.jpg?v=1756281924&width=1946",
        name: "Men’s Formal Shirt",
        desc: "Premium cotton, office wear",
        price: 3500
    }
];
var womenCatlougeArray = [
    {
        img: "https://assets0.mirraw.com/images/11527441/A911189_zoom.jpg?1689918219",
        name: "Pink Embroidered Kurti",
        desc: "Soft cotton, elegant embroidery, regular fit",
        price: 2500
    },
    {
        img: "https://assets.myntassets.com/w_412,q_30,dpr_3,fl_progressive,f_webp/assets/images/22924348/2023/8/3/547b8158-a3bb-44c2-9659-8dd4bcd64a891691056551590-SASSAFRAS-Red-Boxy-Fit-Casual-Pure-Cotton-Oversized-Shirt-65-1.jpg",
        name: "Red Casual Shirt",
        desc: "Lightweight, breathable fabric, trendy style",
        price: 2800
    },
    {
        img: "https://spearmintlove.com/cdn/shop/files/new-york-women_s-graphic-tee-vintage-white-1-a.png?v=1762979692&width=1200",
        name: "White Graphic Tee",
        desc: "Soft cotton, comfortable fit, durable print",
        price: 1500
    },
    {
        img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbRskN5mc1XHKrBe4kUdYyDuhBpSjLoHrUuA&s",
        name: "Olive Palazzo Pants",
        desc: "Flowy fabric, stretchy waist, casual style",
        price: 3200
    },
    {
        img: "https://i.pinimg.com/474x/05/f5/b5/05f5b578f5eb731f33d09d8641613457.jpg",
        name: "Women’s Formal Shirt",
        desc: "Premium cotton, perfect for office wear",
        price: 3500
    },
    {
        img: "https://hbindustries.pk/cdn/shop/files/23-3_d273cbc1-eaee-4a6a-b6fc-ec20017a4cd6.jpg?v=1761947950",
        name: "Blue Denim Jacket",
        desc: "Classic denim, relaxed fit, versatile style",
        price: 3990
    }
];
var kidsCatlougeArray = [
    {
        img: "https://www.zellbury.com/cdn/shop/files/KCS23-01_YELLOW_1.jpg?v=1751622400",
        name: "Yellow Kids T-Shirt",
        desc: "Soft cotton, playful design, comfortable fit",
        price: 1200
    },
    {
        img: "https://edenrobe.com/cdn/shop/files/KWT1120-Pink_1.jpg?v=1689840500",
        name: "Pink Kids Dress",
        desc: "Lightweight fabric, perfect for parties",
        price: 2200
    },
    {
        img: "https://www.outfitters.com.pk/cdn/shop/files/KMT22-107_1.jpg?v=1694507700",
        name: "Blue Kids Polo Shirt",
        desc: "Soft cotton, casual style, easy to wear",
        price: 1500
    },
    {
        img: "https://outfitters.com.pk/cdn/shop/files/KMS24-009_1.jpg?v=1707057900",
        name: "Green Cargo Pants",
        desc: "Stretchable, multiple pockets, durable",
        price: 2000
    },
    {
        img: "https://www.charcoal.com.pk/cdn/shop/products/KFS23-05_1.jpg?v=1624522700",
        name: "Kids Formal Shirt",
        desc: "Premium cotton, perfect for events or school",
        price: 1800
    },
    {
        img: "https://www.outfitters.com.pk/cdn/shop/files/KCS23-07_1.jpg?v=1694507800",
        name: "Striped Kids Hoodie",
        desc: "Warm, cozy, playful stripes, unisex",
        price: 2500
    }
];

cart = []
function totalLengthCart() {
    cartLength.innerHTML = cart.length;
    insideLength.innerHTML = cart.length;
}


function clearProducts() {
    productContainer.innerHTML = ""
}

function renderProducts(array, title) {
    clearProducts();
    categoryTitle.innerText = title;

    array.forEach((product, index) => {
        var productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
    <div class="product-image">
        <img src="${product.img}" alt="${product.name}">
    </div>
    <div class="product-info">
        <h3 class="product-title">${product.name}</h3>
        <p class="product-desc">${product.desc}</p>
        <div class="product-price">${product.price}/-</div>
        <button class="buy-now-btn" data-index="${index}">Buy Now</button>
    </div>
`;


        productContainer.appendChild(productCard);
    });

}
// Event delegation for Buy Now buttons
productContainer.addEventListener('click', (e) => {
    if (e.target.classList.contains('buy-now-btn')) {
        const index = e.target.dataset.index;
        const category = categoryTitle.innerText;

        let productArray;
        if (category === "Men") productArray = menCatlougeArray;
        if (category === "Women") productArray = womenCatlougeArray;
        if (category === "Kids") productArray = kidsCatlougeArray;

        const product = productArray[index];

        // Check if product already exists in cart
        let cartItem = cart.find(item => item.product.name === product.name);

        if (cartItem) {
            // Product already in cart, increment quantity
            cartItem.quantity += 1;
        } else {
            // New product, add to cart with quantity 1
            cart.push({ product: product, quantity: 1 });
        }

        renderCartItems();
        totalLengthCart();
        calculateTotal();
    }
});

// Render cart items
function renderCartItems() {
    cartListing.innerHTML = ""; // clear previous
    cart.forEach(item => {
        const cartItem = document.createElement('div');
        cartItem.classList.add('cart-item');
        cartItem.innerHTML = `
            <div class="product-img">
                <img src="${item.product.img}" alt="">
            </div>
            <div class="right">
                <div class="productName">
                    <div class="name">${item.product.name}</div>
                    <div class="quantity">${item.quantity}</div>
                </div>
                <div class="price-row">
                    <p class="price">${item.product.price}</p>
                    <div class="qty-actions">
                        <button class="decrease">-</button>
                        <button class="increase">+</button>
                    </div>
                </div>
            </div>`;
        cartListing.appendChild(cartItem);

    });
}

function calculateTotal() {
    let total = 0;

    cart.forEach(item => {
        total += item.product.price * item.quantity;
    });

    // Add shipping only if there are items in the cart
    const shipping = total > 0 ? 150 : 0;
    totalAmount.innerText = total + shipping;
}



cartListing.addEventListener('click', (e) => {
    const itemName = e.target.closest('.cart-item')?.querySelector('.name')?.innerText;
    if (!itemName) return;

    let cartItem = cart.find(item => item.product.name === itemName);

    if (e.target.classList.contains('increase')) {
        cartItem.quantity += 1;
        renderCartItems();
        totalLengthCart();
        calculateTotal();
    }

    if (e.target.classList.contains('decrease')) {
        cartItem.quantity -= 1;
        if (cartItem.quantity <= 0) {
            cart = cart.filter(item => item.product.name !== itemName);
        }
        renderCartItems();
        totalLengthCart();
        calculateTotal();
    }
});


menCatlouge.addEventListener('click', () => {
    renderProducts(menCatlougeArray, "Men")
})
womenCatlouge.addEventListener('click', () => {
    renderProducts(womenCatlougeArray, "Women")
})
kidsCatlouge.addEventListener('click', () => {
    renderProducts(kidsCatlougeArray, "Kids");
})


checkoutBtn.addEventListener('click', () => {
    if(cart.length === 0) return alert("Your cart is empty!");
    localStorage.setItem('cart', JSON.stringify(cart)); // save cart temporarily
    window.location.href = "checkout.html"; // redirect to order summary page
});
