// =====================================================
// LOGIKA WEBSITE
// =====================================================
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  // Cegah injeksi HTML dari data
  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const state = { kategori: "Semua", cari: "" };

  /* ---------- Navbar ---------- */
  const navToggle = $("#navToggle");
  const navMenu = $("#navMenu");
  navToggle.addEventListener("click", () => {
    const open = navMenu.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });
  navMenu.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      navMenu.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Gambar kartu (foto atau emoji) ---------- */
  // Menghasilkan blok gambar destinasi memakai FOTO (bukan emoji).
  // Jika file foto tidak ditemukan, otomatis tampil placeholder berisi nama tempat.
  function imgHTML(d) {
    const bg = `background:${esc(d.warna || "#d9cdb9")}`;
    if (!d.foto) {
      return `<div class="card-img no-photo" style="${bg}" data-label="${esc(d.nama)}"></div>`;
    }
    return `
      <div class="card-img" style="${bg}" data-label="${esc(d.nama)}">
        <img class="card-photo" src="${esc(d.foto)}" alt="Foto ${esc(d.nama)}" loading="lazy" decoding="async">
      </div>`;
  }

  // Event "error" pada <img> tidak bubbling, jadi dipasang di fase capture.
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (img && img.classList && img.classList.contains("card-photo")) {
        img.remove();
        const box = img.parentElement || null;
        if (box) box.classList.add("no-photo");
      }
    },
    true
  );

  /* ---------- Destinasi ---------- */
  function renderFilters() {
    $("#filters").innerHTML = KATEGORI.map(
      (k) => `<button class="chip ${k === state.kategori ? "active" : ""}" data-k="${esc(k)}">${esc(k)}</button>`
    ).join("");
  }

  function renderDestinasi() {
    const q = state.cari.trim().toLowerCase();
    const list = DESTINASI.filter((d) => {
      const okKat = state.kategori === "Semua" || d.kategori === state.kategori;
      const teks = `${d.nama} ${d.lokasi} ${d.ringkas} ${d.kategori}`.toLowerCase();
      return okKat && (!q || teks.includes(q));
    });

    $("#destGrid").innerHTML = list
      .map(
        (d) => `
      <article class="card" tabindex="0" role="button" data-id="${esc(d.id)}" aria-label="Detail ${esc(d.nama)}">
        ${imgHTML(d)}
        <div class="card-body">
          <span class="tag">${esc(d.kategori)}</span>
          <h3>${esc(d.nama)}</h3>
          <p>${esc(d.ringkas)}</p>
        </div>
      </article>`
      )
      .join("");

    $("#destEmpty").hidden = list.length > 0;
  }

  $("#filters").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    state.kategori = btn.dataset.k;
    renderFilters();
    renderDestinasi();
  });

  $("#searchInput").addEventListener("input", (e) => {
    state.cari = e.target.value;
    renderDestinasi();
  });

  /* ---------- Modal detail ---------- */
  const modal = $("#modal");
  let lastFocus = null;

  function openModal(id) {
    const d = DESTINASI.find((x) => x.id === id);
    if (!d) return;
    const mapUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(d.nama + " Yogyakarta");
    $("#modalBody").innerHTML = `
      ${imgHTML(d)}
      <div class="modal-content">
        <span class="tag">${esc(d.kategori)}</span>
        <h3 id="modalTitle">${esc(d.nama)}</h3>
        <p>${esc(d.deskripsi)}</p>
        <div class="facts">
          <div><strong>Lokasi:</strong> ${esc(d.lokasi)}</div>
          <div><strong>Tips:</strong> ${esc(d.tips)}</div>
        </div>
        <a class="btn" href="${mapUrl}" target="_blank" rel="noopener noreferrer">Buka di Google Maps</a>
      </div>`;
    showModal();
  }

  function showModal() {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    $("#modalClose").focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  $("#destGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openModal(card.dataset.id);
  });
  $("#destGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".card");
      if (card) { e.preventDefault(); openModal(card.dataset.id); }
    }
  });
  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });

  /* ---------- Kuliner ---------- */
  $("#foodGrid").innerHTML = KULINER.map(
    (k, i) => `
    <article class="card food" tabindex="0" role="button" data-i="${i}" aria-label="Detail ${esc(k.nama)}">
      ${imgHTML(k)}
      <div class="card-body">
        <h3>${esc(k.nama)}</h3>
        <p>${esc(k.deskripsi)}</p>
        <span class="more">Lihat rekomendasi tempat &rarr;</span>
      </div>
    </article>`
  ).join("");

  function openFood(i) {
    const k = KULINER[i];
    if (!k) return;
    const tempat = (k.rekomendasi || [])
      .map((r) => {
        const url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(r.nama + " Yogyakarta");
        return `<li>
          <div><strong>${esc(r.nama)}</strong><span>${esc(r.area)}</span></div>
          <a href="${url}" target="_blank" rel="noopener noreferrer">Peta</a>
        </li>`;
      })
      .join("");

    $("#modalBody").innerHTML = `
      ${imgHTML(k)}
      <div class="modal-content">
        <span class="tag">Kuliner Khas</span>
        <h3 id="modalTitle">${esc(k.nama)}</h3>
        <p>${esc(k.detail || k.deskripsi)}</p>
        ${tempat ? `<h4 class="rec-title">Rekomendasi tempat</h4><ul class="rec-list">${tempat}</ul>
        <p class="rec-note">Info lokasi dan jam buka bisa berubah, cek dulu sebelum berkunjung.</p>` : ""}
      </div>`;
    showModal();
  }

  $("#foodGrid").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (card) openFood(+card.dataset.i);
  });
  $("#foodGrid").addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest(".card");
      if (card) { e.preventDefault(); openFood(+card.dataset.i); }
    }
  });

  /* ---------- Itinerary ---------- */
  const durasi = Object.keys(ITINERARY);
  let aktif = durasi[0];

  function renderItinerary() {
    $("#itinTabs").innerHTML = durasi
      .map((d) => `<button class="chip ${d === aktif ? "active" : ""}" data-d="${esc(d)}" role="tab">${esc(d)}</button>`)
      .join("");

    $("#itinContent").innerHTML = ITINERARY[aktif]
      .map(
        (hari) => `
      <div class="day">
        <h3>${esc(hari.judul)}</h3>
        <ul>${hari.item.map(([w, t]) => `<li><strong>${esc(w)}</strong>${esc(t)}</li>`).join("")}</ul>
      </div>`
      )
      .join("");
  }

  $("#itinTabs").addEventListener("click", (e) => {
    const btn = e.target.closest(".chip");
    if (!btn) return;
    aktif = btn.dataset.d;
    renderItinerary();
  });

  /* ---------- Tips ---------- */
  $("#tipsGrid").innerHTML = TIPS.map(
    (t) => `
    <article class="card static">
      <div class="card-body">
        <div style="font-size:2rem">${esc(t.emoji)}</div>
        <h3>${esc(t.judul)}</h3>
        <p>${esc(t.teks)}</p>
      </div>
    </article>`
  ).join("");

  /* ---------- Init ---------- */
  $("#year").textContent = new Date().getFullYear();
  renderFilters();
  renderDestinasi();
  renderItinerary();
})();
