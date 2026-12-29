/* RS Haji and Umra Service and Travels — Interactive Application Logic */
(function () {
  "use strict";

  const STORAGE_KEY = "rs_haji_umra_state_v1";
  const formatINR = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (m) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[m]);

  const clone = (obj) => JSON.parse(JSON.stringify(obj));

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (saved && Array.isArray(saved.packages) && Array.isArray(saved.bookings)) {
        return saved;
      }
    } catch (_) {}
    return {
      packages: clone(window.RS_DATA.packages),
      bookings: clone(window.RS_DATA.initialBookings),
      enquiries: clone(window.RS_DATA.initialEnquiries),
      packingChecked: {},
      guideLang: "en",
      guideTab: "steps",
      adminTab: "bookings"
    };
  }

  let state = loadState();
  let compareIds = [];
  let activeTier = "All";
  let toastTimer = null;

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* Navigation */
  function switchView(viewName) {
    document.querySelectorAll(".app-view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById("view-" + viewName);
    if (target) target.classList.add("active");
    document.querySelectorAll(".nav-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.nav === viewName);
    });
    document.getElementById("main-nav").classList.remove("open");
    document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", "false");

    if (viewName === "guide") renderGuide();
    if (viewName === "dashboard") renderDashboard();
    if (viewName === "admin") renderAdmin();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Populate static artwork & dropdowns */
  function initChrome() {
    document.getElementById("brand-logo-slot").innerHTML = window.RS_ART.logo;
    document.getElementById("hero-art-slot").innerHTML = window.RS_ART.makkah;

    const cities = window.RS_DATA.departureCities;
    document.getElementById("filter-city").innerHTML =
      `<option value="">All Cities</option>` + cities.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");
    document.getElementById("enq-city").innerHTML = cities.map((c) => `<option value="${esc(c)}">${esc(c)}</option>`).join("");

    const tiers = ["All", "Economy", "Standard", "Premium", "Ramadan", "Family", "Senior", "Hajj"];
    document.getElementById("tier-pills").innerHTML = tiers.map((t) =>
      `<button type="button" class="filter-pill${t === activeTier ? " active" : ""}" data-tier="${esc(t)}">${esc(t)}</button>`
    ).join("");

    document.getElementById("operators-tbody").innerHTML = window.RS_DATA.operators.map((op) => `
      <tr>
        <td><strong>${esc(op.name)}</strong></td>
        <td>${esc(op.type)}</td>
        <td><code style="font-size:12px;background:var(--bg-subtle);padding:2px 6px;border-radius:4px;">${esc(op.ref)}</code></td>
        <td>${esc(op.city)}</td>
        <td><span class="badge ${op.status.includes("Waitlist") ? "badge-warning" : "badge-success"}">${esc(op.status)}</span></td>
      </tr>
    `).join("");

    document.getElementById("reviews-grid").innerHTML = window.RS_DATA.reviews.map((r) => `
      <div class="card">
        <div style="color:var(--accent);font-size:14px;letter-spacing:2px;margin-bottom:10px;">★★★★★</div>
        <div class="review-quote">“${esc(r.quote)}”</div>
        <div class="review-author"><strong>${esc(r.name)}</strong> · ${esc(r.city)} · ${esc(r.pkg)}</div>
      </div>
    `).join("");

    refreshEnquiryPackages();
  }

  function refreshEnquiryPackages() {
    document.getElementById("enq-pkg").innerHTML =
      state.packages.map((p) => `<option value="${esc(p.title)}">${esc(p.title)}</option>`).join("") +
      `<option value="Custom Separate Services">Custom Separate Services</option>`;
  }

  /* Home Packages Filtering & Render */
  function getFilteredPackages() {
    const city = document.getElementById("filter-city").value;
    const budget = Number(document.getElementById("filter-budget").value) || Infinity;
    const daysVal = document.getElementById("filter-days").value;
    const maxDist = Number(document.getElementById("filter-distance").value) || Infinity;
    const month = document.getElementById("filter-date").value;
    const sort = document.getElementById("sort-select").value;

    let list = state.packages.filter((p) => {
      if (activeTier !== "All" && p.tier !== activeTier) return false;
      if (city && !p.cities.includes(city)) return false;
      if (p.price > budget) return false;
      if (daysVal === "short" && p.days > 10) return false;
      if (daysVal === "mid" && (p.days < 11 || p.days > 14)) return false;
      if (daysVal === "long" && p.days < 15) return false;
      if (p.haramDistance > maxDist) return false;
      if (month && !p.nextDates.some((d) => d.startsWith(month))) return false;
      return true;
    });

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    if (sort === "distance") list.sort((a, b) => a.haramDistance - b.haramDistance);
    return list;
  }

  function renderPackages() {
    const list = getFilteredPackages();
    document.getElementById("results-count").textContent =
      `Showing ${list.length} of ${state.packages.length} packages`;

    const grid = document.getElementById("packages-grid");
    if (!list.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;padding:36px;">
        <h3>No packages match those exact filters</h3>
        <p>Try expanding your budget, departure city, or Haram distance — or build a custom Umrah itinerary.</p>
        <button type="button" class="btn btn-primary btn-sm" id="empty-reset-btn">Show All Packages</button>
      </div>`;
      const btn = document.getElementById("empty-reset-btn");
      if (btn) btn.addEventListener("click", resetFilters);
      return;
    }

    grid.innerHTML = list.map((p) => {
      const checked = compareIds.includes(p.id) ? "checked" : "";
      const seatBadge = p.seatsLeft <= 6 ? "badge-warning" : "badge-light";
      return `
        <article class="pkg-card">
          <div class="pkg-media">
            ${window.RS_ART[p.art] || window.RS_ART.makkah}
            <div class="pkg-badges">
              <span class="badge ${p.type === "Hajj" ? "badge-gold" : "badge-emerald"}">${esc(p.tier)}</span>
              <span class="badge ${seatBadge}">${p.seatsLeft} seats left</span>
            </div>
          </div>
          <div class="pkg-body">
            <div class="pkg-meta-top">
              <span>${p.days} Days · Next: ${esc(p.nextDates[0] || "TBD")}</span>
              <span>★ ${p.rating} (${p.reviews})</span>
            </div>
            <h3 class="pkg-title">${esc(p.title)}</h3>
            <div class="pkg-specs">
              <div class="pkg-spec"><strong>Makkah Haram</strong>${p.haramDistance} m</div>
              <div class="pkg-spec"><strong>Madinah Haram</strong>${p.madinahDistance} m</div>
              <div class="pkg-spec"><strong>Departures</strong>${esc(p.cities.slice(0, 3).join(", "))}${p.cities.length > 3 ? " +" + (p.cities.length - 3) : ""}</div>
              <div class="pkg-spec"><strong>Guide Lang.</strong>${esc(p.leader.languages.split(",").slice(0, 2).join(","))}</div>
            </div>
            <div class="pkg-inclusions">
              ${p.inclusions.map((i) => `<span class="inc-tag">${esc(i)}</span>`).join("")}
            </div>
            <div class="pkg-operator">
              <strong>${esc(p.operator)}</strong><br/>
              <span>${esc(p.operatorRef)}</span>
            </div>
            <div class="pkg-footer">
              <div class="pkg-price-wrap">
                <span class="pkg-price-label">Per pilgrim (Quad)</span>
                <span class="pkg-price">${formatINR(p.price)}</span>
              </div>
              <div class="pkg-actions">
                <button type="button" class="btn btn-primary btn-sm" data-book-id="${esc(p.id)}">${p.type === "Hajj" ? "Waitlist" : "Book"}</button>
              </div>
            </div>
            <label class="compare-check">
              <input type="checkbox" data-compare-id="${esc(p.id)}" ${checked} />
              Add to side-by-side compare
            </label>
          </div>
        </article>
      `;
    }).join("");

    grid.querySelectorAll("[data-book-id]").forEach((btn) => {
      btn.addEventListener("click", () => openBookingModal(btn.dataset.bookId, false));
    });
    grid.querySelectorAll("[data-compare-id]").forEach((cb) => {
      cb.addEventListener("change", () => toggleCompare(cb.dataset.compareId, cb.checked));
    });
  }

  function resetFilters() {
    activeTier = "All";
    document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.tier === "All"));
    document.getElementById("filter-city").value = "";
    document.getElementById("filter-budget").value = "";
    document.getElementById("filter-days").value = "";
    document.getElementById("filter-distance").value = "";
    document.getElementById("filter-date").value = "";
    document.getElementById("sort-select").value = "recommended";
    renderPackages();
  }

  /* Compare Bar & Modal */
  function toggleCompare(id, add) {
    if (add) {
      if (compareIds.length >= 3) {
        showToast("You can compare up to 3 packages side by side.");
        renderPackages();
        return;
      }
      if (!compareIds.includes(id)) compareIds.push(id);
    } else {
      compareIds = compareIds.filter((x) => x !== id);
    }
    updateCompareBar();
  }

  function updateCompareBar() {
    const bar = document.getElementById("compare-bar");
    document.getElementById("compare-count-text").textContent = `${compareIds.length} package${compareIds.length === 1 ? "" : "s"} selected`;
    bar.classList.toggle("visible", compareIds.length > 0);
  }

  function openModal(title, bodyHtml, footHtml) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = bodyHtml;
    document.getElementById("modal-foot").innerHTML = footHtml || "";
    document.getElementById("modal-backdrop").classList.add("open");
  }
  function closeModal() {
    document.getElementById("modal-backdrop").classList.remove("open");
  }

  function openCompareModal() {
    const selected = compareIds.map((id) => state.packages.find((p) => p.id === id)).filter(Boolean);
    if (!selected.length) return;
    const rows = [
      ["Price (Quad sharing)", (p) => `<strong>${formatINR(p.price)}</strong>`],
      ["Duration", (p) => `${p.days} Days`],
      ["Makkah Haram Distance", (p) => `${p.haramDistance} m`],
      ["Madinah Haram Distance", (p) => `${p.madinahDistance} m`],
      ["Makkah Hotel", (p) => esc(p.makkahHotel)],
      ["Madinah Hotel", (p) => esc(p.madinahHotel)],
      ["Inclusions", (p) => esc(p.inclusions.join(", "))],
      ["Group Leader & Languages", (p) => `${esc(p.leader.name)} (${esc(p.leader.languages)})`],
      ["Operator Approval", (p) => `${esc(p.operator)}<br/><small>${esc(p.operatorRef)}</small>`],
      ["Refund Summary", (p) => esc(p.refundSummary)]
    ];
    const body = `<div class="table-wrap"><table>
      <thead><tr><th>Feature</th>${selected.map((p) => `<th>${esc(p.title)}</th>`).join("")}</tr></thead>
      <tbody>${rows.map(([label, fn]) => `<tr><td><strong>${label}</strong></td>${selected.map((p) => `<td>${fn(p)}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
    const foot = `<span style="font-size:12.5px;color:var(--ink-muted);">All prices in INR per pilgrim.</span>
      <button type="button" class="btn btn-outline btn-sm" id="cmp-close">Close</button>`;
    openModal("Compare Packages Side-by-Side", body, foot);
    document.getElementById("cmp-close").addEventListener("click", closeModal);
  }

  /* Booking & Custom Component Modal */
  function openBookingModal(packageId, startCustomMode) {
    const pkg = state.packages.find((p) => p.id === packageId) || state.packages[1];
    const roomMultipliers = { Quad: 0, Triple: 8500, Double: 19000, Private: 36000 };
    const extras = window.RS_DATA.extrasCatalog;
    const comps = window.RS_DATA.componentPrices;

    const body = `
      <form id="booking-form" style="display:grid;gap:18px;">
        <div class="tabs" style="margin-bottom:0;">
          <button type="button" class="tab-btn${!startCustomMode ? " active" : ""}" id="mode-full-btn">Full Package</button>
          <button type="button" class="tab-btn${startCustomMode ? " active" : ""}" id="mode-sep-btn">Pick Services Separately</button>
        </div>

        <div id="full-pkg-box" style="${startCustomMode ? "display:none;" : ""}">
          <div class="card card-tint" style="padding:14px;">
            <strong>${esc(pkg.title)}</strong> · ${pkg.days} Days · ${pkg.haramDistance}m from Haram<br/>
            <span style="font-size:12.5px;color:var(--ink-muted);">${esc(pkg.operator)} · ${esc(pkg.refundSummary)}</span>
          </div>
        </div>

        <div id="sep-comp-box" style="${startCustomMode ? "" : "display:none;"}">
          <div class="field" style="margin-bottom:8px;"><label>Choose Individual Services (Per Pilgrim)</label></div>
          <div class="option-grid">
            ${Object.entries(comps).map(([k, v]) => `
              <label class="option-tile">
                <span style="display:flex;gap:8px;align-items:flex-start;">
                  <input type="checkbox" name="comp" value="${k}" ${["visa", "hotel", "flight"].includes(k) ? "checked" : ""} />
                  <span><strong>${esc(v.label)}</strong></span>
                </span>
                <strong>${formatINR(v.unit)}</strong>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="split-2" style="gap:12px;">
          <div class="field"><label for="bk-name">Lead Pilgrim Name</label><input id="bk-name" required placeholder="Full name as on passport" /></div>
          <div class="field"><label for="bk-phone">WhatsApp / Phone</label><input id="bk-phone" required placeholder="+91 98XXX XXXXX" /></div>
          <div class="field"><label for="bk-city">Departure City</label><select id="bk-city">${window.RS_DATA.departureCities.map((c) => `<option>${esc(c)}</option>`).join("")}</select></div>
          <div class="field"><label for="bk-date">Departure Date</label><input id="bk-date" type="date" value="${esc(pkg.nextDates[0] || "2027-02-14")}" required /></div>
          <div class="field"><label for="bk-travellers">Number of Pilgrims</label><input id="bk-travellers" type="number" min="1" max="20" value="2" /></div>
          <div class="field"><label for="bk-room">Room Sharing</label>
            <select id="bk-room">
              <option value="Quad">Quad Sharing (Base)</option>
              <option value="Triple">Triple Sharing (+₹8,500 / person)</option>
              <option value="Double">Double Sharing (+₹19,000 / person)</option>
              <option value="Private">Private Suite (+₹36,000 / person)</option>
            </select>
          </div>
        </div>

        <div>
          <div class="field" style="margin-bottom:8px;"><label>Optional Extras (Per Pilgrim)</label></div>
          <div class="option-grid">
            ${extras.map((ex) => `
              <label class="option-tile">
                <span style="display:flex;gap:8px;align-items:flex-start;">
                  <input type="checkbox" name="extra" value="${esc(ex.id)}" />
                  <span><strong>${esc(ex.name)}</strong><small style="color:var(--ink-muted);display:block;">${esc(ex.note)}</small></span>
                </span>
                <strong>+${formatINR(ex.price)}</strong>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="split-2" style="gap:12px;">
          <div class="field"><label for="bk-plan">Payment Option</label>
            <select id="bk-plan">
              <option value="advance">Advance Deposit (₹25,000/person) + 2 Instalments</option>
              <option value="full">Pay Full Amount Today</option>
            </select>
          </div>
          <div class="field"><label for="bk-method">Payment Method (Demo)</label>
            <select id="bk-method">
              <option>UPI (GPay / PhonePe / Paytm)</option>
              <option>Credit / Debit Card</option>
              <option>Net Banking</option>
            </select>
          </div>
        </div>

        <div class="price-box" id="bk-price-summary"></div>
      </form>
    `;

    const foot = `
      <span style="font-size:12px;color:var(--ink-muted);">Demo checkout — no real card or UPI charge occurs.</span>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-outline btn-sm" id="bk-cancel">Cancel</button>
        <button type="button" class="btn btn-primary btn-sm" id="bk-submit">Confirm Booking &amp; Receipt</button>
      </div>
    `;

    openModal(startCustomMode ? "Build Custom Umrah Package" : `Book: ${pkg.title}`, body, foot);

    let isCustom = Boolean(startCustomMode);
    const fullBtn = document.getElementById("mode-full-btn");
    const sepBtn = document.getElementById("mode-sep-btn");
    const fullBox = document.getElementById("full-pkg-box");
    const sepBox = document.getElementById("sep-comp-box");

    function calc() {
      const pax = Math.max(1, Number(document.getElementById("bk-travellers").value) || 1);
      const room = document.getElementById("bk-room").value;
      const roomAdd = roomMultipliers[room] || 0;
      let basePerPax = pkg.price;
      if (isCustom) {
        const picked = Array.from(document.querySelectorAll('input[name="comp"]:checked')).map((el) => el.value);
        basePerPax = picked.reduce((sum, k) => sum + (comps[k] ? comps[k].unit : 0), 0);
      }
      const pickedExtras = Array.from(document.querySelectorAll('input[name="extra"]:checked')).map((el) => el.value);
      const extrasPerPax = pickedExtras.reduce((sum, id) => {
        const found = extras.find((e) => e.id === id);
        return sum + (found ? found.price : 0);
      }, 0);
      const serviceFee = 1500 * pax;
      const subtotal = (basePerPax + roomAdd + extrasPerPax) * pax;
      const total = subtotal + serviceFee;
      const plan = document.getElementById("bk-plan").value;
      const payNow = plan === "full" ? total : Math.min(total, 25000 * pax);
      const balance = total - payNow;
      const inst = Math.round(balance / 2);

      document.getElementById("bk-price-summary").innerHTML = `
        <div class="price-line"><span>${isCustom ? "Selected Services" : "Base Package"} × ${pax}</span><span>${formatINR(basePerPax * pax)}</span></div>
        ${roomAdd ? `<div class="price-line"><span>${room} Room Upgrade × ${pax}</span><span>${formatINR(roomAdd * pax)}</span></div>` : ""}
        ${extrasPerPax ? `<div class="price-line"><span>Optional Extras × ${pax}</span><span>${formatINR(extrasPerPax * pax)}</span></div>` : ""}
        <div class="price-line"><span>Booking Service Fee</span><span>${formatINR(serviceFee)}</span></div>
        <div class="price-line total"><span>Total Package Value</span><span>${formatINR(total)}</span></div>
        <div class="price-line" style="color:var(--success);font-weight:600;"><span>Due Now (${plan === "full" ? "Full" : "Advance Deposit"})</span><span>${formatINR(payNow)}</span></div>
        ${balance > 0 ? `<div class="price-line"><span>Instalment Schedule</span><span>2 × ${formatINR(inst)} (45 &amp; 20 days prior)</span></div>` : ""}
        <div style="font-size:11.5px;color:var(--ink-muted);margin-top:6px;">GST &amp; TCS shown clearly on final tax invoice issued by licensed partner.</div>
      `;
      return { pax, room, total, payNow, pickedExtras };
    }

    fullBtn.addEventListener("click", () => {
      isCustom = false;
      fullBtn.classList.add("active"); sepBtn.classList.remove("active");
      fullBox.style.display = ""; sepBox.style.display = "none"; calc();
    });
    sepBtn.addEventListener("click", () => {
      isCustom = true;
      sepBtn.classList.add("active"); fullBtn.classList.remove("active");
      sepBox.style.display = ""; fullBox.style.display = "none"; calc();
    });
    document.getElementById("booking-form").addEventListener("change", calc);
    document.getElementById("booking-form").addEventListener("input", calc);
    document.getElementById("bk-cancel").addEventListener("click", closeModal);

    document.getElementById("bk-submit").addEventListener("click", () => {
      const name = document.getElementById("bk-name").value.trim();
      const phone = document.getElementById("bk-phone").value.trim();
      if (!name || !phone) {
        showToast("Please enter pilgrim name and WhatsApp/phone number.");
        return;
      }
      const { pax, room, total, payNow, pickedExtras } = calc();
      if (total <= 1500 * pax) {
        showToast("Select at least one service to continue.");
        return;
      }
      const newBooking = {
        id: "RS-2027-" + Math.floor(1100 + Math.random() * 8800),
        customerName: name,
        phone,
        packageId: isCustom ? "custom" : pkg.id,
        packageTitle: isCustom ? "Custom Modular Umrah Services" : pkg.title,
        departureCity: document.getElementById("bk-city").value,
        departureDate: document.getElementById("bk-date").value,
        travellers: pax,
        roomType: room,
        mode: isCustom ? "Separate Services" : "Full Package",
        extras: pickedExtras,
        totalAmount: total,
        paidAmount: payNow,
        paymentMethod: document.getElementById("bk-method").value,
        visaStage: 0,
        status: payNow >= total ? "Confirmed — Paid in Full" : "Confirmed — Deposit Paid",
        docs: { passport: null, photo: null },
        createdAt: new Date().toISOString().slice(0, 10)
      };
      state.bookings.unshift(newBooking);
      if (!isCustom) {
        const targetPkg = state.packages.find((p) => p.id === pkg.id);
        if (targetPkg) targetPkg.seatsLeft = Math.max(0, targetPkg.seatsLeft - pax);
      }
      saveState();
      renderPackages();
      openReceiptModal(newBooking);
      showToast(`Booking ${newBooking.id} created! View it in My Dashboard.`);
    });

    calc();
  }

  function openReceiptModal(b) {
    const balance = Math.max(0, b.totalAmount - b.paidAmount);
    const body = `
      <div style="border:1px solid var(--border-strong);border-radius:14px;padding:22px;background:var(--bg);">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid var(--border);padding-bottom:14px;margin-bottom:14px;">
          <div>
            <h4 style="font-family:var(--font-serif);font-size:24px;color:var(--primary);margin:0;">RS Haji and Umra Service and Travels</h4>
            <div style="font-size:12px;color:var(--ink-muted);">Booking Confirmation &amp; Payment Receipt (Demo Copy)</div>
          </div>
          <div style="text-align:right;">
            <strong style="color:var(--primary);">${esc(b.id)}</strong><br/>
            <span style="font-size:12px;color:var(--ink-muted);">Date: ${esc(b.createdAt)}</span>
          </div>
        </div>
        <div class="split-2" style="font-size:13.5px;margin-bottom:14px;">
          <div><strong>Lead Pilgrim:</strong> ${esc(b.customerName)}<br/><strong>Phone:</strong> ${esc(b.phone)}<br/><strong>Mode:</strong> ${esc(b.mode)}</div>
          <div><strong>Package:</strong> ${esc(b.packageTitle)}<br/><strong>Departure:</strong> ${esc(b.departureCity)} · ${esc(b.departureDate)}<br/><strong>Pilgrims / Room:</strong> ${b.travellers} · ${esc(b.roomType)}</div>
        </div>
        <div class="price-box">
          <div class="price-line"><span>Total Amount</span><strong>${formatINR(b.totalAmount)}</strong></div>
          <div class="price-line" style="color:var(--success);"><span>Amount Paid (${esc(b.paymentMethod)})</span><strong>${formatINR(b.paidAmount)}</strong></div>
          <div class="price-line total"><span>Remaining Balance</span><span>${formatINR(balance)}</span></div>
        </div>
        <p style="font-size:12px;color:var(--ink-muted);margin:14px 0 0;">Status: ${esc(b.status)} · Upload passport &amp; photo under My Dashboard to start Nusuk Masar visa lodging.</p>
      </div>
    `;
    const foot = `
      <button type="button" class="btn btn-outline btn-sm" id="rcp-print">Print / Save PDF</button>
      <div style="display:flex;gap:8px;">
        <button type="button" class="btn btn-ghost btn-sm" id="rcp-dash">Go to My Dashboard</button>
        <button type="button" class="btn btn-primary btn-sm" id="rcp-close">Done</button>
      </div>
    `;
    openModal(`Receipt · ${b.id}`, body, foot);
    document.getElementById("rcp-print").addEventListener("click", () => window.print());
    document.getElementById("rcp-close").addEventListener("click", closeModal);
    document.getElementById("rcp-dash").addEventListener("click", () => { closeModal(); switchView("dashboard"); });
  }

  /* ==================== PILGRIM GUIDE ==================== */
  function renderGuide() {
    const lang = state.guideLang;
    const g = window.RS_DATA.guide[lang];
    const tab = state.guideTab;

    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b.dataset.lang === lang));

    const tabsEl = document.getElementById("guide-tabs");
    tabsEl.innerHTML = Object.entries(g.labels).map(([k, label]) =>
      `<button type="button" class="tab-btn${tab === k ? " active" : ""}" data-gtab="${k}">${esc(label)}</button>`
    ).join("");
    tabsEl.querySelectorAll(".tab-btn").forEach((b) => {
      b.addEventListener("click", () => { state.guideTab = b.dataset.gtab; saveState(); renderGuide(); });
    });

    const wrap = document.getElementById("guide-content");
    wrap.className = g.dir === "rtl" ? "guide-rtl" : "";

    if (tab === "steps" || tab === "hajj") {
      wrap.innerHTML = `<div style="display:grid;gap:12px;">${g[tab].map((s, i) => `
        <div class="step-item">
          <div class="step-num">${i + 1}</div>
          <div>
            <h3 style="font-size:21px;color:var(--primary);margin-bottom:4px;">${esc(s.title)}</h3>
            <p style="margin:0;color:var(--ink-secondary);font-size:14.5px;">${esc(s.body)}</p>
          </div>
        </div>`).join("")}</div>`;
    } else if (tab === "duas") {
      wrap.innerHTML = `<div class="split-2">${g.duas.map((d) => `
        <div class="card">
          <h4 style="margin-bottom:10px;">${esc(d.title)}</h4>
          <div class="dua-arabic">${esc(d.arabic)}</div>
          <p style="font-style:italic;color:var(--primary);font-size:13.5px;margin-bottom:6px;">${esc(d.translit)}</p>
          <p style="margin:0;font-size:14px;">${esc(d.meaning)}</p>
        </div>`).join("")}</div>`;
    } else if (tab === "packing") {
      wrap.innerHTML = `<div class="card">
        <p style="margin-bottom:14px;">Tick items as you pack. Progress is saved automatically in your browser.</p>
        <div class="split-2" style="gap:10px;">${g.packing.map((item, idx) => {
          const key = `pk-${idx}`;
          const done = Boolean(state.packingChecked[key]);
          return `<label class="checklist-item${done ? " done" : ""}">
            <input type="checkbox" data-pack-key="${key}" ${done ? "checked" : ""} />
            <span>${esc(item)}</span>
          </label>`;
        }).join("")}</div>
      </div>`;
      wrap.querySelectorAll("[data-pack-key]").forEach((cb) => {
        cb.addEventListener("change", () => {
          state.packingChecked[cb.dataset.packKey] = cb.checked;
          saveState();
          renderGuide();
        });
      });
    } else {
      wrap.innerHTML = `<div class="card">
        <h3 style="margin-bottom:12px;">${esc(g.labels.health)}</h3>
        <ul class="compliance-list" style="font-size:14.5px;gap:12px;">
          ${g.health.map((h) => `<li>${esc(h)}</li>`).join("")}
        </ul>
      </div>`;
    }
  }

  /* ==================== CUSTOMER DASHBOARD ==================== */
  function renderDashboard() {
    const el = document.getElementById("dashboard-content");
    if (!state.bookings.length) {
      el.innerHTML = `<div class="card" style="text-align:center;padding:36px;"><h3>No bookings yet</h3><p>Book a package or custom Umrah services to track payments, uploads and visa status here.</p></div>`;
      return;
    }

    el.innerHTML = `<div style="display:grid;gap:22px;">${state.bookings.map((b) => {
      const pkg = state.packages.find((p) => p.id === b.packageId) || state.packages[1];
      const balance = Math.max(0, b.totalAmount - b.paidAmount);
      const tlHtml = window.RS_DATA.visaStages.map((label, idx) => {
        const cls = idx < b.visaStage ? "done" : idx === b.visaStage ? "current" : "";
        return `<div class="tl-step ${cls}"><strong>Step ${idx + 1}</strong>${esc(label)}</div>`;
      }).join("");

      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:14px;">
            <div>
              <span class="badge ${balance === 0 ? "badge-success" : "badge-info"}">${esc(b.status)}</span>
              <h3 style="margin-top:8px;">${esc(b.packageTitle)}</h3>
              <div style="font-size:13px;color:var(--ink-muted);">Ref: <strong>${esc(b.id)}</strong> · ${esc(b.customerName)} · ${b.travellers} Pilgrim(s) · ${esc(b.departureCity)} (${esc(b.departureDate)})</div>
            </div>
            <div style="text-align:right;">
              <div style="font-size:12px;color:var(--ink-muted);">Balance Remaining</div>
              <div style="font-family:var(--font-serif);font-size:28px;font-weight:700;color:var(--primary);">${formatINR(balance)}</div>
              <div style="font-size:12px;color:var(--success);">Paid: ${formatINR(b.paidAmount)} / ${formatINR(b.totalAmount)}</div>
            </div>
          </div>

          <h4 style="font-size:14px;font-family:var(--font-sans);text-transform:uppercase;letter-spacing:0.05em;color:var(--ink-muted);margin:14px 0 6px;">Visa Status Tracker (Nusuk Masar Flow)</h4>
          <div class="timeline">${tlHtml}</div>

          <div class="split-3" style="margin-top:16px;">
            <div class="upload-drop">
              <strong style="font-size:13px;display:block;margin-bottom:4px;">Passport Scan (6+ mo valid)</strong>
              <span style="font-size:12px;color:var(--ink-muted);display:block;margin-bottom:8px;">${b.docs.passport ? "Uploaded: " + esc(b.docs.passport) : "JPG/PDF under 5 MB"}</span>
              <input type="file" accept=".pdf,.jpg,.jpeg,.png" data-doc-type="passport" data-bk-id="${esc(b.id)}" style="font-size:11.5px;max-width:100%;" />
            </div>
            <div class="upload-drop">
              <strong style="font-size:13px;display:block;margin-bottom:4px;">White-Background Photo</strong>
              <span style="font-size:12px;color:var(--ink-muted);display:block;margin-bottom:8px;">${b.docs.photo ? "Uploaded: " + esc(b.docs.photo) : "Recent passport-size photo"}</span>
              <input type="file" accept=".jpg,.jpeg,.png" data-doc-type="photo" data-bk-id="${esc(b.id)}" style="font-size:11.5px;max-width:100%;" />
            </div>
            <div class="card card-tint" style="padding:14px;">
              <strong style="font-size:13px;color:var(--primary);display:block;margin-bottom:4px;">Assigned Group Leader</strong>
              <div style="font-size:13px;">${esc(pkg.leader.name)}</div>
              <div style="font-size:12px;color:var(--ink-muted);margin-bottom:6px;">${esc(pkg.leader.languages)}</div>
              <div style="font-size:12.5px;font-weight:600;">${esc(pkg.leader.phone)}</div>
            </div>
          </div>

          <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;padding-top:14px;border-top:1px solid var(--border);">
            <button type="button" class="btn btn-outline btn-sm" data-view-rcp="${esc(b.id)}">View / Print Receipt</button>
            ${balance > 0 ? `<button type="button" class="btn btn-primary btn-sm" data-pay-inst="${esc(b.id)}">Pay Demo Instalment (${formatINR(Math.min(balance, Math.ceil(balance / 2)))})</button>` : ""}
          </div>
        </div>
      `;
    }).join("")}</div>`;

    el.querySelectorAll("[data-doc-type]").forEach((input) => {
      input.addEventListener("change", () => {
        const file = input.files && input.files[0];
        if (!file) return;
        const bk = state.bookings.find((x) => x.id === input.dataset.bkId);
        if (!bk) return;
        bk.docs[input.dataset.docType] = file.name;
        if (bk.visaStage === 0 && bk.docs.passport && bk.docs.photo) bk.visaStage = 1;
        saveState();
        showToast(`Attached ${file.name} locally for ${bk.id}.`);
        renderDashboard();
      });
    });
    el.querySelectorAll("[data-view-rcp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bk = state.bookings.find((x) => x.id === btn.dataset.viewRcp);
        if (bk) openReceiptModal(bk);
      });
    });
    el.querySelectorAll("[data-pay-inst]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const bk = state.bookings.find((x) => x.id === btn.dataset.payInst);
        if (!bk) return;
        const bal = bk.totalAmount - bk.paidAmount;
        const pay = Math.min(bal, Math.ceil(bal / 2));
        bk.paidAmount += pay;
        if (bk.paidAmount >= bk.totalAmount) bk.status = "Confirmed — Paid in Full";
        saveState();
        showToast(`Demo payment of ${formatINR(pay)} recorded for ${bk.id}.`);
        renderDashboard();
      });
    });
  }

  /* ==================== ADMIN PANEL ==================== */
  function renderAdmin() {
    const totalRev = state.bookings.reduce((s, b) => s + b.paidAmount, 0);
    const totalSeats = state.packages.reduce((s, p) => s + p.seatsLeft, 0);
    const pendingVisa = state.bookings.filter((b) => b.visaStage < 4).length;

    document.getElementById("admin-kpis").innerHTML = `
      <div class="kpi-card"><div class="kpi-label">Active Bookings</div><div class="kpi-value">${state.bookings.length}</div><div class="kpi-sub">Tracked locally</div></div>
      <div class="kpi-card"><div class="kpi-label">Collected Payments</div><div class="kpi-value">${formatINR(totalRev)}</div><div class="kpi-sub">Deposits &amp; instalments</div></div>
      <div class="kpi-card"><div class="kpi-label">Seats Available</div><div class="kpi-value">${totalSeats}</div><div class="kpi-sub">Across ${state.packages.length} packages</div></div>
      <div class="kpi-card"><div class="kpi-label">Pending Visas / Enquiries</div><div class="kpi-value">${pendingVisa} / ${state.enquiries.length}</div><div class="kpi-sub">Awaiting E-Visa or reply</div></div>
    `;

    document.querySelectorAll("#admin-tabs .tab-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.atab === state.adminTab);
    });

    const content = document.getElementById("admin-content");
    if (state.adminTab === "bookings") {
      content.innerHTML = `<div class="table-wrap"><table>
        <thead><tr><th>Ref &amp; Pilgrim</th><th>Package &amp; Date</th><th>Paid / Total</th><th>Visa Stage</th><th>Status &amp; Actions</th></tr></thead>
        <tbody>${state.bookings.map((b) => `
          <tr>
            <td><strong>${esc(b.id)}</strong><br/>${esc(b.customerName)}<br/><small>${esc(b.phone)}</small></td>
            <td>${esc(b.packageTitle)}<br/><small>${esc(b.departureCity)} · ${esc(b.departureDate)} · ${b.travellers} pax</small></td>
            <td><strong>${formatINR(b.paidAmount)}</strong> / ${formatINR(b.totalAmount)}</td>
            <td><span class="badge badge-info">${esc(window.RS_DATA.visaStages[b.visaStage] || "Done")}</span></td>
            <td>
              <div style="display:flex;gap:6px;flex-wrap:wrap;">
                ${b.visaStage < 4 ? `<button type="button" class="btn btn-primary btn-sm" data-adv-visa="${esc(b.id)}">Advance Visa</button>` : ""}
                ${b.status !== "Refund Requested" ? `<button type="button" class="btn btn-outline btn-sm" data-refund-bk="${esc(b.id)}">Mark Refund</button>` : `<span class="badge badge-danger">Refund</span>`}
              </div>
            </td>
          </tr>
        `).join("")}</tbody>
      </table></div>`;

      content.querySelectorAll("[data-adv-visa]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bk = state.bookings.find((x) => x.id === btn.dataset.advVisa);
          if (!bk) return;
          bk.visaStage = Math.min(4, bk.visaStage + 1);
          saveState(); showToast(`${bk.id} moved to: ${window.RS_DATA.visaStages[bk.visaStage]}`); renderAdmin();
        });
      });
      content.querySelectorAll("[data-refund-bk]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const bk = state.bookings.find((x) => x.id === btn.dataset.refundBk);
          if (!bk) return;
          bk.status = "Refund Requested";
          saveState(); showToast(`Refund flagged for ${bk.id}`); renderAdmin();
        });
      });
    } else if (state.adminTab === "packages") {
      content.innerHTML = `
        <div class="table-wrap" style="margin-bottom:20px;"><table>
          <thead><tr><th>Package</th><th>Tier</th><th>Price (₹)</th><th>Seats Left</th><th>Actions</th></tr></thead>
          <tbody>${state.packages.map((p) => `
            <tr>
              <td><strong>${esc(p.title)}</strong><br/><small>${p.days} days · ${p.haramDistance}m Haram</small></td>
              <td>${esc(p.tier)}</td>
              <td><input type="number" data-edit-price="${esc(p.id)}" value="${p.price}" style="width:110px;padding:5px 8px;border:1px solid var(--border-strong);border-radius:6px;" /></td>
              <td><input type="number" data-edit-seats="${esc(p.id)}" value="${p.seatsLeft}" style="width:74px;padding:5px 8px;border:1px solid var(--border-strong);border-radius:6px;" /></td>
              <td><button type="button" class="btn btn-primary btn-sm" data-save-pkg="${esc(p.id)}">Save</button></td>
            </tr>
          `).join("")}</tbody>
        </table></div>
        <div class="card">
          <h4>Add New Package</h4>
          <form id="add-pkg-form" class="search-grid" style="margin-top:12px;">
            <div class="field"><label>Package Title</label><input id="np-title" required placeholder="e.g. Winter Break Umrah" /></div>
            <div class="field"><label>Tier</label><select id="np-tier"><option>Economy</option><option>Standard</option><option>Premium</option><option>Ramadan</option><option>Family</option><option>Senior</option><option>Hajj</option></select></div>
            <div class="field"><label>Days</label><input id="np-days" type="number" value="12" min="5" max="40" required /></div>
            <div class="field"><label>Price (₹)</label><input id="np-price" type="number" value="109000" required /></div>
            <div class="field"><label>Seats</label><input id="np-seats" type="number" value="20" required /></div>
            <button type="submit" class="btn btn-primary btn-sm">Add</button>
          </form>
        </div>
      `;
      content.querySelectorAll("[data-save-pkg]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.savePkg;
          const pkg = state.packages.find((x) => x.id === id);
          if (!pkg) return;
          pkg.price = Number(document.querySelector(`[data-edit-price="${id}"]`).value) || pkg.price;
          pkg.seatsLeft = Math.max(0, Number(document.querySelector(`[data-edit-seats="${id}"]`).value) || 0);
          saveState(); renderPackages(); renderAdmin(); showToast(`Updated ${pkg.title}`);
        });
      });
      document.getElementById("add-pkg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const title = document.getElementById("np-title").value.trim();
        const tier = document.getElementById("np-tier").value;
        state.packages.push({
          id: "custom-" + Date.now(),
          title,
          type: tier === "Hajj" ? "Hajj" : "Umrah",
          tier,
          days: Number(document.getElementById("np-days").value) || 12,
          price: Number(document.getElementById("np-price").value) || 109000,
          haramDistance: 450,
          madinahDistance: 300,
          makkahHotel: "Partner Assigned 4★ Hotel",
          madinahHotel: "Partner Assigned 4★ Hotel",
          cities: ["Chennai", "Mumbai", "Hyderabad"],
          nextDates: ["2027-03-15"],
          seatsLeft: Number(document.getElementById("np-seats").value) || 20,
          rating: 5.0,
          reviews: 1,
          art: "madinah",
          operator: "Partner Operator (Verify ID)",
          operatorRef: "Nusuk Masar Ref: [ADD-ID]",
          inclusions: ["Flight", "Hotel", "Visa", "Transport", "Food", "Ziyarat"],
          refundSummary: "Standard partner refund terms apply.",
          leader: { name: "Assigned Coordinator", languages: "Tamil, English, Urdu, Hindi", phone: "+91 98400 00000" }
        });
        saveState(); refreshEnquiryPackages(); renderPackages(); renderAdmin(); showToast(`Added "${title}" to live catalog!`);
      });
    } else {
      content.innerHTML = `<div class="table-wrap"><table>
        <thead><tr><th>Enquiry</th><th>Contact</th><th>Interest</th><th>Notes</th></tr></thead>
        <tbody>${state.enquiries.map((q) => `
          <tr>
            <td><strong>${esc(q.id)}</strong><br/><small>${esc(q.createdAt)}</small></td>
            <td><strong>${esc(q.name)}</strong><br/>${esc(q.phone)}<br/><small>${esc(q.city)} · ${esc(q.lang)}</small></td>
            <td>${esc(q.pkg)}<br/><small>${q.travellers} pax · ${esc(q.month)}</small></td>
            <td>${esc(q.message || "—")}</td>
          </tr>
        `).join("")}</tbody>
      </table></div>`;
    }
  }

  function exportCSV() {
    const headers = ["Ref", "Name", "Phone", "Package", "City", "Date", "Travellers", "TotalINR", "PaidINR", "Status", "VisaStage"];
    const lines = [headers.join(",")].concat(
      state.bookings.map((b) => [
        b.id, b.customerName, b.phone, b.packageTitle, b.departureCity, b.departureDate,
        b.travellers, b.totalAmount, b.paidAmount, b.status, window.RS_DATA.visaStages[b.visaStage] || ""
      ].map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
    );
    const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "rs-haji-umra-bookings.csv";
    a.click();
    showToast("Bookings CSV exported.");
  }

  /* Bind Global Listeners */
  function bindEvents() {
    document.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (el.tagName === "A") e.preventDefault();
        switchView(el.dataset.nav);
      });
    });

    document.getElementById("mobile-menu-btn").addEventListener("click", () => {
      const nav = document.getElementById("main-nav");
      const open = nav.classList.toggle("open");
      document.getElementById("mobile-menu-btn").setAttribute("aria-expanded", String(open));
    });

    document.getElementById("search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      renderPackages();
      document.getElementById("packages").scrollIntoView({ behavior: "smooth" });
    });

    document.querySelectorAll("#search-form select").forEach((s) => s.addEventListener("change", renderPackages));
    document.getElementById("sort-select").addEventListener("change", renderPackages);
    document.getElementById("reset-filters-btn").addEventListener("click", resetFilters);

    document.getElementById("tier-pills").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      activeTier = btn.dataset.tier;
      document.querySelectorAll(".filter-pill").forEach((b) => b.classList.toggle("active", b.dataset.tier === activeTier));
      renderPackages();
    });

    document.getElementById("hero-custom-btn").addEventListener("click", () => openBookingModal(state.packages[1].id, true));
    document.getElementById("open-customizer-banner-btn").addEventListener("click", () => openBookingModal(state.packages[1].id, true));
    document.getElementById("dash-new-booking-btn").addEventListener("click", () => openBookingModal(state.packages[1].id, false));

    document.getElementById("open-compare-btn").addEventListener("click", openCompareModal);
    document.getElementById("clear-compare-btn").addEventListener("click", () => {
      compareIds = []; updateCompareBar(); renderPackages();
    });

    document.getElementById("modal-close-btn").addEventListener("click", closeModal);
    document.getElementById("modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "modal-backdrop") closeModal();
    });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

    document.querySelectorAll(".lang-btn").forEach((b) => {
      b.addEventListener("click", () => { state.guideLang = b.dataset.lang; saveState(); renderGuide(); });
    });

    document.querySelectorAll("#admin-tabs .tab-btn").forEach((b) => {
      b.addEventListener("click", () => { state.adminTab = b.dataset.atab; saveState(); renderAdmin(); });
    });

    document.getElementById("export-csv-btn").addEventListener("click", exportCSV);
    document.getElementById("reset-demo-btn").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = loadState();
      compareIds = [];
      updateCompareBar();
      refreshEnquiryPackages();
      renderPackages();
      renderAdmin();
      showToast("Demo data restored to defaults.");
    });

    document.getElementById("enquiry-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const enq = {
        id: "ENQ-" + Math.floor(1000 + Math.random() * 8999),
        name: document.getElementById("enq-name").value.trim(),
        phone: document.getElementById("enq-phone").value.trim(),
        city: document.getElementById("enq-city").value,
        lang: document.getElementById("enq-lang").value,
        pkg: document.getElementById("enq-pkg").value,
        travellers: Number(document.getElementById("enq-travellers").value) || 1,
        month: document.getElementById("enq-month").value.trim() || "Flexible",
        message: document.getElementById("enq-msg").value.trim(),
        createdAt: new Date().toISOString().slice(0, 10)
      };
      state.enquiries.unshift(enq);
      saveState();
      e.target.reset();
      showToast(`JazakAllah! Enquiry ${enq.id} saved — see Admin Panel > Enquiries.`);
    });
  }

  initChrome();
  bindEvents();
  renderPackages();
})();
