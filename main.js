const inputBox = document.getElementById("input");
const deadlineInput = document.getElementById("deadline");
const categoryInput = document.getElementById("categoryInput");
const categoryList = document.getElementById("categoryList");
const priorityInput = document.getElementById("priorityInput");
const priorityList = document.getElementById("priorityList");
const todoList = document.getElementById("listContainer");

// Toggle dropdown Category
categoryInput.addEventListener("click", function() {
    categoryList.style.pointerEvents = categoryList.style.pointerEvents === "auto" ? "none" : "auto";
    categoryList.style.display = categoryList.style.display === "block" ? "none" : "block";
});

// Pilih item dari Category
categoryList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        categoryInput.value = e.target.getAttribute("data-value");
        categoryList.style.display = "none";
        categoryList.style.pointerEvents = "none";
    }
});

// Toggle dropdown Priority
priorityInput.addEventListener("click", function() {
    priorityList.style.pointerEvents = priorityList.style.pointerEvents === "auto" ? "none" : "auto";
    priorityList.style.display = priorityList.style.display === "block" ? "none" : "block";
});

// Pilih item dari Priority
priorityList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        priorityInput.value = e.target.getAttribute("data-value");
        priorityList.style.display = "none";
        priorityList.style.pointerEvents = "none";
    }
});

// Close dropdown ketika klik di luar
document.addEventListener("click", function(e) {
    if (!e.target.closest(".select-wrapper1")) {
        categoryList.style.display = "none";
        categoryList.style.pointerEvents = "none";
    }
    if (!e.target.closest(".select-wrapper")) {
        priorityList.style.display = "none";
        priorityList.style.pointerEvents = "none";
    }
});

// Function Add Todo (DIPERBAIKI)
function addTodo() {
    // Ganti && jadi || (OR)
    if (inputBox.value === "" || deadlineInput.value === "" || categoryInput.value === "" || priorityInput.value === "") {
        alert("Please fill all the fields");
        return;
    }
    
    // Buat struktur yang lebih rapi
    let li = document.createElement("li");
    
    // Buat container untuk task info
    let taskInfo = document.createElement("div");
    taskInfo.className = "task-info";
    
    // Task name (bold/utama)
    let taskName = document.createElement("strong");
    taskName.textContent = inputBox.value;
    taskInfo.appendChild(taskName);
    
    // Details container
    let details = document.createElement("div");
    details.className = "task-details";
    details.innerHTML = `
        <span class="deadline">📅 ${formatDate(deadlineInput.value)}</span>
        <span class="category">${categoryInput.value}</span>
        <span class="priority priority-${priorityInput.value.toLowerCase()}">${priorityInput.value}</span>
    `;
    
    taskInfo.appendChild(details);
    li.appendChild(taskInfo);
    
    // Tombol delete
    let deleteBtn = document.createElement("span");
    deleteBtn.innerHTML = "×";
    deleteBtn.className = "delete-btn";
    li.appendChild(deleteBtn);
    
    todoList.appendChild(li);
    
    // Clear inputs
    inputBox.value = "";
    deadlineInput.value = "";
    categoryInput.value = "";
    priorityInput.value = "";
}

// Format tanggal jadi lebih readable
function formatDate(dateString) {
    const date = new Date(dateString);
    const options = { day: 'numeric', month: 'short', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Toggle check/uncheck & Delete
todoList.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.className === "delete-btn") {
        e.target.parentElement.remove();
    }
}, false);


// function addTodo() {
//     if (inputBox.value === "" && deadlineInput.value === "" && categoryInput.value === "" && priorityInput.value === "") {
//         alert("Please fill all the fields");
//     } else {
//         let li = document.createElement("li");
//         li.innerHTML = inputBox.value + " " + deadlineInput.value + " " + categoryInput.value + " " + priorityInput.value;
//         todoList.appendChild(li);
//         inputBox.value = "";
//         deadlineInput.value = "";
//         categoryInput.value = "";
//         priorityInput.value = "";

//     }
// }