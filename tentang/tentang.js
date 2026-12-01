// ==========================================
// HALAMAN TENTANG KAMI
// ==========================================

const $ = id => document.getElementById(id);

// ---------- Menu mobile ----------
const mobileMenu = $("mobile-menu");
const mobileMenuBtn = $("mobile-menu-btn");
const iconMenu = $("icon-menu");
const iconClose = $("icon-close");

function tutupMenuMobile() {
    mobileMenu.classList.add("hidden");
    iconMenu.classList.remove("hidden");
    iconClose.classList.add("hidden");
}

mobileMenuBtn.addEventListener("click", () => {
    const tertutup = mobileMenu.classList.toggle("hidden");
    iconMenu.classList.toggle("hidden", !tertutup);
    iconClose.classList.toggle("hidden", tertutup);
});

document.querySelectorAll(".mobile-link").forEach(link => {
    link.addEventListener("click", tutupMenuMobile);
});

// ---------- Bantuan aksesibilitas ----------
const stateAkses = {
    dyslexic: false,
    largeText: false,
    brightness: false
};

function toggleAksesibilitas(fitur) {
    stateAkses[fitur] = !stateAkses[fitur];

    if (fitur === "dyslexic") {
        document.body.classList.toggle("mode-dyslexic", stateAkses.dyslexic);
        $("status-dyslexic").textContent = stateAkses.dyslexic ? "Aktif" : "Mati";
    }

    if (fitur === "largeText") {
        document.body.classList.toggle("mode-large-text", stateAkses.largeText);
        $("status-textsize").textContent = stateAkses.largeText ? "Aktif" : "Normal";
    }

    if (fitur === "brightness") {
        document.body.classList.toggle("mode-brightness", stateAkses.brightness);
        $("status-brightness").textContent = stateAkses.brightness ? "Terang" : "Normal";
    }

    const tombol = {
        dyslexic: "btn-toggle-dyslexic",
        largeText: "btn-toggle-textsize",
        brightness: "btn-toggle-brightness"
    };

    $(tombol[fitur]).classList.toggle("active", stateAkses[fitur]);
}