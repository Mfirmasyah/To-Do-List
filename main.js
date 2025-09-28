const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Render ulang daftar
function renderTasks() {
  taskList.innerHTML = "";
  const filterValue = filter.value;

  tasks.forEach((task, index) => {
    if (
      filterValue === "active" && task.completed ||
      filterValue === "completed" && !task.completed
    ) return;

    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.className = "task-info";

    const taskText = document.createElement("span");
    taskText.textContent = task.text;
    taskText.className = "task-text";
    if (task.completed) taskText.classList.add("completed");

    const taskDate = document.createElement("span");
    taskDate.textContent = task.date;
    taskDate.className = "task-date";

    taskInfo.appendChild(taskText);
    taskInfo.appendChild(taskDate);

    // Klik untuk toggle selesai
    taskText.addEventListener("click", () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    });

    // Tombol hapus
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "❌";
    deleteBtn.className = "deleteBtn";
    deleteBtn.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    li.appendChild(taskInfo);
    li.appendChild(deleteBtn);
    if (task.completed) li.classList.add("completed");

    taskList.appendChild(li);
  });
}

// Simpan ke localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Tambah tugas
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return alert("Tugas tidak boleh kosong!");

  const now = new Date();
  const dateStr = now.toLocaleString("id-ID");

  tasks.push({ text, completed: false, date: dateStr });
  saveTasks();
  renderTasks();

  taskInput.value = "";
});

// Filter berubah
filter.addEventListener("change", renderTasks);

// Load awal
renderTasks();
