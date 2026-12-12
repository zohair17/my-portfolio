// Admin dashboards shown in the home "Dashboards" section. No videos — each has
// a sign-in screen and an inside-the-app screen (public/asset/dashboards/) and
// a link to the deployed app. Every app ships the same demo account, which the
// section prints so a visitor can sign straight in.
export const DEMO_LOGIN = { user: "admin", pass: "admin@1234" };

export const DASHBOARDS = [
  {
    name: "Headway",
    category: "Project Management",
    url: "https://project-management-six-sand.vercel.app/",
    desc: "A project workspace that answers “where does everything stand?” at a glance — a live timeline of every project against today, a due-next queue, team workload and weekly throughput.",
    features: ["Timeline", "Kanban board", "Calendar", "Reports", "Themes"],
    accent: "52,211,153",
    shot: "/asset/dashboards/headway-dash.webp",
    login: "/asset/dashboards/headway-login.webp",
  },
  {
    name: "Aurelia Grand",
    category: "Hotel Command Center",
    url: "https://hotel-booking-wine-eta.vercel.app/",
    desc: "The front desk of a luxury resort — revenue, occupancy, ADR and RevPAR up top, nightly room revenue, live room status, and today’s arrivals, departures and booking channels.",
    features: ["Bookings", "Rooms", "Housekeeping", "Guests", "Payments"],
    accent: "251,113,77",
    shot: "/asset/dashboards/aurelia-grand-dash.webp",
    login: "/asset/dashboards/aurelia-grand-login.webp",
  },
  {
    name: "Dentora",
    category: "Dental Clinic",
    url: "https://dentist-dashboard-eight.vercel.app/login",
    desc: "A clinic workspace for a busy dental practice — chair-side scheduling across four operatories, patient visits, treatment-plan progress, billing and the day’s reminders.",
    features: ["Appointments", "Patients", "Treatments", "Billing", "Inventory"],
    accent: "59,130,246",
    shot: "/asset/dashboards/dentora-dash.webp",
    login: "/asset/dashboards/dentora-login.webp",
  },
  {
    name: "Aurum",
    category: "Private Wealth",
    url: "https://financial-dashboard-six-gold.vercel.app/",
    desc: "A personal-finance vault — net worth across twelve accounts, cash flow, a credit-score gauge and a live markets panel streaming crypto and stock prices.",
    features: ["Net worth", "Cash flow", "Cards", "Goals", "Live markets"],
    accent: "167,139,250",
    shot: "/asset/dashboards/aurum-dash.webp",
    login: "/asset/dashboards/aurum-login.webp",
  },
  {
    name: "Aussie Estates",
    category: "Real Estate Brokerage",
    url: "https://real-estate-dashboard-two-kappa.vercel.app/",
    desc: "A broker console for a four-branch agency — commission by branch, active listings, site visits, enquiries and closers, with an audit trail and access levels for every agent.",
    features: ["Listings", "Site visits", "Commissions", "Agents", "Audit trail"],
    accent: "34,211,238",
    shot: "/asset/dashboards/aussie-estates-dash.webp",
    login: "/asset/dashboards/aussie-estates-login.webp",
  },
];
