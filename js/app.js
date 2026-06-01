(function () {
  const grid = document.getElementById("stateGrid");
  const searchInput = document.getElementById("stateSearch");
  const regionFilter = document.getElementById("regionFilter");
  const emptyMsg = document.getElementById("emptyMsg");
  const modal = document.getElementById("stateModal");
  const modalContent = document.getElementById("modalContent");
  const modalClose = document.getElementById("modalClose");
  const estState = document.getElementById("estState");
  const estForm = document.getElementById("estimatorForm");
  const estimateResult = document.getElementById("estimateResult");
  const estimateAmount = document.getElementById("estimateAmount");
  const estimateNote = document.getElementById("estimateNote");
  const seasonTableBody = document.getElementById("seasonTableBody");
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  const stateCountEl = document.getElementById("stateCount");

  stateCountEl.textContent = STATES.length;

  function formatINR(amount) {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(amount);
  }

  function listHTML(items) {
    return "<ul>" + items.map((i) => "<li>" + i + "</li>").join("") + "</ul>";
  }

  function getFilteredStates() {
    const q = searchInput.value.trim().toLowerCase();
    const region = regionFilter.value;
    return STATES.filter((s) => {
      const matchRegion = region === "all" || s.region === region;
      const matchSearch =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.capital.toLowerCase().includes(q) ||
        s.culture.toLowerCase().includes(q);
      return matchRegion && matchSearch;
    });
  }

  function renderCards() {
    const list = getFilteredStates();
    emptyMsg.classList.toggle("hidden", list.length > 0);
    grid.innerHTML = list
      .map(
        (s) => `
      <article class="state-card" data-id="${s.id}" style="--accent:${s.color}">
        <div class="state-card-accent"></div>
        <h3>${s.name}</h3>
        <p class="state-card-capital">${s.capital}</p>
        <span class="state-card-region">${s.region}</span>
        <p class="state-card-teaser">${s.culture.slice(0, 90)}…</p>
        <span class="state-card-cta">View details →</span>
      </article>`
      )
      .join("");
  }

  function openModal(id) {
    const s = STATES.find((x) => x.id === id);
    if (!s) return;
    modalContent.innerHTML = `
      <header class="modal-header" style="--accent:${s.color}">
        <div>
          <p class="modal-region">${s.region} India</p>
          <h2>${s.name}</h2>
          <p class="modal-capital">Capital: ${s.capital}</p>
        </div>
      </header>
      <div class="modal-body">
        <section>
          <h3>Culture</h3>
          <p>${s.culture}</p>
        </section>
        <section>
          <h3>Cuisine</h3>
          ${listHTML(s.cuisine)}
        </section>
        <section>
          <h3>Landmarks</h3>
          ${listHTML(s.landmarks)}
        </section>
        <section class="modal-meta">
          <div class="meta-box">
            <span class="meta-label">Best season</span>
            <strong>${s.bestSeason}</strong>
            <p>${s.seasonWhy}</p>
          </div>
          <div class="meta-box">
            <span class="meta-label">Avoid</span>
            <strong>${s.avoid}</strong>
          </div>
          <div class="meta-box">
            <span class="meta-label">Daily cost (approx.)</span>
            <p>Budget ${formatINR(s.cost.budget)} · Mid ${formatINR(s.cost.mid)} · Luxury ${formatINR(s.cost.luxury)}</p>
          </div>
        </section>
      </div>`;
    modal.showModal();
  }

  function fillEstimatorSelect() {
    estState.innerHTML = STATES.map(
      (s) => `<option value="${s.id}">${s.name}</option>`
    ).join("");
  }

  function renderSeasonTable() {
    seasonTableBody.innerHTML = STATES.map(
      (s) => `
      <tr>
        <td><strong>${s.name}</strong></td>
        <td><span class="season-badge">${s.bestSeason}</span></td>
        <td>${s.seasonWhy}</td>
        <td class="avoid-cell">${s.avoid}</td>
      </tr>`
    ).join("");
  }

  function handleEstimate(e) {
    e.preventDefault();
    const state = STATES.find((s) => s.id === estState.value);
    const days = Number(document.getElementById("estDays").value);
    const travelers = Number(document.getElementById("estTravelers").value);
    const tier = document.getElementById("estTier").value;
    if (!state || days < 1 || travelers < 1) return;

    const daily = state.cost[tier];
    const total = daily * days * travelers;
    const tierLabel = { budget: "Budget", mid: "Mid-range", luxury: "Luxury" }[tier];

    estimateAmount.textContent = formatINR(total);
    estimateNote.textContent =
      `${tierLabel} estimate for ${travelers} traveler(s), ${days} day(s) in ${state.name}. ` +
      `About ${formatINR(daily)}/person/day — excludes flights & major excursions.`;
    estimateResult.classList.remove("hidden");
  }

  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".state-card");
    if (card) openModal(card.dataset.id);
  });

  searchInput.addEventListener("input", renderCards);
  regionFilter.addEventListener("change", renderCards);
  modalClose.addEventListener("click", () => modal.close());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
  estForm.addEventListener("submit", handleEstimate);

  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", open);
  });

  siteNav.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  fillEstimatorSelect();
  renderCards();
  renderSeasonTable();
})();
