document.addEventListener('DOMContentLoaded', () => {

    // Dora AI Tilt Effect
    const tiltElements = document.querySelectorAll('.dora-ai-tilt');

    tiltElements.forEach(element => {
        element.addEventListener('mousemove', (e) => {
            const { left, top, width, height } = element.getBoundingClientRect();
            const x = e.clientX - left;
            const y = e.clientY - top;

            const rotateX = (y - height / 2) / (height / 2) * -10; // Max rotation 10deg
            const rotateY = (x - width / 2) / (width / 2) * 10;   // Max rotation 10deg

            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;

            // Set CSS variables for the new shine effect
            element.style.setProperty('--mouse-x', `${x}px`);
            element.style.setProperty('--mouse-y', `${y}px`);
        });

        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    });

    // Scroll Reveal Animation
    const scrollElements = document.querySelectorAll('.scroll-reveal');

    const elementInView = (el, dividend = 1) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (window.innerHeight || document.documentElement.clientHeight) / dividend
        );
    };

    const displayScrollElement = (element) => {
        element.classList.add('is-visible');
    };

    const hideScrollElement = (element) => {
        element.classList.remove('is-visible');
    };

    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el, 1.25)) {
                displayScrollElement(el);
            } else {
                // Optional: hide element when it's out of view
                // hideScrollElement(el); 
            }
        });
    };

    window.addEventListener('scroll', handleScrollAnimation);
    // Trigger once on load
    handleScrollAnimation();

    // Interactive 3D Cube
    const interactiveCube = document.querySelector('.scene .cube');

    if (interactiveCube) {
        window.addEventListener('mousemove', (e) => {
            // Normalize mouse position from -1 to 1 for both X and Y
            const mouseX = (e.clientX / window.innerWidth) * 2 - 1;
            const mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

            // Define the maximum rotation angle
            const maxRotation = 45; // degrees

            const rotateX = mouseY * maxRotation;
            const rotateY = mouseX * maxRotation;

            // Apply the rotation to the cube
            interactiveCube.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        // Reset the cube's rotation when the mouse leaves the window
        document.body.addEventListener('mouseleave', () => {
            interactiveCube.style.transform = `rotateX(0deg) rotateY(0deg)`;
        });
    }

  // HAMBURGER MENU TOGGLE
const hamburger = document.querySelector(".hamburger-menu");
const nav = document.querySelector(".main-nav");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
  });
}

/* SCROLL REVEAL */
const reveals = document.querySelectorAll(".scroll-reveal");

const revealOnScroll = () => {
  reveals.forEach(el => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 100) {
      el.classList.add("is-visible");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();

/* ADD TO CART */
document.querySelectorAll(".add-to-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = btn.dataset.price;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push({ name, price, qty: 1 });

    localStorage.setItem("cart", JSON.stringify(cart));
    alert(name + " added to cart");
  });
});


    // Magnetic Elements Effect
    const magneticElements = document.querySelectorAll('.main-nav a, .logo');

    magneticElements.forEach(elem => {
        elem.addEventListener('mousemove', function(e) {
            const { left, top, width, height } = this.getBoundingClientRect();
            const x = e.clientX - (left + width / 2);
            const y = e.clientY - (top + height / 2);

            // The '0.2' is the strength of the magnetic pull. You can adjust this.
            const moveX = x * 0.2;
            const moveY = y * 0.2;

            this.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        elem.addEventListener('mouseleave', function(e) {
            this.style.transform = 'translate(0px, 0px)';
        });
    });

    // Custom Cursor Effect
    const mainCursor = document.querySelector('.custom-cursor');
    const cursorContainer = document.querySelector('.cursor-container');
    const interactiveElements = document.querySelectorAll('a, .btn, .dora-ai-tilt, .feature-icon');
    const dots = [];
    const numDots = 8; // Number of trailing dots

    if (mainCursor && cursorContainer) {
        // Create and append dots for the trail
        for (let i = 0; i < numDots; i++) {
            const dot = document.createElement('div');
            dot.classList.add('cursor-dot');
            cursorContainer.appendChild(dot);
            dots.push({
                elem: dot,
                x: 0,
                y: 0
            });
        }

        window.addEventListener('mousemove', e => {
            mainCursor.style.top = `${e.clientY}px`;
            mainCursor.style.left = `${e.clientX}px`;
        });

        interactiveElements.forEach(elem => {
            elem.addEventListener('mouseenter', () => {
                mainCursor.classList.add('cursor-grow');
            });
            elem.addEventListener('mouseleave', () => {
                mainCursor.classList.remove('cursor-grow');
            });
        });

        // Animate the trailing dots
        function animateDots() {
            let x = parseFloat(mainCursor.style.left);
            let y = parseFloat(mainCursor.style.top);

            dots.forEach((dot, index) => {
                const nextDot = dots[index + 1] || { x: x, y: y };
                dot.x += (nextDot.x - dot.x) * 0.5;
                dot.y += (nextDot.y - dot.y) * 0.5;
                const size = (numDots - index) / numDots * 8; // Dots get smaller
                dot.elem.style.cssText = `top: ${dot.y}px; left: ${dot.x}px; width: ${size}px; height: ${size}px;`;
            });

            requestAnimationFrame(animateDots);
        }
        animateDots();
    }

    // Product Search and Filtering
    const searchInput = document.getElementById('searchInput');
    const priceRange = document.getElementById('priceRange');
    const priceValue = document.getElementById('priceValue');
    const productCards = document.querySelectorAll('.product-card');

    function filterProducts() {
        const searchValue = searchInput.value.toLowerCase();
        const price = parseInt(priceRange.value);

        // Update the price value display
        if (priceValue) {
            priceValue.textContent = `₹${price.toLocaleString()}`;
        }

        productCards.forEach(card => {
            const productName = card.querySelector('h3').textContent.toLowerCase();
            const productPriceText = card.querySelector('.product-card-price').textContent;
            const productPrice = parseInt(productPriceText.replace(/[^0-9]/g, ''));

            const nameMatch = productName.includes(searchValue);
            const priceMatch = productPrice <= price;

            if (nameMatch && priceMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    }

    if (searchInput && priceRange) {
        searchInput.addEventListener('input', filterProducts);
        priceRange.addEventListener('input', filterProducts);
        // Initial filter on page load
        filterProducts();
    }
});
// Get cart from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ADD TO CART
document.querySelectorAll(".add-to-cart").forEach(btn=>{
    btn.addEventListener("click",()=>{
        let name = btn.dataset.name;
        let price = parseInt(btn.dataset.price);

        let item = cart.find(p => p.name === name);

        if(item){
            item.qty += 1;
        }else{
            cart.push({name, price, qty:1});
        }

        localStorage.setItem("cart", JSON.stringify(cart));
        alert("Added to cart ✅");
    });
});

// LOAD CART PAGE
function loadCart(){
    let cartItems = document.getElementById("cart-items");
    if(!cartItems) return;

    cartItems.innerHTML="";
    let total = 0;

    if(cart.length === 0){
        cartItems.innerHTML = `<div class="empty-cart">Your cart is empty 🛒</div>`;
        return;
    }

    cart.forEach((item,index)=>{
        total += item.price * item.qty;

        cartItems.innerHTML += `
        <div class="cart-item">
            <div>
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
            </div>

            <div class="qty-controls">
                <button onclick="changeQty(${index},-1)">-</button>
                <span>${item.qty}</span>
                <button onclick="changeQty(${index},1)">+</button>
                <button onclick="removeItem(${index})">❌</button>
            </div>
        </div>`;
    });

    document.getElementById("total-price").innerText = total;
}

function changeQty(index,change){
    cart[index].qty += change;
    if(cart[index].qty <= 0){
        cart.splice(index,1);
    }
    localStorage.setItem("cart",JSON.stringify(cart));
    loadCart();
}

function removeItem(index){
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    loadCart();
}

loadCart();

/* DORA AI TILT EFFECT */
document.querySelectorAll(".dora-ai-tilt").forEach(card => {
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform =
      `perspective(1000px)
       rotateX(${rotateX}deg)
       rotateY(${rotateY}deg)
       scale(1.05)`;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform =
      "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)";
  });
});
// Hamburger menu toggle
const hamburger=document.querySelector('.hamburger-menu');
const nav=document.querySelector('.top-header nav');
hamburger.addEventListener('click',()=>nav.classList.toggle('active'));

// Scroll reveal
const srItems=document.querySelectorAll('.scroll-reveal');
const reveal=()=>{
  srItems.forEach(item=>{
    const top=item.getBoundingClientRect().top;
    if(top<window.innerHeight-100)item.classList.add('is-visible');
  });
};
window.addEventListener('scroll',reveal);
reveal();

// Modal function (already in HTML)
const revealElements = document.querySelectorAll('.scroll-reveal');
revealElements.forEach(el => {
  el.style.opacity = 0;
  window.addEventListener('scroll', () => {
    const top = el.getBoundingClientRect().top;
    if(top < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = 'translateY(0)';
      el.style.transition = 'all 1s ease';
    }
  });
});
/* ===== REAL 3D IMAGE ROTATION ===== */
const lambo = document.querySelector(".lambo-3d");

document.addEventListener("mousemove", (e) => {
  const x = (window.innerWidth / 2 - e.pageX) / 25;
  const y = (window.innerHeight / 2 - e.pageY) / 25;

  lambo.style.transform = `
    rotateY(${x}deg)
    rotateX(${y}deg)
    translateZ(40px)
  `;
});
window.addEventListener("load", () => {
  document.body.classList.add("loaded");

  const intro = document.getElementById("intro");
  if (intro) {
    setTimeout(() => {
      intro.remove();   // 🔥 COMPLETELY REMOVE
    }, 4500);
  }
});
