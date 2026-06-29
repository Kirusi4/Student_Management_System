const API_URL = "http://localhost:3000/students";
let editId = null;
let allStudents = [];

// Session check handled by guard.js
const token = localStorage.getItem("access_token");


function getHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  };
}

async function addStudent() {
  const roll = document.getElementById("roll").value;
  const name = document.getElementById("name").value;
  const dept = document.getElementById("dept").value;
  const phone = document.getElementById("phone").value;
  const dob = document.getElementById("dob").value;
  const address = document.getElementById("address").value;

  if (!roll || !name || !dept || !phone || !dob || !address) {
    alert("Please fill all fields");
    return;
  }

  // 10-digit phone validation
  if (phone.length !== 10 || isNaN(phone)) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  // DOB below 2022 validation
  const dobYear = new Date(dob).getFullYear();
  if (dobYear >= 2022) {
    alert("Date of Birth must be before 2022");
    return;
  }

  const student = { roll_no: roll, name, department: dept, phone, dob, address };

  console.log("Saving student, editId:", editId);
  try {
    let response;
    if (editId) {
      // Update existing
      response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(student),
      });
    } else {
      // Add new
      response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(student),
      });
    }

    if (response.status === 401) {
      alert("Session expired, please login again");
      window.location.href = "index.html";
      return;
    }

    if (response.ok) {
      renderStudents();
      clearStudentForm();
      editId = null;
      const btn = document.getElementById("submitBtn");
      if (btn) btn.innerText = "Add Student";
    } else {
      const errorData = await response.json();
      alert(errorData.message || "Failed to save student");
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

async function renderStudents() {
  const table = document.getElementById("studentTable");
  if (!table) return;

  try {
    const response = await fetch(API_URL, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (response.status === 401) {
      window.location.href = "index.html";
      return;
    }

    allStudents = await response.json();
    console.log("allStudents populated:", allStudents.length, "records");

    table.innerHTML = "";
    allStudents.forEach((s) => {
      table.innerHTML += `
      <tr>
        <td>${s.roll_no}</td>
        <td>${s.name}</td>
        <td>${s.department}</td>
        <td>${s.phone}</td>
        <td>${s.dob}</td>
        <td>${s.address}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editStudent(${s.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteStudent(${s.id})">Delete</button>
        </td>
      </tr>
       `;
    });
  } catch (error) {
    console.error("Error fetching students:", error);
  }
}

function editStudent(id) {
  try {
    console.log("Editing student ID:", id);
    if (!allStudents || allStudents.length === 0) {
      alert("No students loaded in memory. Please refresh.");
      return;
    }

    const student = allStudents.find(s => s.id == id);
    if (!student) {
      console.error("Student not found for ID:", id);
      alert("Student not found for ID: " + id);
      return;
    }

    editId = student.id;
    document.getElementById("roll").value = student.roll_no;
    document.getElementById("name").value = student.name;
    document.getElementById("dept").value = student.department || "";
    document.getElementById("phone").value = student.phone;
    document.getElementById("dob").value = student.dob;
    document.getElementById("address").value = student.address;

    const btn = document.getElementById("submitBtn");
    if (btn) {
      btn.innerText = "Update Student";
    } else {
      console.error("submitBtn not found!");
    }

    console.log("Form populated for student:", student.name);
  } catch (err) {
    console.error("Error in editStudent:", err);
    alert("Error in editStudent: " + err.message);
  }
}

async function deleteStudent(id) {
  if (confirm("Are you sure you want to delete this student?")) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (response.status === 401) {
        window.location.href = "index.html";
        return;
      }

      renderStudents();
    } catch (error) {
      console.error("Error deleting student:", error);
    }
  }
}

function clearStudentForm() {
  document.getElementById("roll").value = "";
  document.getElementById("name").value = "";
  document.getElementById("dept").value = "";
  document.getElementById("phone").value = "";
  document.getElementById("dob").value = "";
  document.getElementById("address").value = "";
  editId = null;
  document.getElementById("submitBtn").innerText = "Add Student";
}

// Initialize students table on page load
renderStudents();