/* ============================================================
   CredCare workspace prototype
   Three views over one state: hospital, professional, patient.
   State is local (localStorage), so every action survives a reload.
   ============================================================ */

const KEY = "credcare-workspace-v1";

const ICON = {
  plus: '<path d="M8 3v10M3 8h10"/>',
  check: '<path d="M3 8.5 6.2 12 13 4.5"/>',
  clock: '<circle cx="8" cy="8" r="6"/><path d="M8 5v3.2l2.1 1.4"/>',
  shield:
    '<path d="M8 2.2 13 3.8v4.3c0 2.6-2 4.4-5 5.3-3-.9-5-2.7-5-5.3V3.8z"/><path d="M6 8.1 7.4 9.5 10.2 6.7"/>',
  calendar:
    '<rect x="2.5" y="4" width="11" height="9.5" rx="1.5"/><path d="M2.5 7h11M5.5 2.5v3M10.5 2.5v3"/>',
  user: '<circle cx="8" cy="5.6" r="2.4"/><path d="M3.6 13.4c.6-2.2 2.3-3.4 4.4-3.4s3.8 1.2 4.4 3.4"/>',
  building:
    '<path d="M3 13V5.5A1.5 1.5 0 0 1 4.5 4h4A1.5 1.5 0 0 1 10 5.5V13"/><path d="M10 8h1.5A1.5 1.5 0 0 1 13 9.5V13M2 13h12M5.5 7h1.5M5.5 10h1.5"/>',
};

function icon(name, cls = "") {
  return `<svg class="icon ${cls}" viewBox="0 0 16 16" aria-hidden="true">${ICON[name]}</svg>`;
}

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const inr = (n) => "₹" + Number(n).toLocaleString("en-IN");

/* ---------- seed ---------- */

const seed = () => ({
  role: "hospital",
  filter: "open",
  selectedReq: "RQ-118",
  reqSeq: 119,
  availability: [true, true, true, true, true, false, false],
  patientRating: 0,

  professionals: [
    {
      id: "p1",
      name: "Dr. R. Kulkarni",
      initials: "RK",
      role: "Anaesthetist",
      specialty: "Critical care",
      exp: 9,
      rate: 2400,
      city: "Gurugram",
      available: true,
      verified: true,
      rating: 4.8,
      ratings: 12,
      reg: "HMC 48219",
    },
    {
      id: "p2",
      name: "Sr. A. Prasad",
      initials: "AP",
      role: "ICU nurse",
      specialty: "Critical care",
      exp: 6,
      rate: 900,
      city: "Delhi",
      available: true,
      verified: true,
      rating: 4.9,
      ratings: 31,
      reg: "DNC 73104",
    },
    {
      id: "p3",
      name: "Dr. M. Iqbal",
      initials: "MI",
      role: "Pulmonologist",
      specialty: "Pulmonology",
      exp: 11,
      rate: 2800,
      city: "Noida",
      available: true,
      verified: true,
      rating: 4.7,
      ratings: 18,
      reg: "DMC 55208",
    },
    {
      id: "p4",
      name: "Dr. S. Nair",
      initials: "SN",
      role: "Physician",
      specialty: "General medicine",
      exp: 7,
      rate: 1600,
      city: "Gurugram",
      available: true,
      verified: true,
      rating: 4.6,
      ratings: 9,
      reg: "HMC 61047",
    },
    {
      id: "p5",
      name: "Ms. K. Bose",
      initials: "KB",
      role: "OT nurse",
      specialty: "Surgical",
      exp: 5,
      rate: 850,
      city: "Delhi",
      available: false,
      verified: true,
      rating: 4.8,
      ratings: 22,
      reg: "DNC 69412",
    },
    {
      id: "p6",
      name: "Dr. A. Verma",
      initials: "AV",
      role: "Radiologist",
      specialty: "Diagnostics",
      exp: 12,
      rate: 3200,
      city: "Gurugram",
      available: false,
      verified: true,
      rating: 4.9,
      ratings: 26,
      reg: "HMC 33871",
    },
    {
      id: "p7",
      name: "Dr. T. Menon",
      initials: "TM",
      role: "Paediatrician",
      specialty: "Paediatrics",
      exp: 8,
      rate: 2200,
      city: "Noida",
      available: true,
      verified: true,
      rating: 4.5,
      ratings: 14,
      reg: "DMC 72035",
    },
  ],

  requisitions: [
    {
      id: "RQ-118",
      title: "ICU night cover",
      specialty: "Critical care",
      model: "Scheduled",
      when: "Tonight, 20:00",
      hours: 12,
      vacancies: 2,
      rate: 900,
      age: "Today",
    },
    {
      id: "RQ-117",
      title: "Anaesthetist for OT list",
      specialty: "Critical care",
      model: "Scheduled",
      when: "Thu 12 Dec, 08:00",
      hours: 8,
      vacancies: 1,
      rate: 2400,
      age: "Yesterday",
    },
    {
      id: "RQ-114",
      title: "Radiology cover",
      specialty: "Diagnostics",
      model: "Emergency",
      when: "Sat 14 Dec, 06:00",
      hours: 6,
      vacancies: 1,
      rate: 3200,
      age: "Today",
    },
    {
      id: "RQ-115",
      title: "Pulmonology locum",
      specialty: "Pulmonology",
      model: "Temporary",
      when: "6–20 Dec",
      hours: 0,
      vacancies: 0,
      rate: 2800,
      age: "3 days ago",
    },
    {
      id: "RQ-113",
      title: "OT list, day shift",
      specialty: "Surgical",
      model: "Scheduled",
      when: "Tue 10 Dec, 08:00",
      hours: 8,
      vacancies: 0,
      rate: 850,
      age: "4 days ago",
    },
    {
      id: "RQ-112",
      title: "ICU day cover",
      specialty: "Critical care",
      model: "Scheduled",
      when: "Mon 9 Dec, 08:00",
      hours: 12,
      vacancies: 0,
      rate: 900,
      age: "5 days ago",
    },
  ],

  assignments: [
    { reqId: "RQ-115", proId: "p3", status: "Confirmed" },
    { reqId: "RQ-113", proId: "p5", status: "Confirmed" },
    { reqId: "RQ-112", proId: "p2", status: "Completed" },
  ],

  offers: [
    {
      id: "OF-1",
      title: "Anaesthetist, OT list",
      hospital: "Sunrise Multispecialty",
      when: "Fri 13 Dec, 08:00",
      hours: 8,
      rate: 2400,
    },
    {
      id: "OF-2",
      title: "ICU night cover",
      hospital: "Sunrise Multispecialty",
      when: "Sat 14 Dec, 20:00",
      hours: 12,
      rate: 900,
    },
  ],

  myShifts: [
    { id: "SH-1", title: "Anaesthetist, OT list", when: "Wed 11 Dec, 08:00", hours: 8, rate: 2400, status: "Confirmed" },
    { id: "SH-2", title: "ICU night cover", when: "Tue 10 Dec, 20:00", hours: 12, rate: 900, status: "Completed" },
  ],

  visit: {
    proId: "p3",
    when: "Thu 12 Dec, 10:30",
    mode: "In person",
    status: "Confirmed",
    reason: "Follow-up, pulmonary function review",
  },

  patient: { name: "Aditi Sharma", initials: "AS", id: "PT-2291", age: 34 },
});

/* ---------- state ---------- */

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seed();
    const saved = JSON.parse(raw);
    return { ...seed(), ...saved };
  } catch {
    return seed();
  }
}

let state = load();

function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage unavailable: prototype stays in memory */
  }
}

const pro = (id) => state.professionals.find((p) => p.id === id);
const req = (id) => state.requisitions.find((r) => r.id === id);

/* ---------- small builders ---------- */

function kpi(label, value, meta, accent = false) {
  return `<div class="kpi">
    <p class="kpi__label">${label}</p>
    <p class="kpi__value">${value}</p>
    <p class="kpi__meta${accent ? " kpi__meta--accent" : ""}">${meta}</p>
  </div>`;
}

function verifiedPill(text = "Verified", muted = false) {
  return `<span class="verified${muted ? " verified--muted" : ""}">${icon("check")}${text}</span>`;
}

function emptyState(title, text) {
  return `<div class="empty"><p class="empty__title">${title}</p><p class="empty__text">${text}</p></div>`;
}

/* ---------- hospital ---------- */

function filteredReqs() {
  const { requisitions, filter } = state;
  if (filter === "filled") return requisitions.filter((r) => r.vacancies === 0);
  if (filter === "all") return requisitions;
  return requisitions.filter((r) => r.vacancies > 0);
}

function reqListHTML() {
  const list = filteredReqs();
  if (!list.length) return emptyState("Nothing here", "No requisitions in this state right now.");

  return `<ul class="req-list">${list
    .map((r) => {
      const open = r.vacancies > 0;
      return `<li>
        <button type="button" class="req" data-action="select-req" data-req="${r.id}"
          aria-current="${state.selectedReq === r.id}">
          <span class="req__top">
            <span class="req__id">${r.id} · ${esc(r.age)}</span>
            <span class="req__state${open ? "" : " req__state--filled"}">${
        open ? `${r.vacancies} ${r.vacancies === 1 ? "vacancy" : "vacancies"}` : "Filled"
      }</span>
          </span>
          <span class="req__title">${esc(r.title)}</span>
          <span class="req__meta">${esc(r.specialty)} · ${esc(r.model)} · ${esc(r.when)}</span>
        </button>
      </li>`;
    })
    .join("")}</ul>`;
}

function detailHTML() {
  const r = req(state.selectedReq);
  if (!r) {
    return `${emptyHeader("Requisition")}${emptyState(
      "Select a requisition",
      "Pick a requirement to see matched professionals and confirm cover."
    )}`;
  }

  const assigned = state.assignments.filter((a) => a.reqId === r.id);
  const matches = state.professionals
    .filter((p) => p.specialty === r.specialty)
    .sort((a, b) => Number(b.available) - Number(a.available));

  const people = matches.length
    ? matches
        .map((p) => {
          const already = assigned.some((a) => a.proId === p.id);
          const canConfirm = r.vacancies > 0 && p.available && !already;
          return `<li class="person">
            <span class="person__avatar" aria-hidden="true">${p.initials}</span>
            <span>
              <span class="person__name">${esc(p.name)}</span>
              <span class="person__meta">${esc(p.role)} · ${p.exp} years · ${
            p.available ? "Available" : `Busy · ${esc(p.city)}`
          }</span>
            </span>
            <span class="person__actions">
              ${
                already
                  ? verifiedPill("Confirmed")
                  : `<button type="button" class="btn btn--sm${canConfirm ? " btn--primary" : ""}"
                       data-action="confirm" data-req="${r.id}" data-pro="${p.id}" ${
                      canConfirm ? "" : "disabled"
                    }>${p.available ? "Confirm" : "Unavailable"}</button>`
              }
            </span>
          </li>`;
        })
        .join("")
    : emptyState("No matches yet", "No verified professional holds this specialty in the network.");

  return `
    <div class="panel__head">
      <h2>Requisition detail</h2>
      <span class="panel__note">${r.vacancies > 0 ? "Open" : "Filled"}</span>
    </div>
    <div class="detail">
      <div class="detail__head">
        <p class="detail__id">${r.id}</p>
        <p class="detail__title">${esc(r.title)}</p>
      </div>
      <dl class="detail__fields">
        <div><dt>Specialty</dt><dd>${esc(r.specialty)}</dd></div>
        <div><dt>Hiring model</dt><dd>${esc(r.model)}</dd></div>
        <div><dt>Shift</dt><dd>${esc(r.when)}</dd></div>
        <div><dt>Hours</dt><dd>${r.hours ? r.hours + " hours" : "Fixed term"}</dd></div>
        <div><dt>Vacancies</dt><dd>${r.vacancies}</dd></div>
        <div><dt>Shift rate</dt><dd>${inr(r.rate)}</dd></div>
      </dl>
      <p class="detail__section">
        <span>Matched professionals</span>
        <span>${matches.length} verified</span>
      </p>
      <ul class="people">${people}</ul>
    </div>`;
}

function emptyHeader(title) {
  return `<div class="panel__head"><h2>${title}</h2></div>`;
}

function rosterHTML() {
  const rows = state.assignments
    .map((a) => {
      const r = req(a.reqId);
      const p = pro(a.proId);
      if (!r || !p) return "";
      return `<tr>
        <td>${esc(r.title)}</td>
        <td>${esc(p.name)}</td>
        <td>${esc(p.specialty)}</td>
        <td>${esc(r.when)}</td>
        <td>${a.status}</td>
      </tr>`;
    })
    .join("");

  return `<section class="panel">
    <div class="panel__head">
      <h2>Roster this week</h2>
      <span class="panel__note">${state.assignments.length} confirmed</span>
    </div>
    <div class="table-scroll">
      <table class="table">
        <thead>
          <tr><th>Shift</th><th>Professional</th><th>Specialty</th><th>When</th><th>Status</th></tr>
        </thead>
        <tbody>${rows}</tbody>
      </table>
    </div>
  </section>`;
}

function hospitalHTML() {
  const open = state.requisitions.filter((r) => r.vacancies > 0);
  const vacancies = open.reduce((sum, r) => sum + r.vacancies, 0);
  const available = state.professionals.filter((p) => p.available).length;
  const filled = state.requisitions.filter((r) => r.vacancies === 0).length;
  const specialties = new Set(open.map((r) => r.specialty)).size;
  const tonight = open.filter((r) => r.when.startsWith("Tonight")).reduce((sum, r) => sum + r.vacancies, 0);

  return `
  <div class="page-head">
    <div>
      <p class="page-eyebrow">Hospital workspace</p>
      <h1 class="page-title">Staffing overview</h1>
      <p class="page-sub">Sunrise Multispecialty · Gurugram · 42 beds</p>
    </div>
    <div class="page-actions">
      <button type="button" class="btn btn--primary" data-action="open-requirement">
        ${icon("plus")}New requirement
      </button>
    </div>
  </div>

  <div class="kpis">
    ${kpi("Open requisitions", open.length, `Across ${specialties} ${specialties === 1 ? "specialty" : "specialties"}`)}
    ${kpi("Vacancies to fill", vacancies, vacancies ? `${tonight} for tonight` : "All covered")}
    ${kpi("Verified and available", available, `of ${state.professionals.length} in the network`, true)}
    ${kpi("Filled this month", filled, "In the roster")}
  </div>

  <div class="split">
    <section class="panel">
      <div class="panel__head">
        <h2>Requisitions</h2>
        <div class="tabs" role="tablist" aria-label="Filter requisitions">
          ${["open", "filled", "all"]
            .map(
              (f) =>
                `<button type="button" role="tab" data-action="filter" data-filter="${f}"
                  aria-selected="${state.filter === f}">${f[0].toUpperCase() + f.slice(1)}</button>`
            )
            .join("")}
        </div>
      </div>
      ${reqListHTML()}
    </section>
    <section class="panel">${detailHTML()}</section>
  </div>

  ${rosterHTML()}`;
}

/* ---------- professional ---------- */

function professionalHTML() {
  const me = pro("p1");
  const earnings = state.myShifts.reduce((sum, s) => sum + s.rate, 0);
  const offers = state.offers;

  const offerRows = offers.length
    ? offers
        .map(
          (o) => `<li class="offer">
            <div class="offer__top">
              <span class="offer__title">${esc(o.title)}</span>
              <span class="offer__rate">${inr(o.rate)}</span>
            </div>
            <span class="offer__meta">${esc(o.hospital)} · ${esc(o.when)} · ${o.hours} hours</span>
            <div class="offer__actions">
              <button type="button" class="btn btn--sm btn--primary" data-action="accept" data-offer="${o.id}">Accept shift</button>
              <button type="button" class="btn btn--sm btn--quiet" data-action="decline" data-offer="${o.id}">Decline</button>
            </div>
          </li>`
        )
        .join("")
    : `<li>${emptyState("No open offers", "New offers appear here when a hospital matches your specialty and availability.")}</li>`;

  const shiftRows = state.myShifts
    .map(
      (s) => `<li class="person">
        <span class="person__avatar" aria-hidden="true">${icon("calendar")}</span>
        <span>
          <span class="person__name">${esc(s.title)}</span>
          <span class="person__meta">${esc(s.when)} · ${s.hours} hours · ${inr(s.rate)}</span>
        </span>
        <span class="person__actions">${verifiedPill(s.status === "Completed" ? "Completed" : "Confirmed", s.status === "Completed")}</span>
      </li>`
    )
    .join("");

  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const dayCells = days
    .map(
      (d, i) => `<button type="button" class="day" data-action="toggle-day" data-day="${i}"
        aria-pressed="${state.availability[i]}">
        ${d}<span>${10 + i}</span>
      </button>`
    )
    .join("");

  return `
  <div class="page-head">
    <div>
      <p class="page-eyebrow">Professional workspace</p>
      <h1 class="page-title">${esc(me.name)}</h1>
      <p class="page-sub">${esc(me.role)} · ${esc(me.specialty)} · ${me.exp} years · ${esc(me.city)}</p>
    </div>
    <div class="page-actions">
      ${verifiedPill("Registration checked")}
      <button type="button" class="btn" data-action="toggle-availability" aria-pressed="${me.available}">
        ${me.available ? "Available tonight" : "Not available"}
      </button>
    </div>
  </div>

  <div class="kpis">
    ${kpi("Verification", "Verified", `Registration ${esc(me.reg)}`, true)}
    ${kpi("Shifts this month", state.myShifts.length, "Two completed, one upcoming")}
    ${kpi("Earnings this month", inr(earnings), "Paid on completion")}
    ${kpi("Rating", me.rating.toFixed(1), `${me.ratings} ratings from hospitals`)}
  </div>

  <div class="split">
    <section class="panel">
      <div class="panel__head">
        <h2>Shift offers</h2>
        <span class="panel__note">${offers.length} waiting</span>
      </div>
      <ul class="offers">${offerRows}</ul>
    </section>

    <section class="panel">
      <div class="panel__head">
        <h2>My shifts</h2>
        <span class="panel__note">${state.myShifts.length} booked</span>
      </div>
      <ul class="people" style="padding: 4px 16px 16px">${shiftRows}</ul>
    </section>
  </div>

  <section class="panel">
    <div class="panel__head">
      <h2>Availability</h2>
      <span class="panel__note">Feeds matching for scheduled and emergency staffing</span>
    </div>
    <div class="days">${dayCells}</div>
  </section>`;
}

/* ---------- patient ---------- */

function patientHTML() {
  const visit = state.visit;
  const doctor = pro(visit.proId);
  const rating = state.patientRating;

  const careTeam = ["p3", "p1", "p4"]
    .map(pro)
    .filter(Boolean)
    .map(
      (p) => `<li class="person">
        <span class="person__avatar" aria-hidden="true">${p.initials}</span>
        <span>
          <span class="person__name">${esc(p.name)}</span>
          <span class="person__meta">${esc(p.role)} · ${esc(p.specialty)} · ${p.exp} years</span>
        </span>
        <span class="person__actions">${verifiedPill()}</span>
      </li>`
    )
    .join("");

  const stars = [1, 2, 3, 4, 5]
    .map(
      (n) => `<button type="button" class="star" data-action="rate" data-value="${n}"
        data-filled="${n <= rating}" aria-label="${n} of 5" aria-pressed="${n <= rating}">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.6l2.2 4.5 5 .7-3.6 3.5.8 5-4.4-2.4-4.4 2.4.8-5L2.8 7.8l5-.7z"/></svg>
      </button>`
    )
    .join("");

  return `
  <div class="page-head">
    <div>
      <p class="page-eyebrow">Patient view</p>
      <h1 class="page-title">Your care team</h1>
      <p class="page-sub">${esc(state.patient.name)} · ${esc(state.patient.id)} · Sunrise Multispecialty</p>
    </div>
    <div class="page-actions">
      ${verifiedPill("Professionals verified")}
    </div>
  </div>

  <div class="split">
    <section class="panel">
      <div class="panel__head">
        <h2>Upcoming consultation</h2>
        <span class="panel__note">${visit.status}</span>
      </div>
      <div class="visit">
        <div>
          <p class="visit__when">${esc(visit.when)} · ${esc(visit.mode)}</p>
          <p class="visit__title">${esc(doctor.name)}</p>
          <p class="page-sub">${esc(doctor.role)} · ${esc(doctor.specialty)} · ${esc(visit.reason)}</p>
        </div>

        <div class="credential">
          <div class="credential__line"><span>Registration</span><strong>${esc(doctor.reg)}</strong></div>
          <div class="credential__line"><span>Credentials checked</span>${verifiedPill("Verified")}</div>
          <div class="credential__line"><span>Hospital rating</span><strong>${doctor.rating.toFixed(1)} / 5 · ${doctor.ratings} ratings</strong></div>
        </div>

        <dl class="visit__rows">
          <div class="visit__row"><dt>Patient</dt><dd>${esc(state.patient.name)}, ${state.patient.age}</dd></div>
          <div class="visit__row"><dt>Department</dt><dd>${esc(doctor.specialty)}</dd></div>
          <div class="visit__row"><dt>Status</dt><dd>${visit.status}</dd></div>
        </dl>
      </div>
    </section>

    <div style="display: grid; gap: 12px">
      <section class="panel">
        <div class="panel__head">
          <h2>Care team</h2>
          <span class="panel__note">3 professionals</span>
        </div>
        <ul class="people" style="padding: 4px 16px 16px">${careTeam}</ul>
      </section>

      <section class="panel">
        <div class="panel__head">
          <h2>Rate the last visit</h2>
          <span class="panel__note">Shared with the professional</span>
        </div>
        <div class="rating">
          <div class="stars" role="group" aria-label="Rate the last visit">${stars}</div>
          <p class="rating__note">${
            rating
              ? `Saved. You rated this visit ${rating} of 5.`
              : "Ratings are two-way. Hospitals see them before confirming a shift."
          }</p>
        </div>
      </section>
    </div>
  </div>`;
}

/* ---------- render ---------- */

function render() {
  const counts = {
    hospital: state.requisitions.filter((r) => r.vacancies > 0).length,
    professional: state.offers.length,
    patient: 1,
  };

  document.querySelectorAll("#roleNav .sidenav__item").forEach((btn) => {
    btn.setAttribute("aria-current", btn.dataset.role === state.role ? "true" : "false");
  });

  document.querySelectorAll("[data-count]").forEach((el) => {
    const value = counts[el.dataset.count];
    el.textContent = value ? String(value) : "";
  });

  document.querySelectorAll(".view").forEach((view) => {
    view.hidden = view.dataset.view !== state.role;
  });

  const crumb = { hospital: "Hospital", professional: "Professional", patient: "Patient" }[state.role];
  const avatar = { hospital: "RS", professional: "RK", patient: state.patient.initials }[state.role];
  document.getElementById("viewCrumb").textContent = crumb;
  document.getElementById("topAvatar").textContent = avatar;

  document.getElementById("hospitalView").innerHTML = hospitalHTML();
  document.getElementById("professionalView").innerHTML = professionalHTML();
  document.getElementById("patientView").innerHTML = patientHTML();
}

/* ---------- toast ---------- */

let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2400);
}

/* ---------- actions ---------- */

function confirmAssignment(reqId, proId) {
  const r = req(reqId);
  const p = pro(proId);
  if (!r || !p || r.vacancies < 1 || !p.available) return;

  r.vacancies -= 1;
  state.assignments.push({ reqId, proId, status: "Confirmed" });

  if (proId === "p1") {
    state.myShifts.push({
      id: "SH-" + Date.now(),
      title: r.title,
      when: r.when,
      hours: r.hours,
      rate: r.rate,
      status: "Confirmed",
    });
    state.offers = state.offers.filter((o) => o.title !== r.title);
  }

  save();
  render();
  toast(`${p.name} confirmed for ${r.title}`);
}

function acceptOffer(offerId) {
  const offer = state.offers.find((o) => o.id === offerId);
  if (!offer) return;

  state.offers = state.offers.filter((o) => o.id !== offerId);
  state.myShifts.push({
    id: "SH-" + Date.now(),
    title: offer.title,
    when: offer.when,
    hours: offer.hours,
    rate: offer.rate,
    status: "Confirmed",
  });

  save();
  render();
  toast(`Shift accepted · ${offer.when}`);
}

function declineOffer(offerId) {
  state.offers = state.offers.filter((o) => o.id !== offerId);
  save();
  render();
  toast("Offer declined");
}

function createRequirement(form) {
  const data = new FormData(form);
  const number = state.reqSeq++;
  const specialty = data.get("specialty");

  state.requisitions.unshift({
    id: "RQ-" + number,
    title: data.get("title").trim() || "Staffing requirement",
    specialty,
    model: data.get("model"),
    when: data.get("when").trim() || "To be scheduled",
    hours: Number(data.get("hours")) || 0,
    vacancies: Number(data.get("vacancies")) || 1,
    rate: pro("p1").rate,
    age: "Just now",
  });

  state.selectedReq = "RQ-" + number;
  state.filter = "open";
  save();
  render();
  toast("Requirement created · matching professionals below");
}

/* ---------- events ---------- */

document.addEventListener("click", (event) => {
  const roleBtn = event.target.closest("[data-role]");
  if (roleBtn) {
    state.role = roleBtn.dataset.role;
    save();
    render();
    return;
  }

  const el = event.target.closest("[data-action]");
  if (!el) return;
  const action = el.dataset.action;

  switch (action) {
    case "open-requirement": {
      const dialog = document.getElementById("reqDialog");
      if (typeof dialog.showModal === "function") dialog.showModal();
      break;
    }
    case "close-dialog":
      document.getElementById("reqDialog").close();
      break;
    case "select-req":
      state.selectedReq = el.dataset.req;
      save();
      render();
      break;
    case "filter":
      state.filter = el.dataset.filter;
      save();
      render();
      break;
    case "confirm":
      confirmAssignment(el.dataset.req, el.dataset.pro);
      break;
    case "accept":
      acceptOffer(el.dataset.offer);
      break;
    case "decline":
      declineOffer(el.dataset.offer);
      break;
    case "toggle-availability": {
      const me = pro("p1");
      me.available = !me.available;
      save();
      render();
      toast(me.available ? "You are available tonight" : "You are marked unavailable");
      break;
    }
    case "toggle-day": {
      const i = Number(el.dataset.day);
      state.availability[i] = !state.availability[i];
      save();
      render();
      break;
    }
    case "rate":
      state.patientRating = Number(el.dataset.value);
      save();
      render();
      toast(`Saved · ${state.patientRating} of 5`);
      break;
    case "reset":
      state = seed();
      save();
      render();
      toast("Demo data reset");
      break;
  }
});

document.getElementById("reqForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  createRequirement(form);
  form.reset();
  document.getElementById("reqDialog").close();
});

render();
