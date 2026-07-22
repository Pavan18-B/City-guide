import { useEffect, useMemo, useState } from 'react'
import './styles.css'

const places = {
  malls: [
    { name: 'Chandana Shopping Mall', info: 'Fashion, clothes for children to adults', rating: '4.5', img: 'https://chandanashoppingmall.com/wp-content/uploads/2025/01/Chandana-Shopping-Mall-Final-logo-1.png', address: 'Near RTC Bus Stand, Madanapalle', timings: '10:00 AM - 9:00 PM', contact: '+91 98765 43210', reviews: 'Trendy fashion, family shopping, food court', map: 'https://maps.app.goo.gl/z2LFYQ6Weoa84L9d8?g_st=ac' },
    { name: 'Vishal Mega Mart', info: 'Clothes, footwear, grocery', rating: '4.1', img: 'https://www.hindustantimes.com/ht-img/img/2024/12/13/1600x900/Vishal_Mega_Mart_1720597857588_1734067885859.jpg', address: 'Opposite Gandhi Circle, Madanapalle', timings: '9:30 AM - 9:30 PM', contact: '+91 91234 56789', reviews: 'Affordable daily essentials', map: 'https://maps.app.goo.gl/E3oDSW3ZsomR9mw3A?g_st=ac' },
    { name: 'Dmart', info: 'All types of items', rating: '4.5', img: 'https://i.ytimg.com/vi/nZA-oIMf8J4/maxresdefault.jpg', address: 'Bypass Road, Madanapalle', timings: '9:00 AM - 10:00 PM', contact: '+91 99887 77665', reviews: 'Best for groceries and bulk shopping', map: 'https://maps.app.goo.gl/7LLYeY9B8JukUF3M6?g_st=ac' },
    { name: 'Trends', info: 'Fashion and lifestyle', rating: '3.9', img: 'https://i.ytimg.com/vi/vLgIDebiOp8/hq2.jpg', address: 'Near Reliance Mall, Madanapalle', timings: '10:30 AM - 9:00 PM', contact: '+91 98765 11122', reviews: 'Popular for branded clothes', map: 'https://maps.app.goo.gl/Fis1TZ5ejEmpJpbq8?g_st=ac' },
    { name: 'Reliance Smart Bazaar', info: 'Groceries, fashion, electronics', rating: '4.3', img: 'https://th.bing.com/th/id/OIP.NQJT4nxp9UHWCwqYf8tRRwHaEk?w=274&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3', address: 'Near Reliance Mall, Madanapalle', timings: '9:00 AM - 10:00 PM', contact: '+91 91234 22233', reviews: 'One-stop shop for essentials', map: 'https://maps.app.goo.gl/relianceSmartMadanapalle' },
    { name: 'Max Fashion', info: 'Fashion and lifestyle clothing', rating: '4.2', img: 'https://snackfax.com/wp-content/uploads/2024/02/Website-featured-2-Copy-27-696x392.webp', address: 'Opposite RTC Bus Stand, Madanapalle', timings: '10:00 AM - 9:30 PM', contact: '+91 98765 55566', reviews: 'Trendy fashion at affordable prices', map: 'https://maps.app.goo.gl/maxFashionMadanapalle' },
    { name: 'Bata Showroom', info: 'Footwear and accessories', rating: '4.0', img: 'https://www.signnews.in/wp-content/uploads/2024/03/65e9beed23d07-680x430.jpeg', address: 'Near Gandhi Circle, Madanapalle', timings: '10:00 AM - 9:00 PM', contact: '+91 91234 77788', reviews: 'Best footwear collection', map: 'https://maps.app.goo.gl/bataMadanapalle' },
    { name: 'Reliance Digital', info: 'Electronics and gadgets', rating: '4.4', img: 'https://images.freekaamaal.com/post_images/1692178439.webp', address: 'Bypass Road, Madanapalle', timings: '10:00 AM - 9:30 PM', contact: '+91 99887 99900', reviews: 'Latest electronics and appliances', map: 'https://maps.app.goo.gl/28ceLr6YZQ4VsbLm9?g_st=ac' },
    { name: 'Big Bazaar', info: 'Groceries, fashion, household items', rating: '4.1', img: 'https://tse4.mm.bing.net/th/id/OIP.J-CP9HWnr8UyIRejH7l8FAHaFH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', address: 'Near RTC Depot, Madanapalle', timings: '9:00 AM - 10:00 PM', contact: '+91 98765 33344', reviews: 'Affordable shopping for families', map: 'https://maps.app.goo.gl/JJjSRZ1DxCBSRea86?g_st=ac' },
    { name: 'Pantaloons', info: 'Branded fashion clothing', rating: '4.2', img: 'https://freekaamaal.com/blog/wp-content/uploads/2022/01/pantaloons.jpg', address: 'Kadiri Road, Madanapalle', timings: '10:30 AM - 9:30 PM', contact: '+91 91234 11122', reviews: 'Trendy branded clothes', map: 'https://maps.app.goo.gl/pantaloonsMadanapalle' },
    { name: 'Lifestyle Store', info: 'Fashion, footwear, accessories', rating: '4.3', img: 'https://miro.medium.com/v2/resize:fit:1124/1*IOHve8r0Z9EWyfccZWdFNA.jpeg', address: 'Near Gandhi Circle, Madanapalle', timings: '10:00 AM - 9:00 PM', contact: '+91 98765 66677', reviews: 'Premium fashion and lifestyle', map: 'https://maps.app.goo.gl/3dPZAQfRxum7KVeV9' },
  ],
  restaurants: [
    { name: 'Spicy Hub', info: 'Multi-cuisine restaurant', rating: '4.2', img: 'https://tse3.mm.bing.net/th/id/OIP.g6_T5QomYXe-7htVt3CdXwHaHX', address: 'Opposite Reliance Mall, Madanapalle', timings: '11:00 AM - 11:00 PM', contact: '+91 91234 56789', reviews: 'Best biryani spot in town', map: 'https://maps.app.goo.gl/TxR6pAnq9GeVf3Q39?g_st=aw' },
    { name: 'Andhra Spice', info: 'Authentic Andhra cuisine', rating: '4.3', img: 'https://img.restaurantguru.com/cb0e-Restaurant-ANDHRA-SPICE-photo.jpg', address: 'Near RTC Bus Stand, Madanapalle', timings: '12:00 PM - 11:00 PM', contact: '+91 99887 77665', reviews: 'Spicy curries, family dining', map: 'https://maps.app.goo.gl/a4Wg38HSVCheNntn7?g_st=ac' },
    { name: 'Royal Arania - The Lake Restaurant', info: 'Lake view dining', rating: '4.1', img: 'https://i.ytimg.com/vi/uI_0JKU3Sw8/maxresdefault.jpg', address: 'Beside Madanapalle Lake', timings: '12:00 PM - 10:30 PM', contact: '+91 98765 22233', reviews: 'Romantic ambience, great seafood', map: 'https://maps.app.goo.gl/jW13aHdNmnKPntt86?g_st=ac' },
    { name: 'Vennela Garden Restaurant', info: 'Garden-themed dining', rating: '4.0', img: 'https://i.ytimg.com/vi/Ve8tr-ba1n0/maxresdefault.jpg', address: 'Kadiri Road, Madanapalle', timings: '11:00 AM - 11:00 PM', contact: '+91 91234 33344', reviews: 'Outdoor seating, family-friendly', map: 'https://maps.app.goo.gl/UJ1SEgockKL9UhQi8?g_st=ac' },
    { name: 'Sri Durga Restaurant', info: 'Authentic South Indian meals', rating: '4.1', img: 'https://tse1.mm.bing.net/th/id/OIP.IE-ziZ-_MsdG3QMw3tN7lgHaHS?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', address: 'Near RTC Depot, Madanapalle', timings: '7:00 AM - 10:00 PM', contact: '+91 91234 22211', reviews: 'Best place for traditional Andhra meals', map: 'https://maps.app.goo.gl/yfcJ3DwQxo9PvDEk7?g_st=ac' },
    { name: "Pitta's Bawarchi", info: 'Famous for biryani', rating: '4.4', img: 'https://tse1.mm.bing.net/th/id/OIP.7XXnisud2OpuY1o2ycXxTQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3', address: 'Near Reliance Mall, Madanapalle', timings: '12:00 PM - 11:00 PM', contact: '+91 98765 99988', reviews: 'Signature biryani, spicy curries', map: 'https://maps.app.goo.gl/Wd3kyAwAFVXV2DpL9?g_st=aw' },
  ],
  theaters: [
    { name: 'Ravi Theatre', info: 'Dolby Atmos, 1 Screen', rating: '4.3', img: 'https://i.ytimg.com/vi/Je89pKvSRYY/maxresdefault.jpg', address: 'Ram gopal naidu colony, Madanapalle', timings: '11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM', contact: '+91 99887 77665', reviews: 'Great sound system, comfy seating', map: 'https://maps.google.com/?q=Ravi+Theatre+Madanapalle' },
    { name: 'Sree Krishna Theatre', info: 'Dolby Atmos, 1 Screen', rating: '4.0', img: 'https://th.bing.com/th/id/OIP.I9UebCZXWb9fn7tDysVy4AHaHY', address: 'Kadiri Road, Madanapalle', timings: '12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM', contact: '+91 98765 44455', reviews: 'Affordable tickets, family crowd', map: 'https://maps.app.goo.gl/W3nA7rtXALrRfzrA7?g_st=ac' },
    { name: 'SP Saichitra', info: 'Dolby Atmos, 1 Screen', rating: '3.6', img: 'https://tse3.mm.bing.net/th/id/OIP.cvqENn3CeaJ6qPaHogSsJQHaNK', address: 'Ram gopal naidu colony, Madanapalle', timings: '11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM', contact: '+91 91234 55566', reviews: 'Decent seating, budget-friendly', map: 'https://maps.app.goo.gl/NEz79qzsnhtCrizt9?g_st=ac' },
    { name: 'Sri Venkateswara Theatre', info: 'Dolby Atmos, 1 Screen', rating: '4.1', img: 'https://i.ytimg.com/vi/hUW4T8nhrGk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AHUBoAC4AOKAgwIABABGGUgYihaMA8=&rs=AOn4CLB_ACitXfM5aSlYLrnHU8yzt-BOBw', address: 'Pungnur, Madanapalle', timings: '12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM', contact: '+91 91234 88899', reviews: 'Comfortable seating, popular for Telugu movie releases', map: 'https://goo.gl/maps/9rznTpMFFQBRiiFX8?g_st=aw' },
    { name: 'Sunil Theatre', info: 'Dolby Digital, 1 Screen', rating: '4.0', img: 'https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg', address: 'Ram gopal naidu colony, Madanapalle', timings: '11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM', contact: '+91 98765 66677', reviews: 'Popular for Telugu releases, budget-friendly', map: 'https://maps.app.goo.gl/9AR3CiX7zJU6CLgY8?g_st=aw' },
    { name: 'Siddartha Theatre', info: 'Dolby Atmos, 2 Screens', rating: '4.2', img: 'https://th.bing.com/th/id/OIP.zS2ekTMYDH98t9gKopc-hAHaEK?w=273&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3', address: 'Kadiri Road, Madanapalle', timings: '12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM', contact: '+91 91234 77788', reviews: 'Good sound system, family crowd', map: 'https://maps.app.goo.gl/RbjVFtKRsBX81Sv89?g_st=aw' },
    { name: 'ASR Theatre', info: 'Dolby Atmos, 1 Screen', rating: '3.9', img: 'https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg', address: 'Near Burma Street, Madanapalle', timings: '11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM', contact: '+91 99887 99900', reviews: 'Decent seating, convenient location', map: 'https://maps.app.goo.gl/yS74v5NJ9NXLdiLf9?g_st=aw' },
  ],
  busstands: [
    { name: 'Madanapalle RTC Busstand', info: 'Central Busstand', rating: '4.2', img: 'https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg', address: 'Near Z.P.H.S. School, Madanapalle', timings: '24/7', contact: '+91 98765 43210', reviews: 'Convenient location, frequent buses', map: 'https://maps.app.goo.gl/UkFqyRTm57sSLAYRA?g_st=ac' },
    { name: 'Bangalore Busstand', info: 'Transportation services', rating: '4.2', img: 'https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg', address: 'Near Z.P.H.S. School, Madanapalle', timings: '24/7', contact: '+91 98765 43210', reviews: 'Convenient location, frequent buses', map: 'https://maps.app.goo.gl/EacFbaw3DbQfgfUs5?g_st=ac' },
  ],
}

const labels = { malls: 'Shopping Malls', restaurants: 'Restaurants', theaters: 'Movie Theaters', busstands: 'Bus Stands' }

function App() {
  const [view, setView] = useState('home')
  const [selectedPlace, setSelectedPlace] = useState(null)
  const [search, setSearch] = useState('')
  const allPlaces = useMemo(() => Object.entries(places).flatMap(([type, items]) => items.map((place) => ({ ...place, type }))), [])
  const searchPlace = () => {
    const match = allPlaces.find((place) => place.name.toLowerCase().includes(search.toLowerCase().trim()))
    if (match) openDetails(match)
    else window.alert('Place not found')
  }

  const openCategory = (type) => { setSelectedPlace(null); setView(type) }
  const openDetails = (place) => { setSelectedPlace(place); setView('details'); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  return <>
    <nav className="navbar">
      <button className="brand" onClick={() => setView('home')}>⌂ Madanapalle Guide</button>
      <div className="nav-buttons"><button onClick={() => setView('home')}>Home</button>{Object.entries(labels).map(([type, label]) => <button key={type} onClick={() => openCategory(type)}>{label}</button>)}</div>
    </nav>
    <main>
      {view === 'home' && <Home search={search} setSearch={setSearch} onSearch={searchPlace} openCategory={openCategory} />}
      {labels[view] && <Category type={view} openDetails={openDetails} />}
      {view === 'details' && selectedPlace && <Details place={selectedPlace} goBack={() => setView(selectedPlace.type)} />}
    </main>
    <footer><strong>@Madanapalle Guide</strong><span>Created by Pavankumar</span></footer>
  </>
}

function Home({ search, setSearch, onSearch, openCategory }) {
  return <section className="home page-section">
    <div className="hero"><p className="eyebrow">LOCAL PICKS, MADE SIMPLE</p><h1>Discover Madanapalle</h1><p>Find shopping, food, and entertainment in one place.</p><div className="search-box"><input value={search} onChange={(event) => setSearch(event.target.value)} onKeyDown={(event) => event.key === 'Enter' && onSearch()} placeholder="Search places..." /><button onClick={onSearch}>Search</button></div></div>
    <CategorySlider openCategory={openCategory} />
    <HomeInfo openCategory={openCategory} />
  </section>
}

function CategorySlider({ openCategory }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const categoryCards = Object.entries(labels).map(([type, label]) => ({ type, label, count: places[type].length, feature: places[type][0] }))

  useEffect(() => {
    const timer = window.setInterval(() => setActiveIndex((index) => (index + 1) % categoryCards.length), 3500)
    return () => window.clearInterval(timer)
  }, [categoryCards.length])

  return <section className="category-info" aria-label="Category information">
    <div className="section-heading"><p className="eyebrow">CITY GUIDE AT A GLANCE</p><h2>Explore every corner of Madanapalle</h2></div>
    <div className="category-slider"><div className="category-track" style={{ transform: `translateX(-${activeIndex * 100}%)` }}>{categoryCards.map(({ type, label, count, feature }) => <article className="category-info-card" key={type}><div><p className="eyebrow">{label.toUpperCase()}</p><h3>{count} local places to discover</h3><p>{feature.info}. Start with {feature.name}, then browse the full {label.toLowerCase()} directory.</p><button onClick={() => openCategory(type)}>Browse {label} <span>↗</span></button></div><img src={feature.img} alt={feature.name} /></article>)}</div></div>
    <div className="slider-dots">{categoryCards.map(({ type }, index) => <button className={index === activeIndex ? 'active' : ''} key={type} onClick={() => setActiveIndex(index)} aria-label={`Show ${labels[type]} information`} />)}</div>
  </section>
}

function HomeInfo({ openCategory }) {
  return <section className="home-info"><div><p className="eyebrow">MADANAPALLE GUIDE</p><h2>Everything useful, in one place.</h2><p>Explore local shopping, food, and entertainment with simple details to help you plan your next stop.</p></div><div><h3>Quick links</h3>{Object.entries(labels).map(([type, label]) => <button key={type} onClick={() => openCategory(type)}>{label} <span>↗</span></button>)}</div><div><h3>Contact</h3><p>guide@madanapalle.com</p><p>+91 9898233274</p><p>Open local listings and discover your city with ease.</p></div></section>
}

function Category({ type, openDetails }) { return <section className="page-section"><div className="section-heading centered"><p className="eyebrow">MADANAPALLE DIRECTORY</p><h1>{labels[type]}</h1></div><div className="cards">{places[type].map((place) => <PlaceCard key={place.name} place={{ ...place, type }} openDetails={openDetails} />)}</div></section> }
function PlaceCard({ place, openDetails }) { return <article className="place-card"><img src={place.img} alt={place.name} /><div className="card-content"><span className="rating">★ {place.rating}</span><h2>{place.name}</h2><p>{place.info}</p><button onClick={() => openDetails(place)}>View details <span>↗</span></button></div></article> }
function Details({ place, goBack }) { return <section className="details page-section"><button className="back-button" onClick={goBack}>← Back to list</button><div className="details-layout"><img src={place.img} alt={place.name} /><div><p className="eyebrow">PLACE DETAILS</p><h1>{place.name}</h1><p className="details-intro">{place.info}</p><dl><div><dt>Rating</dt><dd>★ {place.rating}</dd></div><div><dt>Address</dt><dd>{place.address}</dd></div><div><dt>Timings</dt><dd>{place.timings}</dd></div><div><dt>Contact</dt><dd>{place.contact}</dd></div><div><dt>Reviews</dt><dd>{place.reviews}</dd></div></dl><a className="direction-button" href={place.map} target="_blank" rel="noreferrer">Get directions ↗</a></div></div></section> }

export default App
