// In dev, Vite proxies /api → localhost:5000, so base is empty.
// In production, set VITE_API_URL to your Railway backend URL.
const API_BASE = import.meta.env.VITE_API_URL || ''

export default API_BASE
