// Demo accounts for the RBAC activity.
const accounts = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "staff", password: "staff123", role: "staff" },
  { username: "user", password: "user123", role: "user" }
];

function login(username, password) {
  const account = accounts.find(function (account) {
    return account.username === username && account.password === password;
  });

  if (!account) {
    return null;
  }

  const session = { username: account.username, role: account.role };
  sessionStorage.setItem("session", JSON.stringify(session));
  return session;
}

function getSession() {
  const savedSession = sessionStorage.getItem("session");
  if (!savedSession) return null;

  try {
    const session = JSON.parse(savedSession);
    if (session && accounts.some(function (account) {
      return account.username === session.username && account.role === session.role;
    })) {
      return session;
    }
  } catch {
    // Invalid session data is treated as signed out.
  }

  sessionStorage.removeItem("session");
  return null;
}

function requireRole(role) {
  const session = getSession();
  if (!session) {
    window.location.replace("../index.html");
  } else if (session.role !== role) {
    window.location.replace(session.role + "-dashboard.html");
  }
}

function logout() {
  sessionStorage.removeItem("session");
  window.location.replace("../index.html");
}
