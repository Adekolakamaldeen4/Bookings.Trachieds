// ===== AUTH DATABASE (ONLY 5 USERS) =====
const users = [
  { matric: "22/30GB003", password: "MUHAMMED" },
  { matric: "22/30GA013", password: "KAMALDEEN" },
  { matric: "22/30GC110", password: "MUMINI" },
  { matric: "22/56EF089", password: "GBOLAHAN" },
  { matric: "22/30GC089", password: "DOMINION" }
];


function loginUser() {
  const matricInput = document.getElementById("matric").value.trim();
  const passwordInput = document.getElementById("password").value.trim();

  const user = users.find(
    u => u.matric === matricInput && u.password === passwordInput
  );

  if (user) {
    
    localStorage.setItem("matric", user.matric);
    localStorage.setItem("firstname", user.password);

    window.location.href = "dashboard.html";
  } else {
    alert("Invalid matric number or password");
  }
}


function loadDashboard() {
  const matric = localStorage.getItem("matric");
  const firstname = localStorage.getItem("firstname");

  if (!matric || !firstname) {
    window.location.href = "login.html";
  }

  document.getElementById("studentMatric").innerText = matric;
  document.getElementById("welcomeName").innerText = firstname;
}


function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}
