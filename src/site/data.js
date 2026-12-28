import clinic from "@/assets/work/cyber-clinic.webp";
import collection from "@/assets/work/goodwill-collection.webp";
import street from "@/assets/work/goodwill-street.webp";
import guenie from "@/assets/work/guenie-desktop.webp";
import gueniePhone from "@/assets/work/guenie-phone.webp";
import portrait from "@/assets/images/portrait-cutout.webp";
import orion from "@/assets/work/orion.webp";
import roca from "@/assets/work/roca-desktop.webp";
import rocaPhone from "@/assets/work/roca-phone.webp";

export const contact = {
  email: "rajababuofficial108@gmail.com",
  github: "https://github.com/Raja108N",
  linkedin: "https://www.linkedin.com/in/rajababu-kushwaha-a41b69343/",
};

export const projects = [
  {
    id: "guenie",
    name: "Guenie",
    summary: "Bookings, floor and marketing software for restaurants.",
    body: [
      "Guests book, change and cancel online. Staff see the floor live, recover no-shows and send campaigns. Each restaurant's data is kept separate.",
      "The assistant drafts changes and shows them for confirmation before anything is saved. A forecasting screen estimates covers from the pace of bookings, and says when its confidence is low.",
    ],
    built: "Django REST Framework, React, TypeScript, PostgreSQL, Google Gemini",
    links: [{ href: "https://guenie.com/r/rocamangal", label: "Open the booking page" }],
    wide: { src: guenie, alt: "Guenie assistant asking for confirmation before it sends a booking email" },
    tall: { src: gueniePhone, alt: "Guenie on a phone, showing a new booking" },
  },
  {
    id: "goodwill",
    name: "Goodwill Oil",
    summary: "Waste cooking oil collection, from booking to signed transfer note.",
    body: [
      "Four apps for customers, drivers, dispatch and administrators. The driver app keeps working offline and syncs later, and each collection ends with a signature and a Waste Transfer Note.",
      "A scheduled worker books recurring collections a week ahead and forecasts when each kitchen will need the next one.",
    ],
    built: "Next.js, TypeScript, PostgreSQL, Prisma, Docker",
    links: [],
    wide: { src: street, alt: "The Goodwill Oil truck on a brick terraced street" },
    inset: { src: collection, alt: "A driver loading a blue oil drum into the Goodwill Oil truck" },
  },
  {
    id: "roca",
    name: "Roca Mangal",
    summary: "Website for a Turkish charcoal grill in Shooters Hill, London.",
    body: ["A phone-first redesign with the menu, gallery and opening hours. Table bookings go through Guenie."],
    built: "HTML, Tailwind CSS, JavaScript, Netlify Forms",
    links: [{ href: "https://rocamangal.com", label: "Visit the website" }],
    wide: { src: roca, alt: "Roca Mangal home page with kebabs on a charcoal grill" },
    tall: { src: rocaPhone, alt: "Roca Mangal on a phone with a Book a table button" },
  },
  {
    id: "clinic",
    name: "University Cyber Clinic",
    summary: "Appointment booking for cybersecurity support.",
    body: ["Secure booking and an admin dashboard, with PDF and calendar files generated for each appointment."],
    built: "Django, MySQL",
    links: [],
    wide: { src: clinic, alt: "Cyber Clinic dashboard with upcoming appointments and booking history" },
  },
  {
    id: "orion",
    name: "Population reports",
    summary: "A team web app, built in Scrum sprints as product owner.",
    body: ["Search and report on population data for countries and cities."],
    built: "Node.js, Express, Pug, MySQL, Docker",
    links: [{ href: "https://github.com/Raja108N/as", label: "Read the code" }],
    wide: { src: orion, alt: "Population search home page over a night view of the Earth" },
  },
];

export const skills = [
  { group: "Back end", items: ["Python", "Django", "FastAPI", "Flask", "Node.js"] },
  { group: "Front end", items: ["TypeScript", "React", "Next.js", "Tailwind CSS"] },
  { group: "Data", items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"] },
  { group: "Running it", items: ["Docker", "GitHub Actions", "AWS", "Linux"] },
];

export const commits = [
  { kind: "work", title: "Backend developer", where: "universitycyber.uk", when: "2024 to 2025" },
  { kind: "work", title: "Freelance Python developer", where: "Upwork and Fiverr", when: "2023 to 2024" },
  { kind: "study", title: "BSc Software Engineering, Distinction", where: "University of Roehampton, London", when: "2022 to 2025" },
  { kind: "study", title: "School Leaving Certificate, Science", where: "Shree Janta School, Katahariya, Nepal", when: "2021 to 2022" },
  { kind: "study", title: "Secondary Education Examination", where: "Shree Janta School, Katahariya, Nepal", when: "2018 to 2020" },
];

export const slides = [
  { title: "Rajababu Kushwaha", text: "Software engineer in Greenwich, London.", src: portrait, alt: "Rajababu Kushwaha" },
  ...projects.map((p) => ({ title: p.name, text: p.summary, src: p.wide.src, alt: p.wide.alt })),
  { title: "Your team, next", text: "Open to software engineering, automation and full-stack roles.", src: roca, alt: "" },
];
