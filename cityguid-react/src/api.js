// API Service Client connecting React Frontend to Django REST Framework Backend
const API_BASE = 'http://127.0.0.1:8000/api'

export async function fetchPlacesAPI(filters = {}) {
  try {
    const params = new URLSearchParams()
    if (filters.category && filters.category !== 'all' && filters.category !== 'saved') {
      params.append('category', filters.category)
    }
    if (filters.search) {
      params.append('search', filters.search)
    }
    if (filters.minRating > 0) {
      params.append('min_rating', filters.minRating)
    }
    if (filters.sortBy) {
      params.append('sort', filters.sortBy)
    }

    const res = await fetch(`${API_BASE}/places/?${params.toString()}`)
    if (!res.ok) throw new Error('API Response Error')
    const data = await res.json()
    return { success: true, data }
  } catch (error) {
    console.warn('Django API server unreachable, using offline mode:', error)
    return { success: false, error }
  }
}

export async function fetchEmergencyAPI() {
  try {
    const res = await fetch(`${API_BASE}/emergency/`)
    if (!res.ok) throw new Error('API Error')
    const data = await res.json()
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}

export async function submitReviewAPI(placeId, reviewData) {
  try {
    const res = await fetch(`${API_BASE}/places/${placeId}/reviews/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reviewData)
    })
    if (!res.ok) throw new Error('Failed to post review')
    const data = await res.json()
    return { success: true, data }
  } catch (error) {
    return { success: false, error }
  }
}
