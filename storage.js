// Funktioner för att hantera localStorage
function getFromStorage(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function saveToStorage(items, key) {
  localStorage.setItem(key, JSON.stringify(items));
}

function addToStorage(item, key) {
  const items = getFromStorage(key);
  items.push(item);
  saveToStorage(items, key);
}
