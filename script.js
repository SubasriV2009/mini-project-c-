
// EduCore Student Management System

let students = JSON.parse(localStorage.getItem("students")) || [];

// Show and hide student registration form
function showStudentForm() {
    const form = document.getElementById("studentForm");

    form.style.display =
        form.style.display === "none" ? "block" : "none";
}

// Save student details
function addStudent() {

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!id || !name || !department || !email || !phone) {
        alert("Please fill in all student details!");
        return;
    }

    if (students.some(student => student.id === id)) {
        alert("Student ID already exists!");
        return;
    }

    const student = {
        id,
        name,
        department,
        email,
        phone
    };

    students.push(student);

    saveStudents();

    clearForm();

    alert("Student registered successfully!");
}

// Save data in browser storage
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
    displayStudents();
    updateDashboard();
}

// Display student records
function displayStudents() {

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student) => {

        const row = document.createElement("tr");

        [student.id, student.name, student.department, student.email]
            .forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.onclick = () => editStudent(student.id);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.style.background = "#dc2626";
        deleteButton.onclick = () => deleteStudent(student.id);

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        table.appendChild(row);
    });
}

// Edit student
function editStudent(id) {

    const student = students.find(s => s.id === id);

    if (!student) return;

    document.getElementById("studentId").value = student.id;
    document.getElementById("studentName").value = student.name;
    document.getElementById("department").value = student.department;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;

    document.getElementById("studentForm").style.display = "block";

    const saveButton = document.querySelector("#studentForm button");

    saveButton.textContent = "Update Student";
    saveButton.onclick = () => updateStudent(id);
}

// Update student details
function updateStudent(oldId) {

    const student = students.find(s => s.id === oldId);

    const id = document.getElementById("studentId").value.trim();
    const name = document.getElementById("studentName").value.trim();
    const department = document.getElementById("department").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!id || !name || !department || !email || !phone) {
        alert("Please fill in all fields!");
        return;
    }

    if (students.some(s => s.id === id && s !== student)) {
        alert("This Student ID already exists!");
        return;
    }

    Object.assign(student, { id, name, department, email, phone });

    resetSaveButton();
    clearForm();
    saveStudents();

    alert("Student updated successfully!");
}

// Delete student
function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    students = students.filter(student => student.id !== id);

    saveStudents();

    alert("Student deleted successfully!");
}

// Search students
function searchStudents() {

    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const table = document.getElementById("studentTable");

    table.innerHTML = "";

    students
        .filter(student =>
            student.name.toLowerCase().includes(search) ||
            student.id.toLowerCase().includes(search) ||
            student.department.toLowerCase().includes(search)
        )
        .forEach(student => {

            const row = document.createElement("tr");

            [student.id, student.name, student.department, student.email]
                .forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value;
                    row.appendChild(cell);
                });

            const actionCell = document.createElement("td");

            const edit = document.createElement("button");
            edit.textContent = "Edit";
            edit.onclick = () => editStudent(student.id);

            const del = document.createElement("button");
            del.textContent = "Delete";
            del.style.background = "#dc2626";
            del.onclick = () => deleteStudent(student.id);

            actionCell.append(edit, del);
            row.appendChild(actionCell);
            table.appendChild(row);
        });
}

// Clear registration form
function clearForm() {

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
    document.getElementById("department").value = "";
    document.getElementById("email").value = "";
    document.getElementById("phone").value = "";

    document.getElementById("studentForm").style.display = "none";

    resetSaveButton();
}

// Reset save button
function resetSaveButton() {

    const saveButton = document.querySelector("#studentForm button");

    saveButton.textContent = "Save Student";
    saveButton.onclick = addStudent;
}

// Update dashboard statistics
function updateDashboard() {

    document.getElementById("totalStudents").textContent =
        students.length;
}

// Load saved records when website opens
document.addEventListener("DOMContentLoaded", () => {

    displayStudents();
    updateDashboard();

});
