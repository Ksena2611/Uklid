Webové rozhraní pro úklidovou službu

Tento projekt obsahuje logiku JavaScriptu pro webové stránky úklidové společnosti. Skript zajišťuje interaktivitu uživatelského rozhraní, fungování chatbota, výpočet ceny úklidu a odesílání objednávek prostřednictvím služby EmailJS.
🚀 Hlavní funkce

    Mobilní menu (Hamburger): Responzivní navigace pro mobilní zařízení včetně animace ikon a zablokování posouvání stránky při otevřeném menu.

    Interaktivní chatbot: Automatizovaná konverzace, která provede uživatele procesem (výběr typu úklidu, velikost prostoru, orientační cena).

    Správa modálních oken: Snadné otevírání a zavírání oken (objednávkový formulář, kalkulačka) pomocí tlačítek, klávesy Escape nebo kliknutím mimo okno.

    Kalkulačka úklidu: Dynamický výpočet ceny na základě plochy, typu úklidu, termínu a volitelných příplatkových služeb (mytí oken, kuchyně).

    Integrace EmailJS: Přímé odesílání objednávkových formulářů na e-mail bez nutnosti vlastního backendu.

🛠 Technologie

    JavaScript (ES6+): Logika DOM manipulace a obsluha událostí.

    EmailJS API: Zajišťuje odesílání e-mailů přímo z prohlížeče.

⚙️ Nastavení a instalace

    EmailJS:

        Ujistěte se, že máte v index.html načtenou knihovnu EmailJS.

        V JavaScriptu zkontrolujte správnost údajů:

            publicKey: Váš veřejný klíč.

            service_5blf9q6: ID vašeho e-mailového servisu.

            template_n0dc9q5: ID vaší e-mailové šablony.

    Struktura HTML:

        Skript předpokládá existenci elementů s konkrétními ID (např. orderForm, calcBtn, openChat atd.). Ujistěte se, že ID v HTML odpovídají těm v kódu.

📋 Struktura kódu

    DOMContentLoaded: Inicializace veškerých posluchačů událostí po načtení stránky.

    Funkce chatu: bot(), user(), showOptions() a stepChat() spravují stav konverzace a dynamické vykreslování tlačítek.

    Logika kalkulačky: Provádí matematické operace s hodnotami z formulářových polí (area, cleanType, term).

    Odesílání formuláře: Obsahuje validaci polí (jméno, telefon), změnu stavu tlačítka ("Odesílám...") a ošetření chybových stavů při komunikaci s API.