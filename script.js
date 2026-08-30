(function () {
    "use strict";

    var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /* ============================================
       ① レシートの「印刷」演出
       ページ読み込み時、ヒーロー内の各行を上から順に
       少しずつ時間差で表示し、レシートが印字されていく
       ように見せる。
       ============================================ */
    function printReceiptLines() {
        var lines = document.querySelectorAll(".receipt-line");
        if (prefersReducedMotion) {
            lines.forEach(function (el) { el.classList.add("printed"); });
            return;
        }
        lines.forEach(function (el, i) {
            setTimeout(function () {
                el.classList.add("printed");
            }, 90 * i + 120);
        });
    }

    /* ============================================
       ② スクロールで要素を出現させる
       ============================================ */
    function setupScrollReveal() {
        var targets = document.querySelectorAll(".reveal");
        if (!("IntersectionObserver" in window) || prefersReducedMotion) {
            targets.forEach(function (el) { el.classList.add("in-view"); });
            return;
        }
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("in-view");
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

        targets.forEach(function (el) { observer.observe(el); });
    }

    /* ============================================
       ③ ヘッダーのスクロール追従シャドウ
       ============================================ */
    function setupHeaderShadow() {
        var header = document.getElementById("site-header");
        if (!header) return;
        var ticking = false;

        function update() {
            if (window.scrollY > 8) {
                header.classList.add("scrolled");
            } else {
                header.classList.remove("scrolled");
            }
            ticking = false;
        }

        window.addEventListener("scroll", function () {
            if (!ticking) {
                requestAnimationFrame(update);
                ticking = true;
            }
        });
        update();
    }

    document.addEventListener("DOMContentLoaded", function () {
        printReceiptLines();
        setupScrollReveal();
        setupHeaderShadow();
    });
})();
