export const API_BASE_URL = "/api"
// export const API_BASE_URL = "http://localhost:8080"
const ACCESS_TOKEN_KEY = "accessToken"
const REFRESH_TOKEN_KEY = "refreshToken"
const AUTH_STATE_EVENT = "auth-state-changed"

let refreshRequest = null

async function parseResponse(response) {
  const isJson = response.headers.get("content-type")?.includes("application/json")
  const data = isJson ? await response.json() : null

  if (!response.ok) {
    throw new Error(data?.message || "Request failed")
  }

  return data
}

async function apiRequest(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, options)
  return parseResponse(response)
}

export function getAccessToken() {
  return localStorage.getItem(ACCESS_TOKEN_KEY)
}

export function getRefreshToken() {
  return localStorage.getItem(REFRESH_TOKEN_KEY)
}

export function hasStoredTokens() {
  return Boolean(getAccessToken() || getRefreshToken())
}

function notifyAuthStateChanged() {
  window.dispatchEvent(new Event(AUTH_STATE_EVENT))
}

export function subscribeToAuthState(callback) {
  window.addEventListener(AUTH_STATE_EVENT, callback)
  window.addEventListener("storage", callback)

  return () => {
    window.removeEventListener(AUTH_STATE_EVENT, callback)
    window.removeEventListener("storage", callback)
  }
}

export function setAuthSession(data) {
  localStorage.setItem(ACCESS_TOKEN_KEY, data.accessToken)
  localStorage.setItem(REFRESH_TOKEN_KEY, data.refreshToken)
  notifyAuthStateChanged()
}

export function clearAuthSession() {
  localStorage.removeItem(ACCESS_TOKEN_KEY)
  localStorage.removeItem(REFRESH_TOKEN_KEY)
  notifyAuthStateChanged()
}

export async function login(payload) {
  const data = await apiRequest("/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  setAuthSession(data)
  return data
}

export async function register(payload) {
  const data = await apiRequest("/auth/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  setAuthSession(data)
  return data
}

export async function refreshAccessToken() {
  if (!getRefreshToken()) {
    throw new Error("Missing refresh token")
  }

  if (!refreshRequest) {
    refreshRequest = apiRequest("/auth/refresh", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ refreshToken: getRefreshToken() }),
    })
      .then((data) => {
        setAuthSession(data)
        return data.accessToken
      })
      .finally(() => {
        refreshRequest = null
      })
  }

  return refreshRequest
}

export async function authenticatedFetch(path, options = {}) {
  const request = async (token) =>
    fetch(`${API_BASE_URL}${path}`, {
      ...options,
      headers: {
        ...(options.headers || {}),
        ...(token
          ? {
              Authorization: `Bearer ${token}`,
            }
          : {}),
      },
    })

  let response = await request(getAccessToken())

  if (response.status === 401 && getRefreshToken()) {
    try {
      const newAccessToken = await refreshAccessToken()
      response = await request(newAccessToken)
    } catch {
      clearAuthSession()
      throw new Error("Unauthorized")
    }
  }

  if (!response.ok) {
    const isJson = response.headers.get("content-type")?.includes("application/json")
    const data = isJson ? await response.json() : null
    throw new Error(data?.message || "Request failed")
  }

  return response
}

export async function getCurrentUser() {
  const response = await authenticatedFetch("/auth/me")
  return parseResponse(response)
}

export async function logout() {
  try {
    await authenticatedFetch("/auth/logout", {
      method: "POST",
    })
  } finally {
    clearAuthSession()
  }
}
