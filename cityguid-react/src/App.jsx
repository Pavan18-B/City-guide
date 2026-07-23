import React, { useState, useEffect, useMemo } from 'react'
import './styles.css'
import { fetchPlacesAPI, fetchEmergencyAPI, submitReviewAPI } from './api'

// Fallback Master Dataset for Madanapalle City Guide
const FALLBACK_PLACES = {
  malls: [
    {
      id: 'm1',
      name: 'Chandana Shopping Mall',
      info: 'Fashion, clothes for children to adults with traditional & modern wear.',
      rating: 4.5,
      category: 'malls',
      img: 'https://chandanashoppingmall.com/wp-content/uploads/2025/01/Chandana-Shopping-Mall-Final-logo-1.png',
      address: 'Near RTC Bus Stand, Madanapalle, AP 517325',
      timings: '10:00 AM - 9:00 PM',
      contact: '+91 98765 43210',
      reviews: ['Trendy fashion, family shopping, food court', 'Great saree collection'],
      map: 'https://maps.app.goo.gl/z2LFYQ6Weoa84L9d8?g_st=ac'
    },
    {
      id: 'm2',
      name: 'Vishal Mega Mart',
      info: 'Clothes, footwear, grocery and household items.',
      rating: 4.1,
      category: 'malls',
      img: 'https://www.hindustantimes.com/ht-img/img/2024/12/13/1600x900/Vishal_Mega_Mart_1720597857588_1734067885859.jpg',
      address: 'Opposite Gandhi Circle, Madanapalle, AP 517325',
      timings: '9:30 AM - 9:30 PM',
      contact: '+91 91234 56789',
      reviews: ['Affordable daily essentials', 'Good combo offers on groceries'],
      map: 'https://maps.app.goo.gl/E3oDSW3ZsomR9mw3A?g_st=ac'
    },
    {
      id: 'm3',
      name: 'Dmart',
      info: 'All types of items, groceries and bulk shopping.',
      rating: 4.5,
      category: 'malls',
      img: 'https://i.ytimg.com/vi/nZA-oIMf8J4/maxresdefault.jpg',
      address: 'Bypass Road, Madanapalle, AP 517325',
      timings: '9:00 AM - 10:00 PM',
      contact: '+91 99887 77665',
      reviews: ['Best for groceries and bulk shopping'],
      map: 'https://maps.app.goo.gl/7LLYeY9B8JukUF3M6?g_st=ac'
    }
  ],
  restaurants: [
    {
      id: 'r1',
      name: 'Spicy Hub',
      info: 'Multi-cuisine restaurant known for authentic Biryani & Tandoori.',
      rating: 4.2,
      category: 'restaurants',
      img: 'https://tse3.mm.bing.net/th/id/OIP.g6_T5QomYXe-7htVt3CdXwHaHX',
      address: 'Opposite Reliance Mall, Madanapalle, AP 517325',
      timings: '11:00 AM - 11:00 PM',
      contact: '+91 91234 56789',
      reviews: ['Best biryani spot in town'],
      map: 'https://maps.app.goo.gl/TxR6pAnq9GeVf3Q39?g_st=aw'
    },
    {
      id: 'r2',
      name: 'Andhra Spice',
      info: 'Authentic Andhra cuisine.',
      rating: 4.3,
      category: 'restaurants',
      img: 'https://img.restaurantguru.com/cb0e-Restaurant-ANDHRA-SPICE-photo.jpg',
      address: 'Near RTC Bus Stand, Madanapalle, AP 517325',
      timings: '12:00 PM - 11:00 PM',
      contact: '+91 99887 77665',
      reviews: ['Spicy curries, family dining'],
      map: 'https://maps.app.goo.gl/a4Wg38HSVCheNntn7?g_st=ac'
    }
  ],
  theaters: [
    {
      id: 't1',
      name: 'Ravi Theatre',
      info: 'Dolby Atmos, 1 Screen cinema.',
      rating: 4.3,
      category: 'theaters',
      img: 'https://i.ytimg.com/vi/Je89pKvSRYY/maxresdefault.jpg',
      address: 'Ram gopal naidu colony, Madanapalle, AP 517325',
      timings: 'Shows: 11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM',
      contact: '+91 99887 77665',
      reviews: ['Great sound system, comfy seating'],
      map: 'https://maps.google.com/?q=Ravi+Theatre+Madanapalle'
    }
  ],
  busstands: [
    {
      id: 'b1',
      name: 'Madanapalle RTC Busstand',
      info: 'Central Busstand transportation services.',
      rating: 4.2,
      category: 'busstands',
      img: 'https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg',
      address: 'Near Z.P.H.S. High School, Madanapalle, AP 517325',
      timings: '24/7 Round-the-clock Services',
      contact: '+91 08571 222040',
      reviews: ['Convenient location, frequent buses'],
      map: 'https://maps.app.goo.gl/UkFqyRTm57sSLAYRA?g_st=ac'
    },
    {
      id: 'b3',
      name: 'Madanapalle Road Railway Station (MPL)',
      info: 'Indian Railways Station Code: MPL (Guntakal-Pakala Line).',
      rating: 4.4,
      category: 'busstands',
      img: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&auto=format&fit=crop',
      address: 'NH-205, Nethaji Colony, Chinna Tippasamudram, Madanapalle, AP 517319',
      timings: '24/7 Train Operations',
      contact: '139',
      reviews: ['Clean platform, frequent passenger & express trains'],
      map: 'https://maps.google.com/?q=Madanapalle+Road+Railway+Station'
    }
  ],
  hospitals: [
    {
      id: 'h1',
      name: 'Government Area Hospital',
      info: 'Major public multi-specialty hospital with 24/7 Emergency & ICU.',
      rating: 4.3,
      category: 'hospitals',
      img: 'https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&auto=format&fit=crop',
      address: 'Hospital Road, Madanapalle, AP 517325',
      timings: '24 Hours Emergency Service',
      contact: '+91 08571 222100',
      reviews: ['Free emergency care & blood bank'],
      map: 'https://maps.google.com/?q=Government+Hospital+Madanapalle'
    }
  ],
  tourist: [
    {
      id: 'v1',
      name: 'Horsley Hills (Yenugulla Mallamma Konda)',
      info: 'Famous hill station at 4,232 feet altitude with cool climate and eucalyptus forests.',
      rating: 4.7,
      category: 'tourist',
      img: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop',
      address: 'Horsley Hills Road, Madanapalle Mandal, AP 517325',
      timings: '6:00 AM - 7:00 PM',
      contact: '+91 08571 286300',
      reviews: ['Breathtaking valley view'],
      map: 'https://maps.google.com/?q=Horsley+Hills'
    }
  ],
  colleges: [
    {
      id: 'c1',
      name: 'MITS - Madanapalle Institute of Technology & Science',
      info: 'Autonomous engineering college (NAAC A+) offering B.Tech, M.Tech, MCA, and MBA.',
      rating: 4.6,
      category: 'colleges',
      img: 'https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop',
      address: 'Kadiri Road, Angallu, Madanapalle, AP 517325',
      timings: '9:00 AM - 5:00 PM',
      contact: '+91 08571 280255',
      reviews: ['Top placement records in MNCs'],
      map: 'https://maps.google.com/?q=MITS+Madanapalle'
    }
  ]
}

const CATEGORY_NAV = {
  home: { label: 'Home', icon: 'fa-house' },
  malls: { label: 'Shopping Malls', icon: 'fa-bag-shopping' },
  restaurants: { label: 'Restaurants', icon: 'fa-utensils' },
  theaters: { label: 'Theaters', icon: 'fa-film' },
  busstands: { label: 'Bus Stands', icon: 'fa-bus' },
  hospitals: { label: 'Hospitals', icon: 'fa-kit-medical' },
  tourist: { label: 'Tourist Hills', icon: 'fa-mountain-sun' },
  colleges: { label: 'Colleges', icon: 'fa-graduation-cap' },
  saved: { label: 'Saved Places', icon: 'fa-bookmark' }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState('home')
  const [searchQuery, setSearchQuery] = useState('')
  const [minRatingFilter, setMinRatingFilter] = useState(0)
  const [sortBy, setSortBy] = useState('rating-desc')
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [emergencyModalOpen, setEmergencyModalOpen] = useState(false)

  // API State
  const [apiConnected, setApiConnected] = useState(false)
  const [apiPlacesList, setApiPlacesList] = useState([])
  const [emergencyContacts, setEmergencyContacts] = useState([])

  // Carousel Slide State
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)

  // Theme Switch State
  const [theme, setTheme] = useState(() => localStorage.getItem('mg_theme') || 'light')

  // Saved Bookmarks
  const [savedIds, setSavedIds] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mg_saved') || '[]')
    } catch {
      return []
    }
  })

  // User Custom Reviews State Sync
  const [localReviews, setLocalReviews] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mg_custom_reviews') || '{}')
    } catch {
      return {}
    }
  })

  // Auth State
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('mg_user') || 'null')
    } catch {
      return null
    }
  })
  const [authModalOpen, setAuthModalOpen] = useState(false)
  const [authMode, setAuthMode] = useState('login') // 'login' or 'signup'
  const [authForm, setAuthForm] = useState({ name: '', identifier: '', password: '', confirmPassword: '' })
  const [authError, setAuthError] = useState('')

  // Sync Auth User
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('mg_user', JSON.stringify(currentUser))
    } else {
      localStorage.removeItem('mg_user')
    }
  }, [currentUser])

  // Sync Theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('mg_theme', theme)
  }, [theme])

  // Auth Handlers
  const handleAuthSubmit = (e) => {
    e.preventDefault()
    setAuthError('')

    if (!authForm.identifier.trim() || !authForm.password.trim()) {
      setAuthError('Please enter your email or phone number and password.')
      return
    }

    if (authMode === 'signup') {
      if (!authForm.name.trim()) {
        setAuthError('Please enter your full name.')
        return
      }
      if (authForm.password !== authForm.confirmPassword) {
        setAuthError('Passwords do not match.')
        return
      }
    }

    const loggedUser = {
      name: authMode === 'signup' ? authForm.name.trim() : (authForm.identifier.split('@')[0] || authForm.identifier),
      identifier: authForm.identifier.trim()
    }
    setCurrentUser(loggedUser)
    setAuthModalOpen(false)
    setAuthForm({ name: '', identifier: '', password: '', confirmPassword: '' })
  }

  const handleLogout = () => {
    setCurrentUser(null)
  }

  // Sync Saved Places
  useEffect(() => {
    localStorage.setItem('mg_saved', JSON.stringify(savedIds))
  }, [savedIds])

  // Sync Local Reviews
  useEffect(() => {
    localStorage.setItem('mg_custom_reviews', JSON.stringify(localReviews))
  }, [localReviews])

  // Fetch Django REST API Places
  useEffect(() => {
    async function loadDjangoData() {
      const fetchCat = activeCategory === 'home' || activeCategory === 'saved' ? 'all' : activeCategory
      const res = await fetchPlacesAPI({
        category: fetchCat,
        search: searchQuery,
        minRating: minRatingFilter,
        sortBy
      })

      if (res.success && Array.isArray(res.data)) {
        setApiConnected(true)
        setApiPlacesList(res.data)
      } else {
        setApiConnected(false)
      }
    }
    loadDjangoData()
  }, [activeCategory, searchQuery, minRatingFilter, sortBy])

  // Fetch Emergency contacts
  useEffect(() => {
    async function loadEmergency() {
      const res = await fetchEmergencyAPI()
      if (res.success && Array.isArray(res.data)) {
        setEmergencyContacts(res.data)
      }
    }
    loadEmergency()
  }, [])

  // Flatten fallback dataset
  const fallbackList = useMemo(() => Object.values(FALLBACK_PLACES).flat(), [])

  // Master List of items
  const masterPlacesList = useMemo(() => {
    return apiConnected ? apiPlacesList : fallbackList
  }, [apiConnected, apiPlacesList, fallbackList])

  // Slide Cards Data: 1 representative card for every category
  const categorySlideCards = useMemo(() => {
    const categories = ['malls', 'restaurants', 'theaters', 'busstands', 'hospitals', 'tourist', 'colleges']
    return categories.map((catKey) => {
      const matchingPlace = masterPlacesList.find((p) => p.category === catKey) || {
        name: CATEGORY_NAV[catKey]?.label || catKey,
        info: 'Explore places in this category',
        rating: 4.5,
        img: 'https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?w=600&auto=format&fit=crop'
      }
      return {
        categoryKey: catKey,
        label: CATEGORY_NAV[catKey]?.label || catKey,
        icon: CATEGORY_NAV[catKey]?.icon || 'fa-globe',
        featurePlace: matchingPlace
      }
    })
  }, [masterPlacesList])

  // Auto-play Slide Carousel Timer
  useEffect(() => {
    if (activeCategory !== 'home') return
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % categorySlideCards.length)
    }, 4000)
    return () => clearInterval(timer)
  }, [activeCategory, categorySlideCards.length])

  // Filtered Places for Category Views
  const displayingPlaces = useMemo(() => {
    if (activeCategory === 'saved') {
      return masterPlacesList.filter((p) => savedIds.includes(p.id || p.place_id))
    }

    if (activeCategory === 'home') {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim()
        return masterPlacesList.filter(
          (place) =>
            place.name.toLowerCase().includes(q) ||
            place.info.toLowerCase().includes(q) ||
            place.address.toLowerCase().includes(q)
        )
      }
      return masterPlacesList
    }

    return masterPlacesList.filter((place) => place.category === activeCategory)
  }, [masterPlacesList, activeCategory, savedIds, searchQuery])

  // Toggle Bookmark
  const toggleSave = (id, event) => {
    if (event) event.stopPropagation()
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    )
  }

  // Handle Review Submission
  const handleAddReview = async (placeId, reviewText, authorName) => {
    if (!reviewText.trim()) return
    const author = authorName.trim() || 'Verified Resident'
    if (apiConnected) {
      await submitReviewAPI(placeId, { author, text: reviewText, rating: 5.0 })
      const res = await fetchPlacesAPI({ category: activeCategory === 'home' ? 'all' : activeCategory })
      if (res.success) setApiPlacesList(res.data)
    }
    setLocalReviews((prev) => ({
      ...prev,
      [placeId]: [...(prev[placeId] || []), { author, text: reviewText, date: 'Today' }]
    }))
  }

  return (
    <div className="app-container">
      {/* --- Header Navigation Bar --- */}
      <header className="header-navbar">
        <div className="header-content">
          <button className="brand-logo" onClick={() => { setActiveCategory('home'); setSearchQuery(''); }}>
            <div className="brand-icon">
              <i className="fa-solid fa-city"></i>
            </div>
            <span>Madanapalle Guide</span>
          </button>

          {/* Navigation Tabs (Home instead of All) */}
          <nav className={`nav-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
            {Object.entries(CATEGORY_NAV).map(([catKey, { label, icon }]) => (
              <button
                key={catKey}
                className={`nav-btn ${activeCategory === catKey ? 'active' : ''}`}
                onClick={() => {
                  setActiveCategory(catKey)
                  setMobileMenuOpen(false)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <i className={`fa-solid ${icon}`}></i>
                <span>{label}</span>
                {catKey === 'saved' && savedIds.length > 0 && (
                  <span className="pill-count">{savedIds.length}</span>
                )}
              </button>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="header-actions">
            {/* User Login / Profile Badge */}
            {currentUser ? (
              <div className="user-profile-badge">
                <i className="fa-solid fa-circle-user" style={{ color: 'var(--accent-cyan)' }}></i>
                <span>Hi, {currentUser.name}</span>
                <button
                  onClick={handleLogout}
                  title="Sign Out"
                  style={{ color: 'var(--accent-rose)', marginLeft: '4px' }}
                >
                  <i className="fa-solid fa-right-from-bracket"></i>
                </button>
              </div>
            ) : (
              <button
                className="action-btn-primary"
                style={{ padding: '8px 18px', fontSize: '0.85rem' }}
                onClick={() => { setAuthMode('login'); setAuthError(''); setAuthModalOpen(true); }}
              >
                <i className="fa-solid fa-right-to-bracket"></i>
                <span>Log In</span>
              </button>
            )}

            {/* Theme Toggle */}
            <button
              className="icon-btn"
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            >
              <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            </button>

            {/* Emergency Hotline Button */}
            <button
              className="icon-btn"
              onClick={() => setEmergencyModalOpen(true)}
              title="Emergency Helpline Numbers"
              style={{ color: 'var(--accent-rose)', borderColor: 'rgba(225, 29, 72, 0.4)' }}
            >
              <i className="fa-solid fa-phone-volume"></i>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              className="icon-btn mobile-menu-toggle"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
            </button>
          </div>
        </div>
      </header>

      {/* --- Main Body Content --- */}
      <main className="main-content">
        {/* Sleek Hero Banner (Cleaned up, no 'powered by framework' badge) */}
        <section className="hero-section">
          <div className="hero-bg-glow"></div>
          <div className="hero-content">
            <h1 className="hero-title">
              Discover <span>Madanapalle</span>
            </h1>
            <p className="hero-subtitle">
              Explore shopping, food, movie theaters, transit, healthcare, and scenic hills in one place.
            </p>

            {/* Hero Search Box */}
            <div className="hero-search-wrapper">
              <div className="search-input-group">
                <i className="fa-solid fa-magnifying-glass"></i>
                <input
                  type="text"
                  placeholder="Search malls, restaurants, theaters, hospitals, colleges..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery('')} style={{ color: 'var(--text-muted)' }}>
                    <i className="fa-solid fa-circle-xmark"></i>
                  </button>
                )}
              </div>
              <button className="search-btn">
                <span>Search</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </section>

        {/* ====================================================
            HOME PAGE VIEW (Carousel Slide Cards + Category Links)
           ==================================================== */}
        {activeCategory === 'home' && !searchQuery.trim() && (
          <div className="home-container">
            {/* Category Slides Carousel */}
            <section className="slider-section" style={{ marginBottom: '48px' }}>
              <div className="section-header">
                <h2 className="section-title">
                  <i className="fa-solid fa-layer-group"></i> Explore Categories
                </h2>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button
                    className="icon-btn"
                    onClick={() =>
                      setCurrentSlideIndex(
                        (prev) => (prev - 1 + categorySlideCards.length) % categorySlideCards.length
                      )
                    }
                  >
                    <i className="fa-solid fa-chevron-left"></i>
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() =>
                      setCurrentSlideIndex((prev) => (prev + 1) % categorySlideCards.length)
                    }
                  >
                    <i className="fa-solid fa-chevron-right"></i>
                  </button>
                </div>
              </div>

              {/* Slide Card Component */}
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 'var(--radius-lg)',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-md)'
                }}
              >
                {categorySlideCards.map((slide, idx) => {
                  if (idx !== currentSlideIndex) return null
                  const place = slide.featurePlace

                  return (
                    <div
                      key={slide.categoryKey}
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                        alignItems: 'center',
                        minHeight: '360px'
                      }}
                    >
                      <div style={{ padding: '36px' }}>
                        <span
                          style={{
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--accent-cyan)',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            marginBottom: '10px'
                          }}
                        >
                          <i className={`fa-solid ${slide.icon}`}></i> {slide.label}
                        </span>
                        <h2
                          style={{
                            fontFamily: 'Outfit, sans-serif',
                            fontSize: '2rem',
                            fontWeight: 800,
                            color: 'var(--text-primary)',
                            marginBottom: '12px',
                            lineHeight: 1.2
                          }}
                        >
                          {place.name}
                        </h2>
                        <p style={{ color: 'var(--text-secondary)', marginBottom: '20px', fontSize: '0.95rem' }}>
                          {place.info}
                        </p>
                        <button
                          className="action-btn-primary"
                          style={{ display: 'inline-flex', width: 'auto' }}
                          onClick={() => {
                            setActiveCategory(slide.categoryKey)
                            window.scrollTo({ top: 0, behavior: 'smooth' })
                          }}
                        >
                          <span>Browse {slide.label}</span>
                          <i className="fa-solid fa-arrow-up-right-from-square"></i>
                        </button>
                      </div>

                      <div style={{ height: '100%', minHeight: '260px', overflow: 'hidden' }}>
                        <img
                          src={place.img}
                          alt={place.name}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src =
                              'https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?w=600&auto=format&fit=crop'
                          }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Slider Dots */}
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '16px' }}>
                {categorySlideCards.map((s, index) => (
                  <button
                    key={s.categoryKey}
                    onClick={() => setCurrentSlideIndex(index)}
                    style={{
                      width: index === currentSlideIndex ? '28px' : '10px',
                      height: '10px',
                      borderRadius: '10px',
                      background: index === currentSlideIndex ? 'var(--accent-cyan)' : 'var(--border-color)',
                      transition: 'all 0.3s ease',
                      border: 'none'
                    }}
                  />
                ))}
              </div>
            </section>

            {/* Quick Category Jump Pills */}
            <section style={{ marginBottom: '40px' }}>
              <div className="section-header">
                <h2 className="section-title">
                  <i className="fa-solid fa-grid-2"></i> All Categories
                </h2>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                  gap: '16px'
                }}
              >
                {Object.entries(CATEGORY_NAV)
                  .filter(([key]) => key !== 'home' && key !== 'saved')
                  .map(([catKey, { label, icon }]) => {
                    const count = masterPlacesList.filter((p) => p.category === catKey).length
                    return (
                      <div
                        key={catKey}
                        className="place-card"
                        style={{ padding: '24px', cursor: 'pointer', textAlign: 'center' }}
                        onClick={() => {
                          setActiveCategory(catKey)
                          window.scrollTo({ top: 0, behavior: 'smooth' })
                        }}
                      >
                        <div
                          style={{
                            width: '48px',
                            height: '48px',
                            borderRadius: '50%',
                            background: 'var(--bg-primary)',
                            color: 'var(--accent-cyan)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '1.4rem',
                            margin: '0 auto 12px'
                          }}
                        >
                          <i className={`fa-solid ${icon}`}></i>
                        </div>
                        <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '4px' }}>
                          {label}
                        </h3>
                        <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                          {count} Local Places
                        </span>
                      </div>
                    )
                  })}
              </div>
            </section>
          </div>
        )}

        {/* ====================================================
            CATEGORY VIEW / SEARCH RESULTS GRID
           ==================================================== */}
        {(activeCategory !== 'home' || searchQuery.trim()) && (
          <div>
            {/* Filter Bar */}
            <div className="controls-bar">
              <div className="secondary-filters">
                <div className="filter-group">
                  <span className="filter-label">
                    <i className="fa-solid fa-filter"></i> Rating:
                  </span>
                  <select
                    className="filter-select"
                    value={minRatingFilter}
                    onChange={(e) => setMinRatingFilter(Number(e.target.value))}
                  >
                    <option value={0}>All Ratings</option>
                    <option value={4.0}>4.0+ Stars ★</option>
                    <option value={4.5}>4.5+ Top Rated ★</option>
                  </select>
                </div>

                <div className="filter-group">
                  <span className="filter-label">
                    <i className="fa-solid fa-arrow-down-short-wide"></i> Sort By:
                  </span>
                  <select
                    className="sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="rating-desc">Highest Rated</option>
                    <option value="name-asc">Name (A to Z)</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Results Title */}
            <div className="section-header">
              <h2 className="section-title">
                <i className={`fa-solid ${CATEGORY_NAV[activeCategory]?.icon || 'fa-globe'}`}></i>
                {searchQuery.trim() ? `Search Results for "${searchQuery}"` : CATEGORY_NAV[activeCategory]?.label || 'Places'}
              </h2>
              <span className="results-count">
                Showing <strong>{displayingPlaces.length}</strong> places
              </span>
            </div>

            {/* Grid */}
            {displayingPlaces.length > 0 ? (
              <div className="places-grid">
                {displayingPlaces.map((place) => {
                  const pId = place.id || place.place_id
                  const isSaved = savedIds.includes(pId)

                  return (
                    <article className="place-card" key={pId}>
                      <div className="card-image-wrapper">
                        <img
                          src={place.img}
                          alt={place.name}
                          onError={(e) => {
                            e.target.onerror = null
                            e.target.src =
                              'https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?w=600&auto=format&fit=crop'
                          }}
                        />
                        <span className="card-tag">
                          {CATEGORY_NAV[place.category]?.label || place.category}
                        </span>
                        <button
                          className={`card-bookmark-btn ${isSaved ? 'saved' : ''}`}
                          onClick={(e) => toggleSave(pId, e)}
                          title={isSaved ? 'Remove bookmark' : 'Save place'}
                        >
                          <i className={`fa-${isSaved ? 'solid' : 'regular'} fa-bookmark`}></i>
                        </button>
                      </div>

                      <div className="card-body">
                        <div className="card-header-row">
                          <h3 className="card-title">{place.name}</h3>
                          <div className="rating-badge">
                            <i className="fa-solid fa-star"></i>
                            <span>{place.rating}</span>
                          </div>
                        </div>

                        <p className="card-description">{place.info}</p>

                        <div className="card-meta-list">
                          <div className="card-meta-item">
                            <i className="fa-solid fa-location-dot"></i>
                            <span>{place.address}</span>
                          </div>
                          <div className="card-meta-item">
                            <i className="fa-solid fa-clock"></i>
                            <span>{place.timings}</span>
                          </div>
                        </div>

                        <div className="card-footer">
                          <button
                            className="details-btn"
                            onClick={() => setSelectedPlace(place)}
                          >
                            <span>View Details</span>
                            <i className="fa-solid fa-chevron-right"></i>
                          </button>
                          <a
                            href={place.map}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="direction-btn-icon"
                            title="Get Directions on Google Maps"
                          >
                            <i className="fa-solid fa-diamond-turn-right"></i>
                          </a>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            ) : (
              <div className="empty-state">
                <i className="fa-solid fa-compass-drafting empty-icon"></i>
                <h3>No Places Found</h3>
                <p>We couldn't find any places matching your current search or rating filters.</p>
                <button
                  className="reset-search-btn"
                  onClick={() => {
                    setSearchQuery('')
                    setActiveCategory('home')
                    setMinRatingFilter(0)
                  }}
                >
                  Return to Home
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* --- Details View Modal --- */}
      {selectedPlace && (
        <div className="modal-overlay" onClick={() => setSelectedPlace(null)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setSelectedPlace(null)}>
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="details-hero-image">
              <img
                src={selectedPlace.img}
                alt={selectedPlace.name}
                onError={(e) => {
                  e.target.onerror = null
                  e.target.src =
                    'https://images.unsplash.com/photo-1477959858617-67f30ac4ce78?w=600&auto=format&fit=crop'
                }}
              />
            </div>

            <div className="details-body">
              <div className="details-header">
                <div>
                  <span className="hero-badge">{selectedPlace.category.toUpperCase()}</span>
                  <h2 className="details-title">{selectedPlace.name}</h2>
                </div>
                <div className="rating-badge" style={{ fontSize: '1rem', padding: '6px 12px' }}>
                  <i className="fa-solid fa-star"></i>
                  <span>{selectedPlace.rating}</span>
                </div>
              </div>

              <p className="hero-subtitle" style={{ textAlign: 'left', margin: 0, color: 'var(--text-secondary)' }}>
                {selectedPlace.info}
              </p>

              <div className="details-info-grid">
                <div className="info-item">
                  <i className="fa-solid fa-location-dot"></i>
                  <div>
                    <label>Address</label>
                    <p>{selectedPlace.address}</p>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fa-solid fa-clock"></i>
                  <div>
                    <label>Timings</label>
                    <p>{selectedPlace.timings}</p>
                  </div>
                </div>
                <div className="info-item">
                  <i className="fa-solid fa-phone"></i>
                  <div>
                    <label>Contact</label>
                    <p>{selectedPlace.contact}</p>
                  </div>
                </div>
              </div>

              <div className="details-actions-bar">
                <a
                  href={selectedPlace.map}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="action-btn-primary"
                >
                  <i className="fa-solid fa-location-arrow"></i>
                  <span>Get Directions on Google Maps</span>
                </a>
                <a
                  href={`tel:${selectedPlace.contact.replace(/\s+/g, '')}`}
                  className="action-btn-secondary"
                >
                  <i className="fa-solid fa-phone"></i>
                  <span>Call Venue</span>
                </a>
              </div>

              {/* Reviews Section */}
              <div className="reviews-section">
                <h4>
                  <i className="fa-solid fa-comments"></i> Visitor Reviews & Feedback
                </h4>

                {selectedPlace.reviews?.map((revText, idx) => (
                  <div className="review-card" key={idx}>
                    <div className="review-author">
                      <span>Verified Local Guide</span>
                      <span>★ 5.0</span>
                    </div>
                    <p style={{ marginTop: '4px' }}>"{revText}"</p>
                  </div>
                ))}

                {localReviews[selectedPlace.id || selectedPlace.place_id]?.map((rev, idx) => (
                  <div className="review-card" key={`loc-${idx}`}>
                    <div className="review-author">
                      <span>{rev.author}</span>
                      <span>{rev.date}</span>
                    </div>
                    <p style={{ marginTop: '4px' }}>"{rev.text}"</p>
                  </div>
                ))}

                <form
                  className="add-review-form"
                  onSubmit={(e) => {
                    e.preventDefault()
                    const name = e.target.author.value
                    const comment = e.target.comment.value
                    handleAddReview(selectedPlace.id || selectedPlace.place_id, comment, name)
                    e.target.reset()
                  }}
                >
                  <input type="text" name="author" placeholder="Your Name (Optional)" />
                  <textarea name="comment" rows="2" placeholder="Write your review or tip about this place..." required></textarea>
                  <button type="submit">Submit Review</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Emergency Modal */}
      {emergencyModalOpen && (
        <div className="modal-overlay" onClick={() => setEmergencyModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
            <button className="modal-close-btn" onClick={() => setEmergencyModalOpen(false)}>
              <i className="fa-solid fa-xmark"></i>
            </button>
            <div className="details-body">
              <div className="details-header">
                <h2 className="details-title" style={{ color: 'var(--accent-rose)' }}>
                  <i className="fa-solid fa-triangle-exclamation"></i> Emergency Hotlines
                </h2>
              </div>
              <div className="emergency-grid">
                {(emergencyContacts.length > 0 ? emergencyContacts : [
                  { service: "Police Control Room", number: "100", icon: "fa-shield-halved" },
                  { service: "Medical Ambulance", number: "108", icon: "fa-truck-medical" },
                  { service: "Fire Services", number: "101", icon: "fa-fire-extinguisher" },
                  { service: "APSRTC Bus Station", number: "08571-222040", icon: "fa-bus" }
                ]).map((em, idx) => (
                  <div className="emergency-card" key={idx}>
                    <div className="emergency-icon"><i className={`fa-solid ${em.icon}`}></i></div>
                    <div className="emergency-info">
                      <h5>{em.service}</h5>
                      <a href={`tel:${em.number.replace(/\s+/g, '')}`}>{em.number}</a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* --- Login & Create Account Modal (Home Background Styled) --- */}
      {authModalOpen && (
        <div className="modal-overlay" onClick={() => setAuthModalOpen(false)}>
          <div className="auth-modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close-btn" onClick={() => setAuthModalOpen(false)}>
              <i className="fa-solid fa-xmark"></i>
            </button>

            <div className="auth-header">
              <div className="brand-icon" style={{ margin: '0 auto 12px', width: '44px', height: '44px' }}>
                <i className="fa-solid fa-city"></i>
              </div>
              <h2>{authMode === 'login' ? 'Welcome Back' : 'Create Account'}</h2>
              <p>{authMode === 'login' ? 'Sign in to save places & post reviews' : 'Join Madanapalle Guide today'}</p>
            </div>

            {/* Auth Mode Toggle Tabs */}
            <div className="auth-tabs">
              <button
                className={`auth-tab-btn ${authMode === 'login' ? 'active' : ''}`}
                onClick={() => { setAuthMode('login'); setAuthError(''); }}
              >
                Log In
              </button>
              <button
                className={`auth-tab-btn ${authMode === 'signup' ? 'active' : ''}`}
                onClick={() => { setAuthMode('signup'); setAuthError(''); }}
              >
                Create Account
              </button>
            </div>

            {authError && (
              <div style={{ padding: '10px 14px', borderRadius: 'var(--radius-sm)', background: 'rgba(225, 29, 72, 0.15)', border: '1px solid var(--accent-rose)', color: 'var(--accent-rose)', fontSize: '0.85rem', marginBottom: '16px', fontWeight: 600 }}>
                <i className="fa-solid fa-triangle-exclamation" style={{ marginRight: '6px' }}></i>
                {authError}
              </div>
            )}

            <form className="auth-form" onSubmit={handleAuthSubmit}>
              {authMode === 'signup' && (
                <div className="auth-input-group">
                  <label><i className="fa-solid fa-user"></i> Full Name</label>
                  <div className="auth-input-wrapper">
                    <i className="fa-solid fa-id-card"></i>
                    <input
                      type="text"
                      placeholder="e.g. Pavankumar"
                      value={authForm.name}
                      onChange={(e) => setAuthForm({ ...authForm, name: e.target.value })}
                      required
                    />
                  </div>
                </div>
              )}

              <div className="auth-input-group">
                <label><i className="fa-solid fa-mobile-screen-button"></i> Email or Phone Number</label>
                <div className="auth-input-wrapper">
                  <i className="fa-solid fa-at"></i>
                  <input
                    type="text"
                    placeholder="name@example.com or +91 9876543210"
                    value={authForm.identifier}
                    onChange={(e) => setAuthForm({ ...authForm, identifier: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="auth-input-group">
                <label><i className="fa-solid fa-lock"></i> Password</label>
                <div className="auth-input-wrapper">
                  <i className="fa-solid fa-key"></i>
                  <input
                    type="password"
                    placeholder="••••••••"
                    value={authForm.password}
                    onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                    required
                  />
                </div>
              </div>

              {authMode === 'signup' && (
                <div className="auth-input-group">
                  <label><i className="fa-solid fa-shield"></i> Confirm Password</label>
                  <div className="auth-input-wrapper">
                    <i className="fa-solid fa-check-double"></i>
                    <input
                      type="password"
                      placeholder="••••••••"
                      value={authForm.confirmPassword}
                      onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })}
                      required
                    />
                  </div>
                </div>
              )}

              <button type="submit" className="auth-submit-btn">
                <span>{authMode === 'login' ? 'Sign In' : 'Create Account'}</span>
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer style={{ marginTop: 'auto', padding: '40px 24px', background: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', textAlign: 'center' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div className="brand-logo" style={{ fontSize: '1.2rem' }}>
            <div className="brand-icon" style={{ width: '32px', height: '32px', fontSize: '0.9rem' }}>
              <i className="fa-solid fa-city"></i>
            </div>
            <span>Madanapalle Guide</span>
          </div>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            © {new Date().getFullYear()} <strong>Madanapalle Guide</strong> • Built by Pavankumar
          </div>
        </div>
      </footer>
    </div>
  )
}
