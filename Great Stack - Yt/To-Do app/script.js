const taskInput = document.getElementById("task");
const addBtn = document.getElementById("add");
const tasks = document.getElementById("tasks");

addBtn.addEventListener("click", () => {
  if (taskInput.value == "") {
    alert("Please enter your task");
  } else {
    tasks.innerHTML += `
        <li>${taskInput.value} <span class="cancel">X</span></li>
        </br>
        `;
    saveData();
  }
});

let check = false;

tasks.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    if (!check) {
      e.target.classList = "checked";
      check = true;
      saveData();
    } else {
      e.target.classList = "unChecked";
      check = false;
      saveData();
    }
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

function saveData() {
  localStorage.setItem("datas", tasks.innerHTML);
}
function showData() {
  tasks.innerHTML = localStorage.getItem("datas");
}
showData();
