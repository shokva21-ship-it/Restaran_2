
const $ = id => document.getElementById(id);

const drawer = $("tastingDrawer");
const backdrop = $("drawerBackdrop");
const modal = $("resModalBackdrop");
const items = [];

function openModal() {
    modal.classList.add("active");
    $("resDate").value = $("qDate").value;
    $("resGuests").value = $("qGuests").value;
    $("resTime").value = $("qTime").value;
    $("resZone").value = $("qZone").value;
}

function closeModal() {
    modal.classList.remove("active");
}

function openDrawer() {
    drawer.classList.add("active");
    backdrop.classList.add("active");
}

function closeDrawer() {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
}

["openResModalBtn", "footerResBtn", "quickReserveFeature", "drawerBookBtn"].forEach(id =>
    $(id).addEventListener("click", () => {
        closeDrawer();
        openModal();
    })
);

$("closeModalBtn").onclick = closeModal;
$("doneTicketBtn").onclick = closeModal;
$("openDrawerBtn").onclick = openDrawer;
$("closeDrawerBtn").onclick = closeDrawer;
backdrop.onclick = closeDrawer;

$("hamburgerBtn").onclick = () => {
    $("navLinks").classList.toggle("active");
};

$("navLinks").querySelectorAll("a").forEach(link =>
    link.onclick = () => $("navLinks").classList.remove("active")
);

document.querySelectorAll(".add-btn, .add-tasting-btn").forEach(btn => {
    btn.onclick = () => {
        items.push({
            name: btn.dataset.name,
            price: Number(btn.dataset.price)
        });
        updateList();
    };
});

function updateList() {
    $("tastingCount").textContent = items.length;
    $("drawerItems").innerHTML = items.map((item, i) => `
        <div class="drawer-item">
            <span>${item.name} - $${item.price}</span>
            <button onclick="removeItem(${i})">✕</button>
        </div>
    `).join("");

    $("drawerTotal").textContent = "$" +
        items.reduce((sum, item) => sum + item.price, 0);
}

function removeItem(i) {
    items.splice(i, 1);
    updateList();
}

document.querySelectorAll(".mode-btn").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".mode-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        $("alaCarteView").classList.toggle("hidden", btn.dataset.mode === "tasting");
        $("tastingView").classList.toggle("hidden", btn.dataset.mode !== "tasting");
    };
});

document.querySelectorAll(".cat-tab").forEach(btn => {
    btn.onclick = () => {
        document.querySelectorAll(".cat-tab").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        document.querySelectorAll(".dish-card").forEach(card => {
            card.style.display =
                btn.dataset.category === "All" ||
                    card.dataset.category === btn.dataset.category ? "" : "none";
        });
    };
});

document.querySelectorAll(".exp-book").forEach(btn => {
    btn.onclick = () => {
        openModal();
        $("resZone").value = btn.dataset.zone;
    };
});

$("quickBookingForm").onsubmit = e => {
    e.preventDefault();
    openModal();
};

$("reservationForm").onsubmit = e => {
    e.preventDefault();

    const name = $("resName").value;
    $("ticketSummary").textContent =
        `${name}, ${$("resGuests").value}, ${$("resDate").value}, ${$("resTime").value}, ${$("resZone").value}`;

    $("ticketCode").textContent =
        "AUR-" + Math.floor(1000 + Math.random() * 9000);

    $("reservationForm").classList.add("hidden");
    $("confirmationTicket").classList.remove("hidden");
};

$("doneTicketBtn").addEventListener("click", () => {
    $("reservationForm").classList.remove("hidden");
    $("confirmationTicket").classList.add("hidden");
});

$("closeModalBtn").onclick = () => {
    closeModal();
    $("reservationForm").classList.remove("hidden");
    $("confirmationTicket").classList.add("hidden");
};
