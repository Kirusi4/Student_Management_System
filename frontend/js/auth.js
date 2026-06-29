const API_URL = "http://localhost:3000/auth";

async function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Please fill all fields");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const data = await response.json();
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
      alert("Signup successful");
      window.location.href = "dashboard.html";
    } else {
      const errorData = await response.json();
      alert(errorData.message || "Signup failed");
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Error connecting to server");
  }
}

// Login
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  console.log("Attempting login for:", email);

  if (!email || !password) {
    alert("Please enter both email/ID and password");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    console.log("Login response status:", response.status);

    const data = await response.json();

    if (response.ok) {
      console.log("Login successful, storing token...");
      localStorage.setItem("access_token", data.access_token);
      localStorage.setItem("user", JSON.stringify(data.user));
      window.location.href = "dashboard.html";
    } else {
      console.warn("Login failed:", data.message);
      alert(data.message || "Invalid credentials");
    }
  } catch (error) {
    console.error("Login Error:", error);
    alert("Error connecting to server. Please check if the backend is running.");
  }
}

// Redirect logic moved to guard.js
