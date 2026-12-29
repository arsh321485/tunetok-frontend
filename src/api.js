const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "")

export function mediaUrl(url) {
  if (!url) return ""
  if (/^https?:\/\//i.test(url)) return url
  return `${BASE}${url.startsWith("/") ? url : `/${url}`}`
}

export function setToken(token) {
  if (token) localStorage.setItem("tt_token", token)
  else localStorage.removeItem("tt_token")
}

export async function request(path, { method = "GET", body, auth = true } = {}) {
  const headers = {}
  const token = auth ? localStorage.getItem("tt_token") : ""
  if (token) headers.Authorization = `Token ${token}`
  if (body !== undefined) headers["Content-Type"] = "application/json"
  const response = await fetch(`${BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  })
  const text = await response.text()
  const data = text ? JSON.parse(text) : null
  if (!response.ok) {
    if (response.status === 401 && String(data?.detail || "").toLowerCase().includes("invalid token")) setToken("")
    const error = new Error(data?.detail || "Something went wrong")
    error.status = response.status
    error.data = data
    throw error
  }
  return data
}

export const api = {
  requestOtp: (body) => request("/api/auth/request-otp/", { method: "POST", body, auth: false }),
  verifyOtp: (body) => request("/api/auth/verify-otp/", { method: "POST", body, auth: false }),
  me: () => request("/api/auth/me/"),
  saveMe: (body) => request("/api/auth/me/", { method: "PATCH", body }),
  saveTrack: (body) => request("/api/auth/track/", { method: "POST", body }),
  saveTerms: (body) => request("/api/auth/terms/", { method: "POST", body }),
  choosePlan: (plan) => request("/api/auth/plan/", { method: "POST", body: { plan } }),
  logout: () => request("/api/auth/logout/", { method: "POST", body: {} }),
  acceptConsent: (token) => request(`/api/auth/consent/${token}/`, { method: "POST", body: {} }),
  home: () => request("/api/home/"),
  syllabus: (params) => request(`/api/syllabus/?${new URLSearchParams(params)}`),
  samples: () => request("/api/samples/"),
  subject: (slug) => request(`/api/subjects/${slug}/`),
  chapter: (id) => request(`/api/chapters/${id}/`),
  item: (id) => request(`/api/items/${id}/`),
  progress: (id, position_seconds) => request(`/api/items/${id}/`, { method: "POST", body: { position_seconds } }),
  star: (id, body) => request(`/api/items/${id}/star/`, { method: "POST", body }),
  variant: (id, body) => request(`/api/items/${id}/variant/`, { method: "POST", body }),
  library: (tab, q) => request(`/api/library/?tab=${tab}&q=${encodeURIComponent(q || "")}`),
  palaces: () => request("/api/palaces/"),
  palace: (slug) => request(`/api/palaces/${slug}/`),
  requestPalace: (note) => request("/api/palaces/request/", { method: "POST", body: { note } }),
  songify: (body) => request("/api/songify/", { method: "POST", body }),
  songs: () => request("/api/songify/"),
  questions: (chapter) => request(`/api/questions/${chapter ? `?chapter=${chapter}` : ""}`),
  refreshQuestions: (chapter) => request("/api/questions/", { method: "POST", body: { chapter } }),
  draw: () => request("/api/draw/"),
  saveDraw: (body) => request("/api/draw/", { method: "POST", body }),
}
