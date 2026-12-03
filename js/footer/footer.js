/* =========================================================
   Stepwise English — footer.js
   Ishlatish:
     1) <link rel="stylesheet" href="footer.css">
     2) <div id="site-footer"></div>   (sahifa oxirida)
     3) <script src="footer.js" defer></script>
   Havolalar va matnlar pastdagi FOOTER_CONFIG da boshqariladi.
   ========================================================= */
(function () {
    "use strict";

    /* ---------- 1. SOZLAMALAR (faqat shu yerni tahrirlang) ---------- */
    var FOOTER_CONFIG = {
        mountId: "site-footer",
        brand: {
            name: "Stepwise",
            href: "index.html",
            mission:
                "A1 dan B2/C1 gacha mustaqil ingliz tilini bosqichma-bosqich o‘rganing: so‘z, grammatika, o‘qish va tinglash — bitta joyda.",
        },
        voice: {
            title: "Ovoz va talaffuz",
            lines: [
                "<strong>Tinglash:</strong> mashqlarni britancha ovozlar (Daniel, Oliver) bilan bajarish mumkin.",
                "<strong>Gapirish:</strong> o‘z nutqingizda esa amerikancha talaffuzga e’tibor qarating. Ikkalasini aralashtirmasdan, bittasini tanlab mashq qiling.",
            ],
        },
        levels: [
            { label: "A1", href: "a1.html" },
            { label: "A2", href: "a2.html" },
            { label: "B1", href: "b1.html" },
            { label: "B2/C1", href: "b2-c1.html" },
        ],
        modules: [
            { label: "Vocabulary", href: "vocabulary.html" },
            { label: "Grammar", href: "grammar.html" },
            { label: "Reading", href: "reading.html" },
            { label: "Listening", href: "listening.html" },
            { label: "Placement Test", href: "placement-test.html" },
            { label: "AI Speaking", href: "ai-speaking.html" },
        ],
        practice: [
            {
                label: "Qoralama / Error Log",
                href: "error-log.html",
                desc: "Xatolarni yozing va tahlil qiling",
            },
            {
                label: "Shadowing",
                href: "shadowing.html",
                desc: "Eshitib, ketma-ket takrorlang",
            },
            {
                label: "Eshitish mashqlari",
                href: "listening-practice.html",
                desc: "Qisqa audio topshiriqlar",
            },
        ],
        guides: [
            {
                label: "Lug‘at",
                href: "dictionary.html",
                desc: "Mustaqil o‘quvchilar uchun",
            },
            {
                label: "O‘z-o‘zini o‘qitish qo‘llanmasi",
                href: "self-study-guide.html",
                desc: "Reja, odat va muntazamlik",
            },
        ],
        bottom: {
            copyright: "Stepwise",
            links: [
                { label: "GitHub", href: "https://github.com/", external: true },
                { label: "Loyiha haqida", href: "about.html" },
            ],
        },
    };

    /* ---------- 2. YORDAMCHI FUNKSIYALAR ---------- */
    function esc(str) {
        return String(str)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function normalizePath(path) {
        var p = path.split("#")[0].split("?")[0];
        p = p.replace(/\/index\.html?$/i, "/").replace(/\.html?$/i, "");
        if (p.length > 1) p = p.replace(/\/$/, "");
        return p || "/";
    }

    function isExternal(href) {
        return /^https?:\/\//i.test(href) && href.indexOf(location.origin) !== 0;
    }

    function link(item, cls) {
        var external = item.external || isExternal(item.href);
        var attrs = external ? ' target="_blank" rel="noopener noreferrer"' : "";
        var desc = item.desc
            ? '<span class="sw-footer__link-desc">' + esc(item.desc) + "</span>"
            : "";
        return (
            '<a class="' + cls + '" href="' + esc(item.href) + '"' + attrs + ">" +
            esc(item.label) + desc + "</a>"
        );
    }

    function listOf(items) {
        return (
            '<ul class="sw-footer__list">' +
            items.map(function (i) { return "<li>" + link(i, "sw-footer__link") + "</li>"; }).join("") +
            "</ul>"
        );
    }

    var ICON_LOGO =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h5v-5h5V9h6"/></svg>';
    var ICON_UP =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg>';
    var ICON_SHUFFLE =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/></svg>';

    /* ---------- 3. SHABLON ---------- */
    function renderFooter(cfg) {
        var c = cfg || FOOTER_CONFIG;
        var year = new Date().getFullYear();

        var levels = c.levels
            .map(function (l) {
                return "<li>" + link(l, "sw-footer__level") + "</li>";
            })
            .join("");

        var voice = c.voice.lines
            .map(function (t) { return "<p>" + t + "</p>"; })
            .join("");

        var bottomLinks = c.bottom.links
            .map(function (l) {
                var ext = l.external ? ' target="_blank" rel="noopener noreferrer"' : "";
                return '<li><a href="' + esc(l.href) + '"' + ext + ">" + esc(l.label) + "</a></li>";
            })
            .join("");

        return (
            '<footer class="sw-footer" role="contentinfo">' +
            '<div class="sw-footer__inner">' +

            /* 1. Chap: brend + ovoz */
            '<section class="sw-footer__col sw-footer__col--brand" aria-labelledby="sw-f-brand">' +
            '<a class="sw-footer__logo" id="sw-f-brand" href="' + esc(c.brand.href) + '" aria-label="' + esc(c.brand.name) + ' — bosh sahifa">' +
            '<span class="sw-footer__logo-mark">' + ICON_LOGO + "</span>" +
            esc(c.brand.name) +
            "</a>" +
            '<p class="sw-footer__mission">' + esc(c.brand.mission) + "</p>" +
            '<div class="sw-footer__voice">' +
            '<h2 class="sw-footer__voice-title">' + esc(c.voice.title) + "</h2>" +
            voice +
            "</div>" +
            "</section>" +

            /* 2. O'rta: o'quv yo'nalishlari */
            '<nav class="sw-footer__col" aria-label="Footer navigation: o‘quv yo‘nalishlari">' +
            '<h2 class="sw-footer__heading">O‘quv yo‘nalishlari</h2>' +
            '<h3 class="sw-footer__subheading">Darajalar</h3>' +
            '<ul class="sw-footer__levels">' + levels + "</ul>" +
            '<h3 class="sw-footer__subheading">Modullar</h3>' +
            listOf(c.modules) +
            "</nav>" +

            /* 3. O'ng: amaliyot va qo'llanmalar */
            '<nav class="sw-footer__col" aria-label="Footer navigation: amaliyot va qo‘llanmalar">' +
            '<h2 class="sw-footer__heading">Amaliyot va qo‘llanmalar</h2>' +
            '<h3 class="sw-footer__subheading">Amaliyot</h3>' +
            listOf(c.practice) +
            '<h3 class="sw-footer__subheading">Qo‘llanmalar</h3>' +
            listOf(c.guides) +
            '<div class="sw-footer__random">' +
            '<button type="button" class="sw-footer__btn sw-footer__btn--ghost" data-footer-random>' +
            ICON_SHUFFLE + "Tasodifiy bo‘lim" +
            "</button>" +
            '<p class="sw-footer__random-result" data-footer-random-result aria-live="polite"></p>' +
            "</div>" +
            "</nav>" +

            "</div>" +

            /* 4. Pastki qator */
            '<div class="sw-footer__bar">' +
            '<div class="sw-footer__bar-inner">' +
            "<span>© " + year + " " + esc(c.bottom.copyright) + "</span>" +
            '<ul class="sw-footer__bar-links">' + bottomLinks + "</ul>" +
            '<button type="button" class="sw-footer__btn sw-footer__btn--ghost" data-footer-top>' +
            ICON_UP + "Yuqoriga qaytish" +
            "</button>" +
            "</div>" +
            "</div>" +
            "</footer>"
        );
    }

    /* ---------- 4. INTERAKTIVLIK ---------- */
    function markCurrentPage(root) {
        var here = normalizePath(location.pathname);
        var links = root.querySelectorAll("a[href]");
        for (var i = 0; i < links.length; i++) {
            var a = links[i];
            if (a.target === "_blank") continue;
            var url;
            try { url = new URL(a.getAttribute("href"), location.href); } catch (e) { continue; }
            if (url.origin !== location.origin) continue;
            if (normalizePath(url.pathname) === here) {
                a.setAttribute("aria-current", "page");
            } else {
                a.removeAttribute("aria-current");
            }
        }
    }

    function bindRandom(root, cfg) {
        var btn = root.querySelector("[data-footer-random]");
        var out = root.querySelector("[data-footer-random-result]");
        if (!btn || !out) return;

        var pool = cfg.levels.concat(cfg.modules);
        var last = -1;

        btn.addEventListener("click", function () {
            var idx;
            do { idx = Math.floor(Math.random() * pool.length); }
            while (pool.length > 1 && idx === last);
            last = idx;

            var item = pool[idx];
            var kind = cfg.levels.indexOf(item) > -1 ? "Daraja" : "Modul";
            out.innerHTML =
                kind + ": <a href=\"" + esc(item.href) + "\">" + esc(item.label) + "</a> — ochish";
        });
    }

    function bindBackToTop(root) {
        var btn = root.querySelector("[data-footer-top]");
        if (!btn) return;

        btn.addEventListener("click", function () {
            var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

            // Klaviatura foydalanuvchisi uchun fokusni sahifa boshiga ko'chirish
            var target = document.querySelector("a, button, [tabindex]");
            if (target && target.focus) {
                try { target.focus({ preventScroll: true }); } catch (e) { target.focus(); }
            }
        });
    }

    /* ---------- 5. ISHGA TUSHIRISH ---------- */
    function mountFooter(cfg) {
        var c = cfg || FOOTER_CONFIG;
        var host = document.getElementById(c.mountId);
        if (!host) {
            host = document.createElement("div");
            host.id = c.mountId;
            document.body.appendChild(host);
        }
        host.innerHTML = renderFooter(c);
        markCurrentPage(host);
        bindRandom(host, c);
        bindBackToTop(host);
    }

    // Tashqaridan ham chaqirish mumkin: StepwiseFooter.mount({...})
    window.StepwiseFooter = { render: renderFooter, mount: mountFooter, config: FOOTER_CONFIG };

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", function () { mountFooter(); });
    } else {
        mountFooter();
    }
})();
