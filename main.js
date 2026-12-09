// Array of Project Objects (Criteria 12 & 13)
const portfolioProjects = [
 {
 title: "Personal Portfolio Website",
 category: "web",
 year: "2026",
 description: "Responsive five-page portfolio built with semantic HTML, CSS Grid, and vanilla JavaScript.",
 image: "images/project-1.jpg",
 alt: "Screenshot of Personal Portfolio Website"
 },
 {
 title: "Life Expectancy Data Analyzer",
 category: "python",
 year: "2026",
 description: "Python script that parses CSV datasets to compute minimum and maximum life expectancy by 
year.",
 image: "images/project-1.jpg",
 alt: "Code preview of Life Expectancy Data Analyzer"
 },
 {
 title: "Language Learning Hub", category: "web",
 year: "2025",
 description: "Structured web resource organizing English grammar lessons and vocabulary drills for 
learners.",
 image: "images/project-1.jpg",
 alt: "Preview of Language Learning Hub"
 }
];
// Array of Services Objects for Book Me Page
const servicesList = [
 {
 name: "Website Build (HTML/CSS/JS)",
 duration: "1 – 2 Weeks",
 description: "Custom responsive websites built from scratch with clean code and fast load times."
 },
 {
 name: "Python Data & Scripting",
 duration: "2 – 5 Days",
 description: "Custom Python scripts to clean CSV files, automate repetitive tasks, or analyze datasets."
 },
 {
 name: "1-on-1 English Coaching",
 duration: "60 Minutes",
 description: "Personalized English conversation, grammar, and pronunciation sessions for learners."
 }
];
// Function 1: Footer Year & localStorage Visit Counter
function updateFooterAndVisits() {
 const yearEl = document.querySelector("#current-year");
 const visitEl = document.querySelector("#visit-counter");
 if (yearEl) {
 yearEl.textContent = `${new Date().getFullYear()}`;
 }
 if (visitEl) {
 let visits = Number(localStorage.getItem("portfolioVisits")) || 0;
 visits += 1;
 localStorage.setItem("portfolioVisits", `${visits}`);
 const label = visits === 1 ? "visit" : "visits";
 visitEl.textContent = `You have visited this site ${visits} ${label}.`;
 }
}
// Function 2: Welcome Page Timed Redirect
function initWelcomeRedirect() {
 const secondsEl = document.querySelector("#welcome-seconds");
 if (!secondsEl) return;
 let secondsLeft = 4;
 const timer = setInterval(() => {
 secondsLeft -= 1;
 if (secondsLeft <= 0) {
 clearInterval(timer);
 window.location.href = `index.html`;
 } else {
 secondsEl.textContent = `${secondsLeft}`;
 }
 }, 1000);
}
// Function 3: About Page Milestone Countdown
function initMilestoneCountdown() { const countdownEl = document.querySelector("#milestone-countdown");
 if (!countdownEl) return;
 const targetDate = new Date("2027-04-15T00:00:00").getTime();
 function refreshTimer() {
 const now = Date.now();
 const difference = targetDate - now;
 if (difference <= 0) {
 countdownEl.textContent = `Milestone Achieved!`;
 return;
 }
 const days = Math.floor(difference / (1000 * 60 * 60 * 24));
 const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
 const minutes = Math.floor((difference / 1000 / 60) % 60);
 countdownEl.textContent = `${days}d : ${hours}h : ${minutes}m`;
 }
 refreshTimer();
 setInterval(refreshTimer, 60000);
}
// Function 4: Render & Filter Projects using Array Methods + Template Literals
function renderProjects(selectedCategory) {
 const container = document.querySelector("#projects-container");
 if (!container) return;
 const filtered = selectedCategory === "all"
 ? portfolioProjects
 : portfolioProjects.filter((project) => project.category === selectedCategory);
 container.innerHTML = filtered
 .map(
 (project) => `
 <article class="project-card">
 <img src="${project.image}" alt="${project.alt}" loading="lazy" width="400" height="220">
 <div class="experience-header">
 <h3>${project.title}</h3>
 <span class="date-badge">${project.year}</span>
 </div>
 <p>${project.description}</p>
 </article>
 `
 )
 .join("");
}
function initProjectFilters() {
 const filterButtons = document.querySelectorAll(".filter-btn");
 if (filterButtons.length === 0) return;
 renderProjects("all");
 filterButtons.forEach((button) => {
 button.addEventListener("click", () => {
 filterButtons.forEach((btn) => btn.classList.remove("active"));
 button.classList.add("active");
 const category = button.dataset.category;
 renderProjects(category);
 });
 });
} // Function 5: Contact Form Submission + localStorage
function initContactForm() {
 const form = document.querySelector("#contact-form");
 const feedback = document.querySelector("#form-feedback");
 if (!form || !feedback) return;
 const savedName = localStorage.getItem("lastSenderName");
 if (savedName) {
 feedback.style.display = "block";
 feedback.textContent = `Welcome back, ${savedName}. Your previous inquiry was recorded.`;
 }
 form.addEventListener("submit", (event) => {
 event.preventDefault();
 const nameInput = document.querySelector("#visitor-name").value.trim();
 const topicSelect = document.querySelector("#inquiry-topic").value;
 if (nameInput.length < 2 || topicSelect === "") {
 feedback.style.display = "block";
 feedback.textContent = `Please complete all required fields before sending.`;
 return;
 }
 localStorage.setItem("lastSenderName", `${nameInput}`);
 feedback.style.display = "block";
 feedback.textContent = `Thank you, ${nameInput}! Your message has been received.`;
 form.reset();
 });
}
// Function 6: Render Service Cards on Book Me Page
function renderServices() {
 const container = document.querySelector("#services-container");
 if (!container) return;
 container.innerHTML = servicesList
 .map(
 (service) => `
 <article class="service-card">
 <div>
 <div class="experience-header">
 <h3>${service.name}</h3>
 <span class="date-badge">${service.duration}</span>
 </div>
 <p>${service.description}</p>
 </div>
 <button type="button" class="btn btn-outline select-service-btn" data-service="${service.name}">Select 
Service</button>
 </article>
 `
 )
 .join("");
 const selectButtons = document.querySelectorAll(".select-service-btn");
 const serviceDropdown = document.querySelector("#service-select");
 selectButtons.forEach((btn) => {
 btn.addEventListener("click", () => {
 if (serviceDropdown) {
 serviceDropdown.value = btn.dataset.service;
 serviceDropdown.scrollIntoView({ behavior: "smooth", block: "center" });
 }
 });
 });
} // Function 7: Handle Booking Form Submission & localStorage Display
function initBookingForm() {
 const form = document.querySelector("#booking-form");
 const feedback = document.querySelector("#booking-feedback");
 const dateInput = document.querySelector("#booking-date");
 if (!form || !feedback) return;
 if (dateInput) {
 const today = new Date().toISOString().split("T")[0];
 dateInput.setAttribute("min", today);
 }
 function displaySavedBookings() {
 const wrapper = document.querySelector("#saved-bookings-wrapper");
 const list = document.querySelector("#saved-bookings-list");
 const bookings = JSON.parse(localStorage.getItem("portfolioBookings")) || [];
 if (bookings.length === 0 || !wrapper || !list) return;
 wrapper.style.display = "block";
 list.innerHTML = bookings
 .map(
 (item) => `
 <div class="booking-record">
 <div>
 <strong>${item.service}</strong> — ${item.name}
 </div>
 <span class="date-badge">${item.date} at ${item.time}</span>
 </div>
 `
 )
 .join("");
 }
 displaySavedBookings();
 form.addEventListener("submit", (event) => {
 event.preventDefault();
 const name = document.querySelector("#client-name").value.trim();
 const service = document.querySelector("#service-select").value;
 const date = document.querySelector("#booking-date").value;
 const time = document.querySelector("#booking-time").value;
 if (!name || !service || !date || !time) {
 feedback.style.display = "block";
 feedback.textContent = `Please fill out all required booking fields.`;
 return;
 }
 const existingBookings = JSON.parse(localStorage.getItem("portfolioBookings")) || [];
 existingBookings.push({ name, service, date, time });
 localStorage.setItem("portfolioBookings", JSON.stringify(existingBookings));
 feedback.style.display = "block";
 feedback.textContent = `Booking confirmed for ${name}: ${service} on ${date} at ${time}.`;
 form.reset();
 displaySavedBookings();
 });
}
// Initialize all modules
document.addEventListener("DOMContentLoaded", () => {
 updateFooterAndVisits();
 initWelcomeRedirect(); initMilestoneCountdown();
 initProjectFilters();
 initContactForm();
 renderServices();
 initBookingForm();
});
