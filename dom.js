// Funktioner som skapar HTML-element
function createElement(tag, text = "", className = "") {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function createImage(course, className = "") {
  const img = createElement("img", "", className);
  img.src = course.image || "images/web.jpg";
  img.alt = `Bild för kursen ${course.title}`;
  return img;
}

function getModes(course) {
  const modes = [];
  if (course.classroom) modes.push("Klassrum");
  if (course.distance) modes.push("Distans");
  return modes;
}

function createCourseCard(course) {
  const card = createElement("a", "", "card");
  card.href = `#details/${course.number}`;
  const body = createElement("div");
  body.append(
    createElement("h3", course.title),
    createElement("p", `${course.days} dagar, start ${course.date}`),
    createElement("p", getModes(course).join(" eller ")),
  );
  card.append(createImage(course), body);
  return card;
}
