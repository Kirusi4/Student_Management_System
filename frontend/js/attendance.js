const API_URL = "http://localhost:3000/attendance";
let editId = null;
let allAttendance = [];

// Session check handled by guard.js
const token = localStorage.getItem("access_token");


function getHeaders() {
  return {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${token}`
  };
}

async function addAttendance() {
  const roll = document.getElementById("roll").value;
  const name = document.getElementById("name").value;
  const status = document.getElementById("status").value;

  if (!roll || !name || !status) {
    alert("Please fill all fields");
    return;
  }

  // Frontend check for duplicates
  const isDuplicate = allAttendance.some(a => a.roll_no.trim() === roll.trim());
  if (!editId && isDuplicate) {
    alert(`Roll number ${roll} has already been marked! You cannot add it again.`);
    return;
  }

  const record = { roll_no: roll.trim(), name: name.trim(), status };

  console.log("Saving attendance, editId:", editId);
  try {
    let response;
    if (editId) {
      response = await fetch(`${API_URL}/${editId}`, {
        method: "PUT",
        headers: getHeaders(),
        body: JSON.stringify(record),
      });
    } else {
      response = await fetch(API_URL, {
        method: "POST",
        headers: getHeaders(),
        body: JSON.stringify(record),
      });
    }

    if (response.status === 401) {
      alert("Session expired, please login again");
      window.location.href = "index.html";
      return;
    }

    if (response.ok) {
      renderAttendanceTable();
      clearAttendanceForm();
      editId = null;
      const btn = document.getElementById("submitBtn");
      if (btn) btn.innerText = "Save";
    } else {
      const errorData = await response.json();
      alert(errorData.message || "Failed to save attendance record");
    }
  } catch (error) {
    console.error("Error:", error);
  }
}

async function renderAttendanceTable() {
  const table = document.getElementById("attendanceTable");
  if (!table) return;

  try {
    const response = await fetch(API_URL, {
      headers: { "Authorization": `Bearer ${token}` }
    });

    if (response.status === 401) {
      window.location.href = "index.html";
      return;
    }

    allAttendance = await response.json();
    console.log("allAttendance populated:", allAttendance.length, "records");

    table.innerHTML = "";
    allAttendance.forEach((item) => {
      table.innerHTML += `
      <tr>
        <td>${item.roll_no}</td>
        <td>${item.name}</td>
        <td>${item.status}</td>
        <td>
          <button class="btn btn-warning btn-sm" onclick="editAttendance(${item.id})">Edit</button>
          <button class="btn btn-danger btn-sm" onclick="deleteAttendance(${item.id})">Delete</button>
        </td>
      </tr>
      `;
    });
  } catch (error) {
    console.error("Error fetching attendance:", error);
  }
}

function editAttendance(id) {
  try {
    console.log("Editing attendance ID:", id);
    if (!allAttendance || allAttendance.length === 0) {
      alert("No attendance records loaded. Please refresh.");
      return;
    }

    const record = allAttendance.find(a => a.id == id);
    if (!record) {
      console.error("Attendance record not found for ID:", id);
      alert("Attendance record not found for ID: " + id);
      return;
    }

    editId = record.id;
    document.getElementById("roll").value = record.roll_no;
    document.getElementById("name").value = record.name;
    document.getElementById("status").value = record.status;

    const btn = document.getElementById("submitBtn");
    if (btn) {
      btn.innerText = "Update";
    }
    console.log("Form populated for attendance ID:", id);
  } catch (err) {
    console.error("Error in editAttendance:", err);
    alert("Error in editAttendance: " + err.message);
  }
}

async function deleteAttendance(id) {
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

      renderAttendanceTable();
    } catch (error) {
      console.error("Error deleting attendance:", error);
    }
  }
}
function clearAttendanceForm() {
  document.getElementById("roll").value = "";
  document.getElementById("name").value = "";
  document.getElementById("status").value = "";
  editId = null;
  document.getElementById("submitBtn").innerText = "Save";
}

// Initialize attendance table
renderAttendanceTable();