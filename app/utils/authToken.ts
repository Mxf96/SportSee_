const TOKEN_COOKIE_NAME = "sportsee_token";
const TOKEN_MAX_AGE = 24 * 60 * 60; // Durée du JWT côté backend (24 h).

// Secure en HTTPS, tout en conservant le fonctionnement en HTTP local.
function getCookieAttributes(): string {
  const secure = document.location.protocol === "https:" ? "; Secure" : "";
  return `Path=/; SameSite=Lax${secure}`;
}

export function setAuthToken(token: string): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${TOKEN_COOKIE_NAME}=${encodeURIComponent(
    token
  )}; Max-Age=${TOKEN_MAX_AGE}; ${getCookieAttributes()}`;
}

export function getAuthToken(): string | null {
  if (typeof document === "undefined") {
    return null;
  }

  const cookies = document.cookie.split(";").map((cookie) => cookie.trim());
  const prefix = `${TOKEN_COOKIE_NAME}=`;
  const tokenCookie = cookies.find((cookie) => cookie.startsWith(prefix));

  if (!tokenCookie) {
    return null;
  }

  try {
    return decodeURIComponent(tokenCookie.slice(prefix.length)) || null;
  } catch {
    // Un cookie mal encodé ne doit pas empêcher le chargement de la page.
    return null;
  }
}

export function removeAuthToken(): void {
  if (typeof document === "undefined") {
    return;
  }

  document.cookie = `${TOKEN_COOKIE_NAME}=; Max-Age=0; ${getCookieAttributes()}`;
}
