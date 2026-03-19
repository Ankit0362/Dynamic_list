const add = document.getElementById("add");
const list = document.getElementById("list");

add.addEventListener("click", addTask);

function addTask() {
  const taskinp = document.getElementById("task-input");
  const tasktext = taskinp.value.trim();

  if (tasktext === "") return;

  const li = document.createElement("li");

  li.innerHTML = `
    <span class="task-text">${tasktext}</span>
    <button onclick="editTask(this)">Edit</button>
    <button onclick="deleteTask(this)">Delete</button>
  `;

  list.appendChild(li);

  taskinp.value = ""; // clear input ✅
}

function deleteTask(button) {
  button.parentElement.remove();
}

function editTask(button) {
  const li = button.parentElement;
  const span = li.querySelector(".task-text");

  if (button.innerText === "Edit") {
    const input = document.createElement("input");
    input.type = "text";
    input.value = span.innerText;
    input.className = "edit-input";

    li.replaceChild(input, span);

    button.innerText = "Save";
  } else {
    const input = li.querySelector(".edit-input");

    const newSpan = document.createElement("span");
    newSpan.className = "task-text";
    newSpan.innerText = input.value;

    li.replaceChild(newSpan, input);

    button.innerText = "Edit";
  }
}
