(function () {
    const token = localStorage.getItem("access_token");
    const url = window.location.href.toLowerCase();

    // Check if we are on an auth page (login or signup)
    const isAuthPage = url.includes("index.html") || url.includes("signup.html") || url.endsWith("/") || url.endsWith("\\");

    // Check if we are on a protected page
    const protectedPages = ["dashboard.html", "students.html", "attendance.html", "marks.html"];
    const isProtectedPage = protectedPages.some(page => url.includes(page));

    if (token) {
        // If logged in and trying to access login/signup, go to dashboard
        if (isAuthPage && !url.includes("dashboard.html")) {
            window.location.href = "dashboard.html";
        }
    } else {
        // If NOT logged in and trying to access a protected page, go to login
        if (isProtectedPage) {
            window.location.href = "index.html";
        }
    }
})();

function logout() {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    window.location.href = "index.html";
}
