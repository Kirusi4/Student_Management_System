const API_URL = "http://localhost:3000/marks";
let editId = null;
let allMarks = [];

// Session check handled by guard.js
const token = localStorage.getItem("access_token");


function getHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  };
}

async function addMarks() {
  const studentId = document.getElementById("studentId").value;
  const name = document.getElementById("name").value;
  const tamil = Number(document.getElementById("tamil").value);
  const english = Number(document.getElementById("english").value);
  const maths = Number(document.getElementById("maths").value);
  const science = Number(document.getElementById("science").value);
  const social = Number(document.getElementById("social").value);

  if (!studentId || !name) {
    alert("Please enter ID and Name");
    return;
  }

  if (tamil > 100 || english > 100 || maths > 100 || science > 100 || social > 100) {
    alert("Marks cannot exceed 100");
    return;
  }

  const studentMarks = {
    student_id: studentId, name, tamil, english, maths, science, social
  };

  console.log("Saving marks, editId:", editId);
  try {
    let response;
    if (editId) {
      response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(studentMarks),
      });
    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(studentMarks),
      });
    }

    if (response.status === 401) {
      alert("Session expired, please login again");
      window.location.href = "index.html";
      return;
    }

    if (response.ok) {
      renderMarksTable();
      clearMarksForm();
      editId = null;
      const btn = document.getElementById("submitBtn");
      if (btn) btn.innerText = "Save Marks";
    } else {
      const errorData = await response.json();
      alert(errorData.message || "Failed to save marks");
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

async function renderMarksTable() {
  const table = document.getElementById("marksTable");
  if (!table) return;

  try {
    const response = await fetch(API_URL, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (response.status === 401) {
      window.location.href = "index.html";
      return;
    }

    allMarks = await response.json();
    console.log("allMarks populated:", allMarks.length, "records");

    table.innerHTML = "";
    allMarks.forEach((s) => {
      table.innerHTML += `
      <tr>
        <td>${s.student_id}</td>
        <td>${s.name}</td>
        <td>${s.tamil}</td>
        <td>${s.english}</td>
        <td>${s.maths}</td>
        <td>${s.science}</td>
        <td>${s.social}</td>
        <td>${s.total}</td>
        <td>${s.grade}</td>
        <td>${s.result}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editMarks(${s.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteMarks(${s.id})">Delete</button>
        </td>
      </tr>
      `;
    });
  } catch (error) {
    console.error("Error fetching marks:", error);
  }
}

function editMarks(id) {
  try {
    console.log("Editing marks ID:", id);
    if (!allMarks || allMarks.length === 0) {
      alert("No marks records loaded. Please refresh.");
      return;
    }

    const marks = allMarks.find(m => m.id == id);
    if (!marks) {
      console.error("Marks record not found for ID:", id);
      alert("Marks record not found for ID: " + id);
      return;
    }

    editId = marks.id;
    document.getElementById("studentId").value = marks.student_id;
    document.getElementById("name").value = marks.name;
    document.getElementById("tamil").value = marks.tamil;
    document.getElementById("english").value = marks.english;
    document.getElementById("maths").value = marks.maths;
    document.getElementById("science").value = marks.science;
    document.getElementById("social").value = marks.social;

    const btn = document.getElementById("submitBtn");
    if (btn) {
      btn.innerText = "Update Marks";
    }
    console.log("Form populated for marks ID:", id);
  } catch (err) {
    console.error("Error in editMarks:", err);
    alert("Error in editMarks: " + err.message);
  }
}

async function deleteMarks(id) {
  if (confirm("Are you sure you want to delete this record?")) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });

      if (response.status === 401) {
        window.location.href = "index.html";
        return;
      }

      renderMarksTable();
    } catch (error) {
      console.error("Error deleting marks:", error);
    }
  }
}

function clearMarksForm() {
  document.getElementById("studentId").value = "";
  document.getElementById("name").value = "";
  document.getElementById("tamil").value = "";
  document.getElementById("english").value = "";
  document.getElementById("maths").value = "";
  document.getElementById("science").value = "";
  document.getElementById("social").value = "";
  editId = null;
  document.getElementById("submitBtn").innerText = "Save Marks";
}

// Initialize marks table
renderMarksTable();