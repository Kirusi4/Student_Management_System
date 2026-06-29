function loadDashboardMetrics() {
  const totalStudents = studentList.length;
  const presentCount = attendanceList.filter(a => a.status === "Present").length;
  const attendancePercent = attendanceList.length
    ? Math.round((presentCount / attendanceList.length) * 100)
    : 0;
  const avgMarks =
    marksData.length
      ? Math.round(
          marksData.reduce((sum, m) => sum + m.total, 0) / marksData.length / 5
        )
      : 0;
  const notifications = (attendancePercent < 75 ? 1 : 0) + (avgMarks < 50 ? 1 : 0);

  if (document.getElementById("totalStudents"))
    document.getElementById("totalStudents").innerText = totalStudents;
  if (document.getElementById("attendancePercent"))
    document.getElementById("attendancePercent").innerText = attendancePercent + "%";
  if (document.getElementById("avgMarks"))
     document.getElementById("avgMarks").innerText = avgMarks + "%";
  if (document.getElementById("notifications"))
    document.getElementById("notifications").innerText = notifications;
}

// Call dashboard metrics if on dashboard page
loadDashboardMetrics();