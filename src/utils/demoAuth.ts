// Frontend-only demo authentication.
// Accounts and the current session are kept in the browser's localStorage,
// so this works on a static host with no backend. Passwords are stored as
// SHA-256 hashes, never as plain text.

export type DemoUser = {
  name: string;
  company: string;
  email: string;
  passwordHash: string;
  createdAt: string;
};

const USERS_KEY = "tenderwise-demo-users";
const SESSION_KEY = "tenderwise-demo-session";

function readUsers(): DemoUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? (JSON.parse(raw) as DemoUser[]) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: DemoUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export async function registerUser(input: {
  name: string;
  company: string;
  email: string;
  password: string;
}): Promise<DemoUser> {
  const email = input.email.trim().toLowerCase();
  const users = readUsers();

  if (users.some((u) => u.email === email)) {
    throw new Error("An account with this email already exists. Please log in.");
  }

  const user: DemoUser = {
    name: input.name.trim(),
    company: input.company.trim(),
    email,
    passwordHash: await hashPassword(input.password),
    createdAt: new Date().toISOString(),
  };

  writeUsers([...users, user]);
  return user;
}

export async function loginUser(emailInput: string, password: string): Promise<DemoUser> {
  const email = emailInput.trim().toLowerCase();
  const user = readUsers().find((u) => u.email === email);

  if (!user || user.passwordHash !== (await hashPassword(password))) {
    throw new Error("Incorrect email or password.");
  }

  localStorage.setItem(SESSION_KEY, user.email);
  return user;
}

export function getCurrentUser(): DemoUser | null {
  const email = localStorage.getItem(SESSION_KEY);
  if (!email) return null;
  return readUsers().find((u) => u.email === email) ?? null;
}

export function logoutUser() {
  localStorage.removeItem(SESSION_KEY);
}
