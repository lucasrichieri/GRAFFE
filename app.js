/**
 * GRAFFÉ - INTERACTIVE APP LOGIC
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // MOBILE NAVIGATION & SCROLL EVENTS
    // ==========================================================================
    const header = document.getElementById('header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Header on Scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        
        // Active Nav Link based on section in view
        let current = '';
        const sections = document.querySelectorAll('section');
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 150)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').slice(1) === current) {
                link.classList.add('active');
            }
        });
    });

    // Mobile Hamburger Toggle
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close Menu when clicking navigation link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // ==========================================================================
    // COST CALCULATOR DATABASE & LOGIC
    // ==========================================================================
    
    // Product Specs DB
    const productData = {
        'cartao-visita': {
            name: "Cartão de Visita Premium",
            materials: [
                { id: "couche-300", name: "Couchê 300g (Encorpado)" },
                { id: "couche-250", name: "Couchê 250g (Padrão)" },
                { id: "reciclado-240", name: "Reciclado 240g (Ecológico)" }
            ],
            finishes: [
                { id: "none", name: "Sem Acabamento Adicional" },
                { id: "uv-total", name: "Verniz UV Total Frente" },
                { id: "spot-uv", name: "Verniz Localizado UV + Laminação Fosca" },
                { id: "cantos-arred", name: "Cantos Arredondados" }
            ],
            supportsSides: true
        },
        'flyer': {
            name: "Flyers e Panfletos",
            materials: [
                { id: "couche-150", name: "Couchê 150g (Brilho)" },
                { id: "couche-115", name: "Couchê 115g (Econômico)" },
                { id: "offset-90", name: "Sulfite/Offset 90g" }
            ],
            finishes: [
                { id: "none", name: "Sem Acabamento Adicional" },
                { id: "dobra", name: "Dobra Centralizada" },
                { id: "vinco", name: "Vinco de Dobra" }
            ],
            supportsSides: true
        },
        'banner': {
            name: "Banners em Lona",
            materials: [
                { id: "lona-440", name: "Lona 440g Fosca (Premium)" },
                { id: "lona-340", name: "Lona 340g Brilho (Padrão)" }
            ],
            finishes: [
                { id: "none", name: "Bastão de Madeira e Cordinha" },
                { id: "ilhoses", name: "Ilhoses nas Bordas (Sem Bastão)" },
                { id: "reforcado", name: "Bainha Reforçada + Ilhoses" }
            ],
            supportsSides: false
        },
        'pasta': {
            name: "Pastas Corporativas",
            materials: [
                { id: "couche-300", name: "Couchê 300g (Encorpado)" },
                { id: "supremo-350", name: "Supremo 350g (Super Resistente)" }
            ],
            finishes: [
                { id: "none", name: "Montagem Simples com Bolsa" },
                { id: "mate-bolsa", name: "Laminação Fosca (Prolan)" },
                { id: "spot-pasta", name: "Verniz Localizado UV + Laminação Fosca" }
            ],
            supportsSides: true
        },
        'caneca': {
            name: "Canecas Personalizadas",
            materials: [
                { id: "porcelana-branca", name: "Porcelana Branca 325ml" },
                { id: "porcelana-alca-cor", name: "Porcelana Interior/Alça Colorida" },
                { id: "vidro-jateado", name: "Vidro Jateado Premium" }
            ],
            finishes: [
                { id: "none", name: "Caixinha Individual Branca" },
                { id: "embalagem-presente", name: "Embalagem de Presente Decorada" }
            ],
            supportsSides: false
        }
    };

    // DOM Elements for Calculator
    const productSelect = document.getElementById('calc-product');
    const materialSelect = document.getElementById('calc-material');
    const finishSelect = document.getElementById('calc-finish');
    const sidesContainer = document.getElementById('calc-sides-container');
    const qtySlider = document.getElementById('calc-qty');
    const qtyMarksContainer = document.getElementById('qty-marks-container');
    const qtyDesc = document.getElementById('calc-qty-desc');
    
    // Summary DOM Elements
    const sumProduct = document.getElementById('sum-product');
    const sumMaterial = document.getElementById('sum-material');
    const sumSides = document.getElementById('sum-sides');
    const sumFinish = document.getElementById('sum-finish');
    const sumQty = document.getElementById('sum-qty');
    const sumTotal = document.getElementById('sum-total');
    const sendQuoteBtn = document.getElementById('calc-send-btn');
    const successToast = document.getElementById('calc-success-toast');
    const discountBadge = document.getElementById('discount-badge');

    // Populate Dynamic Options when Product changes
    function initProductOptions(productId) {
        const prod = productData[productId];
        if (!prod) return;

        // Reset Material dropdown
        materialSelect.innerHTML = '';
        prod.materials.forEach(mat => {
            const opt = document.createElement('option');
            opt.value = mat.id;
            opt.textContent = mat.name;
            materialSelect.appendChild(opt);
        });

        // Reset Finish dropdown
        finishSelect.innerHTML = '';
        prod.finishes.forEach(fin => {
            const opt = document.createElement('option');
            opt.value = fin.id;
            opt.textContent = fin.name;
            finishSelect.appendChild(opt);
        });

        // Handle Print Sides radio toggle (hide/show)
        if (prod.supportsSides) {
            sidesContainer.style.display = 'grid';
            sidesContainer.previousElementSibling.style.display = 'flex'; // label
        } else {
            sidesContainer.style.display = 'none';
            sidesContainer.previousElementSibling.style.display = 'none'; // label
        }

        // Reset slider to minimum value
        qtySlider.value = 1000;

        // Add click handlers to static slider marks
        const marks = qtyMarksContainer.querySelectorAll('span');
        marks.forEach((mark, idx) => {
            mark.style.cursor = 'pointer';
            mark.onclick = () => {
                qtySlider.value = (idx + 1) * 1000;
                calculatePrice();
            };
        });

        calculatePrice();
    }

    // Main Calculator logic
    function calculatePrice() {
        const productId = productSelect.value;
        const prod = productData[productId];
        if (!prod) return;

        const materialId = materialSelect.value;
        const finishId = finishSelect.value;
        const quantity = parseInt(qtySlider.value);
        
        // Find corresponding objects
        const material = prod.materials.find(m => m.id === materialId) || prod.materials[0];
        const finish = prod.finishes.find(f => f.id === finishId) || prod.finishes[0];

        // Print Sides Name (display only)
        let sidesName = "Personalização Padrão";
        if (prod.supportsSides) {
            const checkedRadio = document.querySelector('input[name="calc-sides"]:checked');
            const sidesValue = checkedRadio ? checkedRadio.value : "4x4";
            if (sidesValue === "4x4") {
                sidesName = "Frente e Verso Colorido (4x4)";
            } else {
                sidesName = "Apenas Frente Colorida (4x0)";
            }
        } else {
            if (productId === 'banner') sidesName = "Frente Colorida";
            if (productId === 'caneca') sidesName = "Estampa Sublimação 360°";
        }

        // ============================================
        // NEW PRICING: R$ 150,00 por milheiro
        // Desconto de 10% para >= 2000 unidades
        // ============================================
        let precoBase = (quantity / 1000) * 150;
        let hasDiscount = quantity >= 2000;
        let precoFinal = hasDiscount ? precoBase * 0.9 : precoBase;

        // Round to 2 decimal places
        precoFinal = Math.round(precoFinal * 100) / 100;

        // Update Slider description text
        qtyDesc.textContent = `Tiragem: ${quantity.toLocaleString('pt-BR')} unidades`;

        // Update Summary Panel
        sumProduct.textContent = prod.name;
        sumMaterial.textContent = material.name;
        sumSides.textContent = sidesName;
        sumFinish.textContent = finish.name;
        sumQty.textContent = `${quantity.toLocaleString('pt-BR')} unidades`;
        sumTotal.textContent = `R$ ${precoFinal.toFixed(2).replace('.', ',')}`;

        // Show/hide discount badge
        if (hasDiscount) {
            discountBadge.style.display = 'flex';
        } else {
            discountBadge.style.display = 'none';
        }

        // Set the WhatsApp URL message structure
        const descontoTexto = hasDiscount ? ' (com 10% de desconto)' : '';
        const messageText = `Olá Graffé! Fiz uma simulação de orçamento pelo site e gostaria de confirmar o seguinte pedido:

*Produto:* ${prod.name}
*Substrato:* ${material.name}
*Cores:* ${sidesName}
*Acabamento:* ${finish.name}
*Tiragem:* ${quantity.toLocaleString('pt-BR')} unidades
*Valor Estimado:* R$ ${precoFinal.toFixed(2).replace('.', ',')}${descontoTexto}

Seguem os detalhes e o arquivo para avaliação técnica.`;

        const encodedMsg = encodeURIComponent(messageText);
        sendQuoteBtn.onclick = (e) => {
            e.preventDefault();
            
            // Show toast message
            successToast.style.display = 'flex';
            setTimeout(() => {
                successToast.style.display = 'none';
            }, 3000);

            // Open WhatsApp link in new window
            const whatsappUrl = `https://api.whatsapp.com/send?phone=5511959840136&text=${encodedMsg}`;
            window.open(whatsappUrl, '_blank');
        };
    }

    // Event listeners for calculator inputs
    productSelect.addEventListener('change', (e) => {
        initProductOptions(e.target.value);
    });

    materialSelect.addEventListener('change', calculatePrice);
    finishSelect.addEventListener('change', calculatePrice);
    qtySlider.addEventListener('input', calculatePrice);
    
    // Add change listeners to print sides radio buttons
    document.querySelectorAll('input[name="calc-sides"]').forEach(radio => {
        radio.addEventListener('change', calculatePrice);
    });

    // Initialize calculator with first product
    initProductOptions('cartao-visita');

    // ==========================================================================
    // CATALOG FILTERING
    // ==========================================================================
    const tabButtons = document.querySelectorAll('.tab-btn');
    const catalogCards = document.querySelectorAll('.catalog-card');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Toggle active tab class
            tabButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            catalogCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hidden');
                } else {
                    card.classList.add('hidden');
                }
            });
        });
    });

    // ==========================================================================
    // CONNECT CATALOG SELECT TO CALCULATOR
    // ==========================================================================
    const selectProductButtons = document.querySelectorAll('.select-product-btn');

    selectProductButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetProd = button.getAttribute('data-prod');
            
            // 1. Set the dropdown selection
            productSelect.value = targetProd;
            
            // 2. Fire change events
            initProductOptions(targetProd);

            // 3. Smooth scroll to calculator
            const calcSection = document.getElementById('calculadora');
            calcSection.scrollIntoView({ behavior: 'smooth' });

            // Visual indicator: briefly highlight the summary panel
            const summaryPanel = document.getElementById('summary-panel');
            summaryPanel.style.transition = 'box-shadow 0.3s ease';
            summaryPanel.style.boxShadow = '0 0 30px rgba(0, 242, 254, 0.4)';
            setTimeout(() => {
                summaryPanel.style.boxShadow = '';
            }, 1000);
        });
    });

    // ==========================================================================
    // FAQ ACCORDION TOGGLE
    // ==========================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');

        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all open FAQs
            faqItems.forEach(otherItem => {
                otherItem.classList.remove('active');
                otherItem.querySelector('.faq-answer').style.maxHeight = null;
            });

            // If it wasn't active, open it
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // SCROLL REVEAL ANIMATION (Intersection Observer)
    // ==========================================================================
    const reveals = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Stop observing once animated
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

});
