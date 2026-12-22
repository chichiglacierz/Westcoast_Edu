// Referenser till element som vi skapar
const popular = document.querySelector("#popular");
const courseList = document.querySelector("#course-list");
const filterInput = document.querySelector("#filter");
const details = document.querySelector("#details");
const loginForm = document.querySelector("#login-form");
const bookingForm = document.querySelector("#booking-form");
const bookingTitle = document.querySelector("#booking-title");
const message = document.querySelector("#message");
const courseForm = document.querySelector("#course-form");
const adminMessage = document.querySelector("#admin-message");
const bookingList = document.querySelector("#bookings");

let selectedCourse;

// Startdata som används första gången
const defaultCourses = [
  {
    number: "WEB101",
    title: "Webbutveckling med HTML och CSS",
    days: 5,
    price: 9900,
    date: "2027-02-08",
    classroom: true,
    distance: true,
    popular: true,
    image: "images/web.jpg",
  },
  {
    number: "JS201",
    title: "JavaScript i praktiken",
    days: 4,
    price: 8900,
    date: "2027-03-01",
    classroom: true,
    distance: true,
    popular: true,
    image: "images/js.jpg",
  },
  {
    number: "MOB301",
    title: "Mobilutveckling",
    days: 10,
    price: 17900,
    date: "2027-04-12",
    classroom: true,
    distance: false,
    popular: true,
    image: "images/mobile.jpg",
  },
];

function initApp() {
  if (!localStorage.getItem("courses"))
    saveToStorage(defaultCourses, "courses");
  showView();
}

// Visa rätt vy utifrån adressen, t.ex. #details/WEB101
function showView() {
  const [view, number] = (location.hash.slice(1) || "home").split("/");
  const courses = getFromStorage("courses");
  selectedCourse = courses.find((c) => c.number == number);

  popular.replaceChildren(
    ...courses.filter((c) => c.popular).map(createCourseCard),
  );
  courseList.replaceChildren(...courses.map(createCourseCard));
  filterInput.value = "";

  if (view == "details" && selectedCourse) showDetails(selectedCourse);
  if (view == "booking") {
    if (!selectedCourse) return (location.hash = "courses");
    showBooking();
  }
  if (view == "admin") showBookings();

  document
    .querySelectorAll("section")
    .forEach((s) => s.classList.toggle("active", s.id == view));
}

function showDetails(course) {
  const link = createElement("a", "Boka kursen", "btn");
  link.href = `#booking/${course.number}`;
  details.replaceChildren(
    createElement("h1", course.title, "title"),
    createImage(course, "detail-img"),
    createElement("p", `Kursnummer: ${course.number}`),
    createElement("p", `Längd: ${course.days} dagar`),
    createElement("p", `Studieform: ${getModes(course).join(" eller ")}`),
    createElement("p", `Planerad start: ${course.date}`),
    createElement("p", `Pris: ${course.price} kr`),
    link,
  );
}

function showBooking() {
  const user = sessionStorage.getItem("user");
  bookingTitle.textContent = `Boka ${selectedCourse.title}`;
  message.textContent = "";
  loginForm.hidden = Boolean(user);
  bookingForm.hidden = !user;
  bookingForm.reset();
  bookingForm.elements.email.value = user || "";
  bookingForm.elements.mode.replaceChildren(
    ...getModes(selectedCourse).map((m) => new Option(m)),
  );
}

// inloggning, inget lösen
function handleLogin(e) {
  e.preventDefault();
  const email = loginForm.elements.email.value.toLowerCase();
  if (!getFromStorage("users").includes(email)) addToStorage(email, "users");
  sessionStorage.setItem("user", email);
  showBooking();
}

function handleBooking(e) {
  e.preventDefault();
  const booking = Object.fromEntries(new FormData(bookingForm));
  addToStorage({ ...booking, course: selectedCourse.number }, "bookings");
  bookingForm.hidden = true;
  message.textContent = `Tack ${booking.name}! Din bokning är registrerad.`;
}

function handleAddCourse(e) {
  e.preventDefault();
  const course = Object.fromEntries(new FormData(courseForm));
  course.number = course.number.trim().toUpperCase();
  course.classroom = Boolean(course.classroom);
  course.distance = Boolean(course.distance);

  if (getFromStorage("courses").some((c) => c.number == course.number)) {
    adminMessage.textContent = "Kursnumret finns redan. Välj ett annat.";
  } else if (!course.classroom && !course.distance) {
    adminMessage.textContent = "Välj klassrum, distans eller båda.";
  } else {
    addToStorage(course, "courses");
    courseForm.reset();
    adminMessage.textContent = "Kursen är tillagd.";
    showBookings();
  }
}

function showBookings() {
  const bookings = getFromStorage("bookings");
  const items = getFromStorage("courses").map((course) => {
    const article = createElement("article");
    article.append(createElement("h3", `${course.number}: ${course.title}`));
    const matches = bookings.filter((b) => b.course == course.number);
    matches.forEach((b) =>
      article.append(
        createElement(
          "p",
          `${b.name}, ${b.email}, ${b.phone}, ${b.address} (${b.mode})`,
        ),
      ),
    );
    if (!matches.length)
      article.append(createElement("p", "Inga bokningar ännu."));
    return article;
  });
  bookingList.replaceChildren(...items);
}

function handleFilter() {
  const value = filterInput.value.toLowerCase();
  courseList.querySelectorAll(".card").forEach((card) => {
    card.hidden = !card.textContent.toLowerCase().includes(value);
  });
}

// Koppla events till det som ska funka på sidan:
document.addEventListener("DOMContentLoaded", initApp);
window.addEventListener("hashchange", showView);
filterInput.addEventListener("input", handleFilter);
loginForm.addEventListener("submit", handleLogin);
bookingForm.addEventListener("submit", handleBooking);
courseForm.addEventListener("submit", handleAddCourse);
