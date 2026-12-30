
export interface User {
  id: number;
  fullName: string;
  email: string;
  role: string;
  contactNumber?: string;
}

export function getToken(): string | null {
  return localStorage.getItem("token");
}

export function getUser(): User | null {
  const storedUser = localStorage.getItem("user");

  if (!storedUser) {
    return null;
  }

  try {
    return JSON.parse(storedUser) as User;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getToken() && getUser());
}

export function logout(): void {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  window.location.href = "/login";
}
