function changeText() {
  const paragraph = document.getElementById("text-paragraph");
  paragraph.textContent = "Basketball helps me stay active and improves my focus. It’s more than a game — it’s a passion!";
}

function addListItem() {
  const ul = document.getElementById("myList");
  const li = document.createElement("li");
  li.textContent = "Practicing free throws";
  ul.appendChild(li);
}

function removeElement() {
  const ul = document.getElementById("myList");
  if (ul.lastElementChild) {
    ul.removeChild(ul.lastElementChild);
  }
}
