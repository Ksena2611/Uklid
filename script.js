document.addEventListener('DOMContentLoaded', () => {
    
    // Pomocná funkce pro výběr elementu podle ID
    const $ = (id) => document.getElementById(id);

    // ====================== ELEMENTY ROZHRANÍ ======================
    const hamburger = $('hamburger');
    const mobileMenu = $('mobile-menu');
    const hamburgerIcon = hamburger ? hamburger.querySelector('i') : null;

    const openChatBtn = $('openChat');
    const chat = $('chat');
    const closeChat = $('closeChat');

    const orderModal = $('orderModal');
    const openOrderBtn = $('bannerOrderBtn');
    const closeOrderBtn = document.querySelector('.close-modal');

    const calcModal = $('modal');
    const openCalc = $('openCalc');
    const closeCalc = $('closeCalc');
    const calcBtn = $('calcBtn');

    const orderForm = $('orderForm');
    const sendBtn = orderForm ? orderForm.querySelector('.submit-btn') : null;

    // --- INICIALIZACE EMAILJS (Z PORTFOLIA) ---
    const publicKey = "J2_HL9nulOyt7bZvy";
    if (typeof emailjs !== 'undefined') {
        emailjs.init({ publicKey });
    }

    // ====================== MOBILNÍ HAMBURGER MENU ======================
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', () => {
            const isOpen = mobileMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
            hamburger.setAttribute('aria-expanded', isOpen);

            if (hamburgerIcon) {
                if (isOpen) {
                    hamburgerIcon.classList.remove('fa-bars');
                    hamburgerIcon.classList.add('fa-times');
                } else {
                    hamburgerIcon.classList.remove('fa-times');
                    hamburgerIcon.classList.add('fa-bars');
                }
            }
            document.body.style.overflow = isOpen ? 'hidden' : '';
        });

        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');

                if (hamburgerIcon) {
                    hamburgerIcon.classList.remove('fa-times');
                    hamburgerIcon.classList.add('fa-bars');
                }
                document.body.style.overflow = '';
            });
        });
    }

    // ====================== INTERAKTIVNÍ ONLINE CHAT ======================
    let chatStep = 0;
    const messages = $('messages');
    const optionsDiv = $('options');

    function bot(text) {
        if (!messages) return;
        const el = document.createElement('div');
        el.className = 'msg bot';
        el.textContent = text;
        messages.appendChild(el);
        messages.scrollTop = messages.scrollHeight;
    }

    function user(text) {
        if (!messages) return;
        const el = document.createElement('div');
        el.className = 'msg user';
        el.textContent = text;
        messages.appendChild(el);
        messages.scrollTop = messages.scrollHeight;
    }

    function showOptions(arr) {
        if (!optionsDiv) return;
        optionsDiv.innerHTML = '';
        arr.forEach(t => {
            const btn = document.createElement('button');
            btn.textContent = t;
            btn.addEventListener('click', () => {
                user(t);
                stepChat(t);
            });
            optionsDiv.appendChild(btn);
        });
    }

    function stepChat(text) {
        if (chatStep === 1) {
            bot("Jak velký je prostor?");
            showOptions(["Do 50 m²", "50–100 m²", "100+ m²"]);
            chatStep = 2;
        } else if (chatStep === 2) {
            bot("Chcete orientační cenu?");
            showOptions(["Ano", "Ne"]);
            chatStep = 3;
        } else if (chatStep === 3) {
            if (text === "Ano") {
                bot("Orientační cena: 800–1500 Kč");
                showOptions(["Objednat úklid", "OK"]);
            } else {
                bot("Dobře, můžete se zeptat na cokoli.");
            }
            chatStep = 4;
        } else if (chatStep === 4) {
            bot("Děkujeme za zájem! Budeme vás kontaktovat.");
            showOptions([]);
            chatStep = 0;
        }
    }

    if (openChatBtn && chat && closeChat) {
        openChatBtn.addEventListener('click', () => {
            chat.classList.add('active');
            if (messages.children.length === 0) {
                bot("Dobrý den! Jak mohu pomoci s úklidem?");
                showOptions(["Úklid bytu", "Úklid domu", "Úklid kanceláře"]);
                chatStep = 1;
            }
        });
        closeChat.addEventListener('click', () => chat.classList.remove('active'));
    }

    // ====================== SPRÁVA MODÁLNÍCH OKEN ======================
    if (openOrderBtn && orderModal) {
        openOrderBtn.addEventListener('click', () => {
            orderModal.classList.add('active');
            if (orderForm) orderForm.reset();
        });
    }
    if (closeOrderBtn && orderModal) {
        closeOrderBtn.addEventListener('click', () => orderModal.classList.remove('active'));
    }

    if (openCalc && calcModal) {
        openCalc.addEventListener('click', () => calcModal.classList.add('active'));
    }
    if (closeCalc && calcModal) {
        closeCalc.addEventListener('click', () => calcModal.classList.remove('active'));
    }

    window.addEventListener('click', (e) => {
        if (e.target === calcModal) calcModal.classList.remove('active');
        if (e.target === orderModal) orderModal.classList.remove('active');
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === "Escape") {
            calcModal?.classList.remove('active');
            orderModal?.classList.remove('active');
            chat?.classList.remove('active');
        }
    });

    // ====================== KALKULAČKA CENY ÚKLIDU ======================
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const area = Number($('area')?.value) || 0;
            const type = Number($('cleanType')?.value) || 1;
            const term = Number($('term')?.value) || 1;
            
            let total = area * 20 * type * term;
            if ($('windows')?.checked) total += 300;
            if ($('kitchen')?.checked) total += 400;

            const result = $('result');
            if (result) {
                result.textContent = `Celková cena: ${Math.round(total)} Kč`;
                result.style.color = '#2ecc71';
            }
        });
    }

    // ====================== ODESLÁNÍ FORMULÁŘE PŘES EMAILJS (JAKO V PORTFOLIU) ======================
    if (orderForm && orderModal) {
        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (typeof emailjs === 'undefined') {
                alert('EmailJS není načten. Zkontrolujte prosím připojení v index.html.');
                return;
            }

            const firstName = $('firstName')?.value.trim();
            const lastName = $('lastName')?.value.trim();
            const phone = $('phone')?.value.trim();

            if (!firstName || !lastName || !phone) {
                alert("Prosím vyplňte všechny povinné údaje.");
                return;
            }

            // Změna stavu tlačítka z vašeho portfolia
            const originalText = sendBtn ? sendBtn.innerHTML : 'Odeslat objednávku';
            if (sendBtn) {
                sendBtn.innerHTML = 'Odesílám...';
                sendBtn.disabled = true;
            }

            // Příprava parametrů pro vaši EmailJS šablonu
            // Ujistěte se, že proměnné {{name}}, {{phone}} a {{time}} souhlasí s nastavením v EmailJS administraci
            const templateParams = {
                name: `${firstName} ${lastName}`,
                phone: phone,
                time: new Date().toLocaleString('cs-CZ')
            };

            // Přímé odeslání na EmailJS servery
            emailjs.send('service_5blf9q6', 'template_n0dc9q5', templateParams)
                .then(() => {
                    alert('✅ Zpráva byla úspěšně odeslána!');
                    orderModal.classList.remove('active');
                    orderForm.reset();
                })
                .catch((error) => {
                    console.error('EmailJS Chyba:', error);
                    alert('❌ Chyba při odesílání. Zkuste to prosím později.');
                })
                .finally(() => {
                    // Návrat tlačítka do původního stavu
                    if (sendBtn) {
                        sendBtn.innerHTML = originalText;
                        sendBtn.disabled = false;
                    }
                });
        });
    }
});