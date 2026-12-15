/* Roof VA Solutions — shared header, footer and contact form.
   Edit links, phone, email or the booking URL here and every page updates. */

const SITE = {
  email: "info@roofvasolutions.com",
  phone: "+1 602-922-9630",
  phoneHref: "tel:+16029229630",
  bookingUrl: "https://calendly.com/paul-roofvasolutions/discovery-call-w-roof-va-solutions",
  year: new Date().getFullYear(),
};

/* Google Form that receives the contact form on /contact/ */
const GOOGLE_FORM = {
  action: "https://docs.google.com/forms/d/e/1FAIpQLScPvaP1MDsD6IFEwPEodQ2ApdTQtwUuB4RnkFXNTjkY5IuwkQ/formResponse",
  fields: {
    name: "entry.636282737",
    company: "entry.1234387102",
    email: "entry.1216207785",
    phone: "entry.262165748",
    website: "entry.1892960852",
    budget: "entry.176194434",
    roles: "entry.87126947",
    hours: "entry.748787837",
    start: "entry.422609656",
    notes: "entry.417994818",
  },
};

const LOGO_SVG = `
<svg viewBox="0 0 48 48" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
  <circle cx="24" cy="24" r="23" fill="#fdeef5"/>
  <path d="M9 24 L24 11 L39 24" fill="none" stroke="#d9327f" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M14 21.5 V35 H34 V21.5" fill="none" stroke="#d9327f" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M18.5 30 v-3.2 a5.5 5.5 0 0 1 11 0 V30" fill="none" stroke="#262b3d" stroke-width="2.2" stroke-linecap="round"/>
  <rect x="16.8" y="28" width="3.6" height="4.6" rx="1.4" fill="#262b3d"/>
  <rect x="27.6" y="28" width="3.6" height="4.6" rx="1.4" fill="#262b3d"/>
</svg>`;

const NAV = [
  ["Home", "/"],
  ["Services", "/services/"],
  ["How It Works", "/how-it-works/"],
  ["Pricing", "/pricing/"],
  ["About", "/about/"],
  ["Blog", "/blog/"],
  ["Contact", "/contact/"],
];

function isActive(href) {
  const p = location.pathname.replace(/index\.html$/, "");
  if (href === "/") return p === "/";
  return p.startsWith(href);
}

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const links = NAV.map(([t, h]) => `<li><a href="${h}"${isActive(h) ? ' class="active"' : ""}>${t}</a></li>`).join("");
  el.className = "site-header";
  el.innerHTML = `
    <div class="container nav">
      <a class="brand" href="/">${LOGO_SVG}<span>Roof VA Solutions</span></a>
      <ul class="nav-links">${links}
        <li class="mobile-cta"><a class="btn btn-primary" href="/contact/">Get Started</a></li>
      </ul>
      <a class="btn btn-primary nav-cta" href="/contact/">Get Started</a>
      <button class="menu-toggle" aria-label="Open menu"><span></span><span></span><span></span></button>
    </div>`;
  el.querySelector(".menu-toggle").addEventListener("click", () => el.classList.toggle("open"));
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  el.className = "site-footer";
  el.innerHTML = `
    <div class="container">
      <div class="footer-grid">
        <div>
          <a class="brand" href="/">${LOGO_SVG}<span>Roof VA Solutions</span></a>
          <p>Pre-trained virtual assistants for roofing companies. You set the budget, we find the right VA and run their payroll, so you can focus on growing.</p>
        </div>
        <div>
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/services/">Our Services</a></li>
            <li><a href="/how-it-works/">How It Works</a></li>
            <li><a href="/pricing/">Pricing</a></li>
            <li><a href="/about/">About Us</a></li>
            <li><a href="/blog/">Blog</a></li>
            <li><a href="/contact/">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4>Services</h4>
          <ul>
            <li><a href="/services/#admin">Admin Support</a></li>
            <li><a href="/services/#permits">Permit Technicians</a></li>
            <li><a href="/services/#crm">CRM Management</a></li>
            <li><a href="/services/#sales">Sales Outreach</a></li>
            <li><a href="/services/#ops">Operations Coordination</a></li>
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
            <li>Serving roofing companies nationwide</li>
            <li><a href="${SITE.bookingUrl}" target="_blank" rel="noopener">Book a discovery call →</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">© ${SITE.year} Roof VA Solutions. All rights reserved.</div>
    </div>`;
}

/* Fill any element with data-booking so the Calendly link lives in one place */
function wireBookingLinks() {
  document.querySelectorAll("[data-booking]").forEach((a) => {
    a.href = SITE.bookingUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
}

function wireContactForm() {
  const form = document.getElementById("inquiry-form");
  if (!form) return;
  const f = GOOGLE_FORM.fields;
  const err = form.querySelector(".form-error");
  const otherBox = form.querySelector("#role-other");
  const otherText = form.querySelector("#role-other-text");
  if (otherText) otherText.addEventListener("input", () => { if (otherText.value) otherBox.checked = true; });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    err.style.display = "none";

    const roles = [...form.querySelectorAll('input[name="roles"]:checked')].map((i) => i.value);
    if (!form.checkValidity()) { form.reportValidity(); return; }
    if (roles.length === 0) {
      err.textContent = "Please choose at least one role (or “Not sure yet”).";
      err.style.display = "block";
      return;
    }
    const v = (n) => (form.elements[n].value || "").trim();
    if (v("website_hp")) return; // spam trap

    const data = new URLSearchParams();
    data.append(f.name, v("name"));
    data.append(f.company, v("company"));
    data.append(f.email, v("email"));
    data.append(f.phone, v("phone"));
    data.append(f.website, v("website"));
    data.append(f.budget, v("budget"));
    roles.forEach((r) => {
      if (r === "__other_option__") {
        data.append(f.roles, "__other_option__");
        data.append(f.roles + ".other_option_response", otherText.value.trim() || "Other");
      } else {
        data.append(f.roles, r);
      }
    });
    data.append(f.hours, v("hours"));
    data.append(f.start, v("start"));
    data.append(f.notes, v("notes"));

    const btn = form.querySelector('button[type="submit"]');
    btn.disabled = true;
    btn.textContent = "Sending…";
    try {
      await fetch(GOOGLE_FORM.action, { method: "POST", mode: "no-cors", body: data });
      form.style.display = "none";
      document.getElementById("form-success").style.display = "block";
    } catch (ex) {
      err.innerHTML = `Something went wrong sending your message. Please email us at <a href="mailto:${SITE.email}">${SITE.email}</a>.`;
      err.style.display = "block";
      btn.disabled = false;
      btn.textContent = "Send My Request";
    }
  });
}

renderHeader();
renderFooter();
wireBookingLinks();
wireContactForm();
