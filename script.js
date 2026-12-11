// =========================================
// DATABASE LENGKAP MENU LE'KERZZ (SESUAI KATALOG PDF)
// =========================================
const menuData = [
  // --- TANPA PISANG: 1 TOPING ---
  { name: "POLOSAN", price: "Rp 2.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Kulit leker garing renyah original" },
  { name: "GULA", price: "Rp 2.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Leker crispy klasik taburan gula manis" },
  { name: "COKLAT", price: "Rp 3.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Leker renyah dengan isian meses/glaze coklat" },
  { name: "MILO", price: "Rp 3.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Taburan bubuk Milo melimpah" },
  { name: "KACANG", price: "Rp 4.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Kacang sangrai cincang gurih manis" },
  { name: "BLUEBERRY", price: "Rp 4.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Selai blueberry segar manis asam" },
  { name: "STRAWBERRY", price: "Rp 4.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Selai stroberi manis lumer" },
  { name: "OREO", price: "Rp 4.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Remahan biskuit Oreo renyah" },
  { name: "KEJU", price: "Rp 4.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Parutan keju cheddar melimpah" },
  { name: "TIRAMISU", price: "Rp 5.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Glaze tiramisu creamy harum kopi" },
  { name: "CHOCO CRUNCHY", price: "Rp 5.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Coklat malt renyah kriuk" },
  { name: "GREEN TEA", price: "Rp 5.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Glaze matcha green tea wangi" },
  { name: "HAZELNUT", price: "Rp 6.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Selai coklat kacang hazelnut premium" },
  { name: "NUTELLA", price: "Rp 8.000", cat: "tanpa-pisang", sub: "1 toping", desc: "Olesan selai Nutella asli lumer" },

  // --- TANPA PISANG: 2 TOPING ---
  { name: "COKLAT KEJU", price: "Rp 5.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Perpaduan klasik coklat dan keju parut" },
  { name: "COKLAT KACANG", price: "Rp 5.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Coklat manis + kacang sangrai gurih" },
  { name: "COKLAT STRAWBERRY", price: "Rp 5.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Coklat lumer berpadu selai stroberi" },
  { name: "COKLAT BLUEBERRY", price: "Rp 5.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Coklat lumer berpadu selai blueberry" },
  { name: "COKLAT OREO", price: "Rp 5.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Coklat manis dengan taburan Oreo" },
  { name: "BLUEBERRY KEJU", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Selai blueberry segar + parutan keju" },
  { name: "STRAWBERRY KEJU", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Selai stroberi + parutan keju" },
  { name: "TIRAMISU KEJU", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Tiramisu creamy + keju gurih" },
  { name: "TIRAMISU OREO", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Tiramisu creamy + remahan Oreo" },
  { name: "OREO KACANG", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Remahan Oreo + kacang cincang" },
  { name: "OREO MILO", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Kombinasi Oreo renyah dan bubuk Milo" },
  { name: "MILO KEJU", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Bubuk Milo + parutan keju" },
  { name: "MILO KACANG", price: "Rp 6.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Bubuk Milo + kacang sangrai" },
  { name: "CHOCO CRUNCHY KEJU", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Choco crunchy kriuk + keju parut" },
  { name: "CHOCO CRUNCHY OREO", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Choco crunchy kriuk + Oreo" },
  { name: "GREEN TEA KEJU", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Glaze green tea + parutan keju" },
  { name: "GREEN TEA OREO", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Glaze green tea + remahan Oreo" },
  { name: "GREEN TEA KACANG", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Glaze green tea + kacang sangrai" },
  { name: "OREO KEJU", price: "Rp 7.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Remahan Oreo + keju cheddar" },
  { name: "HAZELNUT OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Hazelnut lumer + remahan Oreo" },
  { name: "HAZELNUT KACANG", price: "Rp 8.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Hazelnut lumer + kacang sangrai" },
  { name: "HAZELNUT KEJU", price: "Rp 8.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Hazelnut lumer + parutan keju" },
  { name: "NUTELLA KEJU", price: "Rp 10.000", cat: "tanpa-pisang", sub: "2 toping", desc: "Selai Nutella asli + keju melimpah" },

  // --- TANPA PISANG: 3 TOPING ---
  { name: "COKLAT KEJU KACANG", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Triple toping coklat, keju, dan kacang" },
  { name: "COKLAT KEJU OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Coklat lumer + keju + Oreo" },
  { name: "COKLAT STRAWBERRY OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Coklat + stroberi + Oreo" },
  { name: "COKLAT BLUEBERRY OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Coklat + blueberry + Oreo" },
  { name: "COKLAT BLUEBERRY KEJU", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Coklat + blueberry + keju parut" },
  { name: "MILO KEJU KACANG", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Milo + keju + kacang sangrai" },
  { name: "MILO KEJU OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Milo + keju + Oreo" },
  { name: "TIRAMISU KEJU KACANG", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Tiramisu + keju + kacang" },
  { name: "TIRAMISU KEJU OREO", price: "Rp 8.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Tiramisu + keju + Oreo" },
  { name: "CHOCO CRUNCHY KEJU KACANG", price: "Rp 9.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Choco crunchy + keju + kacang" },
  { name: "CHOCO CRUNCHY KEJU OREO", price: "Rp 9.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Choco crunchy + keju + Oreo" },
  { name: "GREEN TEA KEJU KACANG", price: "Rp 9.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Green tea + keju + kacang" },
  { name: "GREEN TEA KEJU OREO", price: "Rp 9.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Green tea + keju + Oreo" },
  { name: "HAZELNUT KEJU KACANG", price: "Rp 10.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Hazelnut + keju + kacang" },
  { name: "HAZELNUT KEJU OREO", price: "Rp 10.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Hazelnut + keju + Oreo" },
  { name: "NUTELLA KEJU KACANG", price: "Rp 12.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Nutella + keju + kacang sangrai" },
  { name: "NUTELLA KEJU OREO", price: "Rp 12.000", cat: "tanpa-pisang", sub: "3 toping", desc: "Nutella + keju + Oreo" },

  // --- PAKAI PISANG: 2 TOPING ---
  { name: "LEKER PISANG GULA", price: "Rp 4.000", cat: "pakai-pisang", sub: "2 toping", desc: "Irisan pisang raja manis + gula karamel" },
  { name: "LEKER PISANG COKLAT", price: "Rp 5.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + coklat lumer" },
  { name: "LEKER PISANG STRAWBERRY", price: "Rp 5.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + selai stroberi" },
  { name: "LEKER PISANG BLUEBERRY", price: "Rp 5.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + selai blueberry" },
  { name: "LEKER PISANG KACANG GULA", price: "Rp 6.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang + kacang sangrai + gula" },
  { name: "LEKER PISANG TIRAMISU", price: "Rp 6.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + glaze tiramisu" },
  { name: "LEKER PISANG CHOCO CRUNCHY", price: "Rp 6.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + choco crunchy" },
  { name: "LEKER PISANG MILO", price: "Rp 6.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + bubuk Milo" },
  { name: "LEKER PISANG KEJU", price: "Rp 6.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + parutan keju" },
  { name: "LEKER PISANG OREO", price: "Rp 7.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + remahan Oreo" },
  { name: "LEKER PISANG GREEN TEA", price: "Rp 7.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + glaze matcha" },
  { name: "LEKER PISANG HAZELNUT", price: "Rp 7.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + selai hazelnut" },
  { name: "LEKER PISANG NUTELLA", price: "Rp 9.000", cat: "pakai-pisang", sub: "2 toping", desc: "Pisang manis + selai Nutella asli" },

  // --- PAKAI PISANG: 3 TOPING ---
  { name: "LEKER PISANG COKLAT KEJU", price: "Rp 6.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + coklat lumer + keju parut" },
  { name: "LEKER PISANG COKLAT KACANG", price: "Rp 7.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + coklat + kacang sangrai" },
  { name: "LEKER PISANG COKLAT OREO", price: "Rp 7.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + coklat + remahan Oreo" },
  { name: "LEKER PISANG TIRAMISU KEJU", price: "Rp 7.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + tiramisu + keju parut" },
  { name: "LEKER PISANG TIRAMISU OREO", price: "Rp 7.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + tiramisu + Oreo" },
  { name: "LEKER PISANG TIRAMISU KACANG", price: "Rp 7.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + tiramisu + kacang" },
  { name: "LEKER PISANG CHOCO CRUNCHY KEJU", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + choco crunchy + keju" },
  { name: "LEKER PISANG CHOCO CRUNCHY OREO", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + choco crunchy + Oreo" },
  { name: "LEKER PISANG CHOCO CRUNCHY KACANG", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + choco crunchy + kacang" },
  { name: "LEKER PISANG GREENTEA KEJU", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + green tea + keju" },
  { name: "LEKER PISANG GREENTEA OREO", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + green tea + Oreo" },
  { name: "LEKER PISANG GREENTEA KACANG", price: "Rp 8.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + green tea + kacang" },
  { name: "LEKER PISANG HAZELNUT KEJU", price: "Rp 9.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + hazelnut + keju" },
  { name: "LEKER PISANG HAZELNUT OREO", price: "Rp 9.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + hazelnut + Oreo" },
  { name: "LEKER PISANG HAZELNUT KACANG", price: "Rp 9.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + hazelnut + kacang" },
  { name: "LEKER PISANG NUTELLA KEJU", price: "Rp 11.000", cat: "pakai-pisang", sub: "3 toping", desc: "Pisang + Nutella asli + keju" },

  // --- SERBA TELUR ---
  { name: "LEKER TELUR SAJA", price: "Rp 6.000", cat: "serba-telur", sub: "gurih", desc: "Leker gurih isian telur berbumbu" },
  { name: "LEKER TELUR SOSIS", price: "Rp 8.000", cat: "serba-telur", sub: "gurih", desc: "Telur gurih + irisan sosis nikmat" },
  { name: "LEKER TELUR KEJU", price: "Rp 9.000", cat: "serba-telur", sub: "gurih", desc: "Telur gurih + keju parut melimpah" },
  { name: "LEKER TELUR KEJU SOSIS", price: "Rp 13.000", cat: "serba-telur", sub: "gurih", desc: "Komplit telur + keju + irisan sosis" }
];

const paketData = [
  {
    name: "RAMAH DI KANTONG",
    price: "Rp 15.000",
    items: ["1 Leker Polos", "1 Leker Coklat", "1 Leker Kacang", "1 Leker Strawberry", "1 Leker Blueberry"]
  },
  {
    name: "ZAMAN OLD 1",
    price: "Rp 16.000",
    items: ["1 Leker Gula", "1 Leker Pisang Gula", "1 Leker Coklat", "1 Leker Pisang Coklat", "1 Leker Keju"]
  },
  {
    name: "SI PALING COKLAT",
    price: "Rp 21.000",
    items: ["1 Leker Coklat", "1 Leker Chococrunchy", "1 Leker Nutella", "1 Leker Milo", "1 Leker Hazelnut"]
  },
  {
    name: "BEST SELLER 2",
    price: "Rp 21.000",
    items: ["1 Leker Blueberry Keju", "1 Leker Coklat", "1 Leker Keju", "1 Leker Coklat Oreo", "1 Leker Chococrunchy"]
  },
  {
    name: "BEST SELLER 1",
    price: "Rp 22.000",
    items: ["1 Leker Coklat Keju", "1 Leker Pisang Coklat Keju", "1 Leker Pisang Gula", "1 Leker Pisang Coklat", "1 Leker Keju"]
  },
  {
    name: "PISANG LOVERS 1",
    price: "Rp 23.000",
    items: ["1 Leker Pisang Gula", "1 Leker Pisang Coklat", "1 Leker Pisang Coklat Keju", "1 Leker Pisang Coklat Kacang", "1 Leker Pisang Keju"]
  },
  {
    name: "ZAMAN OLD 2",
    price: "Rp 24.000",
    items: ["1 Leker Pisang Coklat Keju", "1 Leker Coklat Keju", "1 Leker Coklat Kacang", "1 Leker Pisang Kacang Gula", "1 Leker Pisang Keju"]
  },
  {
    name: "TERKEJU-KEJU CAMPUR",
    price: "Rp 26.000",
    items: ["1 Leker Keju", "1 Leker Coklat Keju", "1 Leker Pisang Coklat Keju", "1 Leker Chococrunchy Keju", "1 Leker Greentea Keju"]
  },
  {
    name: "PISANG LOVERS 2",
    price: "Rp 30.000",
    items: ["1 Leker Pisang Tiramisu", "1 Leker Pisang Choco Crunchy", "1 Leker Pisang Green Tea", "1 Leker Pisang Nutella", "1 Leker Pisang Choco Crunchy Keju"]
  }
];

// =========================================
// STATE & RENDER FUNCTIONS
// =========================================
let currentCat = "tanpa-pisang";
let currentSub = "all";
let searchQuery = "";

const menuGrid = document.getElementById("menuGrid");
const subFilterBar = document.getElementById("subFilterBar");
const menuSelect = document.getElementById("menuSelect");

function renderMenus() {
  menuGrid.innerHTML = "";

  if (currentCat === "paket-box") {
    subFilterBar.style.display = "none";
    const filteredPaket = paketData.filter((p) =>
      p.name.toLowerCase().includes(searchQuery) ||
      p.items.some((i) => i.toLowerCase().includes(searchQuery))
    );
    filteredPaket.forEach((pkt) => {
      const card = document.createElement("article");
      card.className = "menu-card";
      card.innerHTML = `
        <div>
          <div class="menu-card-top">
            <span class="sub-badge">PAKET 5 PCS • FREE KARDUS</span>
            <span class="price-tag">${pkt.price}</span>
          </div>
          <h3>${pkt.name}</h3>
          <p>${pkt.items.join(", ")}</p>
        </div>
        <button class="card-order-btn">Pesan Paket Ini</button>
      `;
      card.querySelector(".card-order-btn").addEventListener("click", () =>
        openOrderModal(`PAKET ${pkt.name} (${pkt.price})`)
      );
      menuGrid.appendChild(card);
    });
    return;
  }

  // Show sub-filters only for tanpa-pisang & pakai-pisang
  subFilterBar.style.display = currentCat === "serba-telur" ? "none" : "flex";

  const filtered = menuData.filter((item) => {
    const matchCat = searchQuery ? true : item.cat === currentCat;
    const matchSub =
      searchQuery || currentCat === "serba-telur" || currentSub === "all"
        ? true
        : item.sub === currentSub;
    const matchSearch =
      item.name.toLowerCase().includes(searchQuery) ||
      item.desc.toLowerCase().includes(searchQuery);
    return matchCat && matchSub && matchSearch;
  });

  if (filtered.length === 0) {
    menuGrid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:#755847;">Menu tidak ditemukan. Coba kata kunci lain!</p>`;
    return;
  }

  filtered.forEach((item) => {
    const card = document.createElement("article");
    card.className = "menu-card";
    card.innerHTML = `
      <div>
        <div class="menu-card-top">
          <span class="sub-badge">${item.sub}</span>
          <span class="price-tag">${item.price}</span>
        </div>
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
      <button class="card-order-btn">Pilih &amp; Pesan</button>
    `;
    card.querySelector(".card-order-btn").addEventListener("click", () =>
      openOrderModal(`${item.name} (${item.price})`)
    );
    menuGrid.appendChild(card);
  });
}

// Render Paket Hemat Section
const paketGrid = document.getElementById("paketGrid");
paketData.forEach((pkt) => {
  const div = document.createElement("article");
  div.className = "paket-card";
  div.innerHTML = `
    <div>
      <div class="paket-head">
        <h3>${pkt.name}</h3>
        <span class="paket-price">${pkt.price}</span>
      </div>
      <ul class="paket-items">
        ${pkt.items.map((i) => `<li>&bull; ${i}</li>`).join("")}
      </ul>
    </div>
    <div>
      <div class="free-box-note">*FREE KARDUS</div>
      <button class="btn-gold btn-full btn-sm">Pesan ${pkt.name}</button>
    </div>
  `;
  div.querySelector("button").addEventListener("click", () =>
    openOrderModal(`PAKET ${pkt.name} (${pkt.price})`)
  );
  paketGrid.appendChild(div);
});

// Render Serba Telur Highlight List
const telurHighlightList = document.getElementById("telurHighlightList");
menuData
  .filter((m) => m.cat === "serba-telur")
  .forEach((item) => {
    const el = document.createElement("div");
    el.className = "telur-item";
    el.innerHTML = `<strong>${item.name}</strong><span>${item.price}</span>`;
    el.addEventListener("click", () => openOrderModal(`${item.name} (${item.price})`));
    telurHighlightList.appendChild(el);
  });

// Populate Select Options in Modal
paketData.forEach((pkt) => {
  const opt = document.createElement("option");
  opt.value = `PAKET ${pkt.name} (${pkt.price})`;
  opt.textContent = `[PAKET] ${pkt.name} — ${pkt.price}`;
  menuSelect.appendChild(opt);
});
menuData.forEach((item) => {
  const opt = document.createElement("option");
  opt.value = `${item.name} (${item.price})`;
  opt.textContent = `${item.name} — ${item.price}`;
  menuSelect.appendChild(opt);
});

// Tab & Search Listeners
document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentCat = btn.getAttribute("data-cat");
    currentSub = "all";
    document.querySelectorAll(".sub-pill").forEach((p) => p.classList.remove("active"));
    document.querySelector('.sub-pill[data-sub="all"]').classList.add("active");
    renderMenus();
  });
});

document.querySelectorAll(".sub-pill").forEach((pill) => {
  pill.addEventListener("click", () => {
    document.querySelectorAll(".sub-pill").forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    currentSub = pill.getAttribute("data-sub");
    renderMenus();
  });
});

document.getElementById("menuSearch").addEventListener("input", (e) => {
  searchQuery = e.target.value.trim().toLowerCase();
  renderMenus();
});

// Mobile Navbar Toggle
document.getElementById("hamburgerBtn").addEventListener("click", () => {
  document.getElementById("navLinks").classList.toggle("show");
});

// =========================================
// KONFIGURASI NOMOR WHATSAPP UMKM LE'KERZZ
// (Ganti nomor di bawah dengan nomor WA aktif outlet, format 628xxx)
// =========================================
const WHATSAPP_NUMBER = "6285229899245";

// Order Modal -> WhatsApp Direct Message
const orderModal = document.getElementById("orderModal");
const copyStatus = document.getElementById("copyStatus");

function openOrderModal(preset = null) {
  if (preset) menuSelect.value = preset;
  copyStatus.textContent = "";
  orderModal.classList.add("active");
  orderModal.setAttribute("aria-hidden", "false");
}

function closeOrderModal() {
  orderModal.classList.remove("active");
  orderModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll(".open-order-modal").forEach((btn) =>
  btn.addEventListener("click", () => openOrderModal())
);
document.getElementById("closeModalBtn").addEventListener("click", closeOrderModal);
orderModal.addEventListener("click", (e) => {
  if (e.target === orderModal) closeOrderModal();
});

document.getElementById("waOrderForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const nama = document.getElementById("custName").value.trim();
  const pilihan = menuSelect.value;
  const jumlah = document.getElementById("qtyInput").value;
  const catatan = document.getElementById("noteInput").value.trim() || "-";

  const pesan =
    `Halo Le'kerzz Mojosongo! Saya mau pesan:\n` +
    `• Nama: ${nama}\n` +
    `• Menu: ${pilihan}\n` +
    `• Jumlah: ${jumlah}\n` +
    `• Catatan: ${catatan}\n` +
    `Terima kasih kak!`;

  copyStatus.textContent = "Mengarahkan ke WhatsApp Le'kerzz...";
  const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(pesan)}`;
  window.open(waUrl, "_blank", "noopener");
});

// Initial Render
renderMenus();
