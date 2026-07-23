from django.core.management.base import BaseCommand
from api.models import Place, Review, EmergencyContact

ALL_PLACES = [
    # --- MALLS ---
    {
        "place_id": "m1",
        "name": "Chandana Shopping Mall",
        "info": "Fashion, clothes for children to adults with traditional & modern wear.",
        "rating": 4.5,
        "category": "malls",
        "img": "https://chandanashoppingmall.com/wp-content/uploads/2025/01/Chandana-Shopping-Mall-Final-logo-1.png",
        "address": "Near RTC Bus Stand, Madanapalle, Annamayya Dist, AP 517325",
        "timings": "10:00 AM - 9:00 PM",
        "contact": "+91 98765 43210",
        "reviews": ["Trendy fashion, family shopping, food court", "Great saree collection"],
        "map": "https://maps.app.goo.gl/z2LFYQ6Weoa84L9d8?g_st=ac"
    },
    {
        "place_id": "m2",
        "name": "Vishal Mega Mart",
        "info": "Clothes, footwear, grocery and household items.",
        "rating": 4.1,
        "category": "malls",
        "img": "https://www.hindustantimes.com/ht-img/img/2024/12/13/1600x900/Vishal_Mega_Mart_1720597857588_1734067885859.jpg",
        "address": "Opposite Gandhi Circle, Madanapalle, Annamayya Dist, AP 517325",
        "timings": "9:30 AM - 9:30 PM",
        "contact": "+91 91234 56789",
        "reviews": ["Affordable daily essentials", "Good combo offers on groceries"],
        "map": "https://maps.app.goo.gl/E3oDSW3ZsomR9mw3A?g_st=ac"
    },
    {
        "place_id": "m3",
        "name": "Dmart",
        "info": "All types of items, groceries and bulk shopping.",
        "rating": 4.5,
        "category": "malls",
        "img": "https://i.ytimg.com/vi/nZA-oIMf8J4/maxresdefault.jpg",
        "address": "Bypass Road, Madanapalle, Annamayya Dist, AP 517325",
        "timings": "9:00 AM - 10:00 PM",
        "contact": "+91 99887 77665",
        "reviews": ["Best for groceries and bulk shopping", "Unbeatable wholesale discounts"],
        "map": "https://maps.app.goo.gl/7LLYeY9B8JukUF3M6?g_st=ac"
    },
    {
        "place_id": "m4",
        "name": "Trends",
        "info": "Fashion and lifestyle clothing.",
        "rating": 3.9,
        "category": "malls",
        "img": "https://i.ytimg.com/vi/vLgIDebiOp8/hq2.jpg",
        "address": "Near Reliance Mall, Madanapalle, AP 517325",
        "timings": "10:30 AM - 9:00 PM",
        "contact": "+91 98765 11122",
        "reviews": ["Popular for branded clothes", "Latest seasonal trends"],
        "map": "https://maps.app.goo.gl/Fis1TZ5ejEmpJpbq8?g_st=ac"
    },
    {
        "place_id": "m5",
        "name": "Reliance Smart Bazaar",
        "info": "Groceries, fashion, electronics, and home essentials.",
        "rating": 4.3,
        "category": "malls",
        "img": "https://th.bing.com/th/id/OIP.NQJT4nxp9UHWCwqYf8tRRwHaEk?w=274&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        "address": "Near Reliance Mall, Madanapalle, AP 517325",
        "timings": "9:00 AM - 10:00 PM",
        "contact": "+91 91234 22233",
        "reviews": ["One-stop shop for essentials", "Super fast checkout"],
        "map": "https://maps.app.goo.gl/relianceSmartMadanapalle"
    },
    {
        "place_id": "m6",
        "name": "Max Fashion",
        "info": "Fashion and lifestyle clothing for youth and families.",
        "rating": 4.2,
        "category": "malls",
        "img": "https://snackfax.com/wp-content/uploads/2024/02/Website-featured-2-Copy-27-696x392.webp",
        "address": "Opposite RTC Bus Stand, Madanapalle, AP 517325",
        "timings": "10:00 AM - 9:30 PM",
        "contact": "+91 98765 55566",
        "reviews": ["Trendy fashion at affordable prices", "Great kids collection"],
        "map": "https://maps.app.goo.gl/maxFashionMadanapalle"
    },
    {
        "place_id": "m7",
        "name": "Bata Showroom",
        "info": "Footwear and accessories for men, women, and kids.",
        "rating": 4.0,
        "category": "malls",
        "img": "https://www.signnews.in/wp-content/uploads/2024/03/65e9beed23d07-680x430.jpeg",
        "address": "Near Gandhi Circle, Madanapalle, AP 517325",
        "timings": "10:00 AM - 9:00 PM",
        "contact": "+91 91234 77788",
        "reviews": ["Best footwear collection", "Durable leather shoes"],
        "map": "https://maps.app.goo.gl/bataMadanapalle"
    },
    {
        "place_id": "m8",
        "name": "Reliance Digital",
        "info": "Electronics, gadgets, smartphones, and smart home appliances.",
        "rating": 4.4,
        "category": "malls",
        "img": "https://images.freekaamaal.com/post_images/1692178439.webp",
        "address": "Bypass Road, Madanapalle, AP 517325",
        "timings": "10:00 AM - 9:30 PM",
        "contact": "+91 99887 99900",
        "reviews": ["Latest electronics and appliances", "Live demo gadgets"],
        "map": "https://maps.app.goo.gl/28ceLr6YZQ4VsbLm9?g_st=ac"
    },
    {
        "place_id": "m9",
        "name": "Big Bazaar",
        "info": "Groceries, fashion, household items, and kitchenware.",
        "rating": 4.1,
        "category": "malls",
        "img": "https://tse4.mm.bing.net/th/id/OIP.J-CP9HWnr8UyIRejH7l8FAHaFH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        "address": "Near RTC Depot, Madanapalle, AP 517325",
        "timings": "9:00 AM - 10:00 PM",
        "contact": "+91 98765 33344",
        "reviews": ["Affordable shopping for families", "Great monthly grocery deals"],
        "map": "https://maps.app.goo.gl/JJjSRZ1DxCBSRea86?g_st=ac"
    },
    {
        "place_id": "m10",
        "name": "Pantaloons",
        "info": "Branded fashion clothing and casual wear.",
        "rating": 4.2,
        "category": "malls",
        "img": "https://freekaamaal.com/blog/wp-content/uploads/2022/01/pantaloons.jpg",
        "address": "Kadiri Road, Madanapalle, AP 517325",
        "timings": "10:30 AM - 9:30 PM",
        "contact": "+91 91234 11122",
        "reviews": ["Trendy branded clothes", "Wide range of festive wear"],
        "map": "https://maps.app.goo.gl/pantaloonsMadanapalle"
    },
    {
        "place_id": "m11",
        "name": "Lifestyle Store",
        "info": "Fashion, footwear, cosmetics, and accessories.",
        "rating": 4.3,
        "category": "malls",
        "img": "https://miro.medium.com/v2/resize:fit:1124/1*IOHve8r0Z9EWyfccZWdFNA.jpeg",
        "address": "Near Gandhi Circle, Madanapalle, AP 517325",
        "timings": "10:00 AM - 9:00 PM",
        "contact": "+91 98765 66677",
        "reviews": ["Premium fashion and lifestyle", "Clean store layout"],
        "map": "https://maps.app.goo.gl/3dPZAQfRxum7KVeV9"
    },

    # --- RESTAURANTS ---
    {
        "place_id": "r1",
        "name": "Spicy Hub",
        "info": "Multi-cuisine restaurant known for authentic Biryani & Tandoori.",
        "rating": 4.2,
        "category": "restaurants",
        "img": "https://tse3.mm.bing.net/th/id/OIP.g6_T5QomYXe-7htVt3CdXwHaHX",
        "address": "Opposite Reliance Mall, Madanapalle, AP 517325",
        "timings": "11:00 AM - 11:00 PM",
        "contact": "+91 91234 56789",
        "reviews": ["Best biryani spot in town", "Family friendly atmosphere"],
        "map": "https://maps.app.goo.gl/TxR6pAnq9GeVf3Q39?g_st=aw"
    },
    {
        "place_id": "r2",
        "name": "Andhra Spice",
        "info": "Authentic Andhra cuisine & spicy Rayalaseema curries.",
        "rating": 4.3,
        "category": "restaurants",
        "img": "https://img.restaurantguru.com/cb0e-Restaurant-ANDHRA-SPICE-photo.jpg",
        "address": "Near RTC Bus Stand, Madanapalle, AP 517325",
        "timings": "12:00 PM - 11:00 PM",
        "contact": "+91 99887 77665",
        "reviews": ["Spicy curries, family dining", "Delicious chicken thali"],
        "map": "https://maps.app.goo.gl/a4Wg38HSVCheNntn7?g_st=ac"
    },
    {
        "place_id": "r3",
        "name": "Royal Arania - The Lake Restaurant",
        "info": "Lake view dining experience with romantic ambience.",
        "rating": 4.1,
        "category": "restaurants",
        "img": "https://i.ytimg.com/vi/uI_0JKU3Sw8/maxresdefault.jpg",
        "address": "Beside Madanapalle Lake, AP 517325",
        "timings": "12:00 PM - 10:30 PM",
        "contact": "+91 98765 22233",
        "reviews": ["Romantic ambience, great seafood", "Beautiful sunset view"],
        "map": "https://maps.app.goo.gl/jW13aHdNmnKPntt86?g_st=ac"
    },
    {
        "place_id": "r4",
        "name": "Vennela Garden Restaurant",
        "info": "Garden-themed outdoor dining & barbecue specialities.",
        "rating": 4.0,
        "category": "restaurants",
        "img": "https://i.ytimg.com/vi/Ve8tr-ba1n0/maxresdefault.jpg",
        "address": "Kadiri Road, Madanapalle, AP 517325",
        "timings": "11:00 AM - 11:00 PM",
        "contact": "+91 91234 33344",
        "reviews": ["Outdoor seating, family-friendly", "Spacious garden huts"],
        "map": "https://maps.app.goo.gl/UJ1SEgockKL9UhQi8?g_st=ac"
    },
    {
        "place_id": "r5",
        "name": "Sri Durga Restaurant",
        "info": "Authentic South Indian banana leaf meals & tiffins.",
        "rating": 4.1,
        "category": "restaurants",
        "img": "https://tse1.mm.bing.net/th/id/OIP.IE-ziZ-_MsdG3QMw3tN7lgHaHS?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        "address": "Near RTC Depot, Madanapalle, AP 517325",
        "timings": "7:00 AM - 10:00 PM",
        "contact": "+91 91234 22211",
        "reviews": ["Best place for traditional Andhra meals", "Pure ghee South meals"],
        "map": "https://maps.app.goo.gl/yfcJ3DwQxo9PvDEk7?g_st=ac"
    },
    {
        "place_id": "r6",
        "name": "Pitta's Bawarchi",
        "info": "Famous local biryani point serving dum biryani.",
        "rating": 4.4,
        "category": "restaurants",
        "img": "https://tse1.mm.bing.net/th/id/OIP.7XXnisud2OpuY1o2ycXxTQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
        "address": "Near Reliance Mall, Madanapalle, AP 517325",
        "timings": "12:00 PM - 11:00 PM",
        "contact": "+91 98765 99988",
        "reviews": ["Signature biryani, spicy curries", "Mutton biryani is outstanding"],
        "map": "https://maps.app.goo.gl/Wd3kyAwAFVXV2DpL9?g_st=aw"
    },

    # --- THEATERS ---
    {
        "place_id": "t1",
        "name": "Ravi Theatre",
        "info": "Dolby Atmos, 1 Screen cinema with 4K laser projection.",
        "rating": 4.3,
        "category": "theaters",
        "img": "https://i.ytimg.com/vi/Je89pKvSRYY/maxresdefault.jpg",
        "address": "Ram gopal naidu colony, Madanapalle, AP 517325",
        "timings": "Shows: 11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM",
        "contact": "+91 99887 77665",
        "reviews": ["Great sound system, comfy seating", "Immersive audio"],
        "map": "https://maps.google.com/?q=Ravi+Theatre+Madanapalle"
    },
    {
        "place_id": "t2",
        "name": "Sree Krishna Theatre",
        "info": "Dolby Atmos, 1 Screen cinema for blockbuster releases.",
        "rating": 4.0,
        "category": "theaters",
        "img": "https://th.bing.com/th/id/OIP.I9UebCZXWb9fn7tDysVy4AHaHY",
        "address": "Kadir road, Marpuri street, Madanapalle, AP 517325",
        "timings": "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
        "contact": "+91 98765 44455",
        "reviews": ["Affordable tickets, family crowd", "Great Telugu releases"],
        "map": "https://maps.app.goo.gl/W3nA7rtXALrRfzrA7?g_st=ac"
    },
    {
        "place_id": "t3",
        "name": "SP Saichitra",
        "info": "Dolby Atmos, 1 Screen cinema.",
        "rating": 3.6,
        "category": "theaters",
        "img": "https://tse3.mm.bing.net/th/id/OIP.cvqENn3CeaJ6qPaHogSsJQHaNK",
        "address": "Ram gopal naidu colony, Madanapalle, AP 517325",
        "timings": "Shows: 11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM",
        "contact": "+91 91234 55566",
        "reviews": ["Decent seating, budget-friendly", "Good location"],
        "map": "https://maps.app.goo.gl/NEz79qzsnhtCrizt9?g_st=ac"
    },
    {
        "place_id": "t4",
        "name": "Sri Venkateswara Theatre",
        "info": "Dolby Atmos, 1 Screen cinema.",
        "rating": 4.1,
        "category": "theaters",
        "img": "https://i.ytimg.com/vi/hUW4T8nhrGk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AHUBoAC4AOKAgwIABABGGUgYihaMA8=&rs=AOn4CLB_ACitXfM5aSlYLrnHU8yzt-BOBw",
        "address": "Palamaner Road, Pungnur, Madanapalle, AP 517325",
        "timings": "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
        "contact": "+91 91234 88899",
        "reviews": ["Comfortable seating, popular for Telugu movie releases", "Spacious parking"],
        "map": "https://goo.gl/maps/9rznTpMFFQBRiiFX8?g_st=aw"
    },
    {
        "place_id": "t5",
        "name": "Sunil Theatre",
        "info": "Dolby Digital, 1 Screen cinema.",
        "rating": 4.0,
        "category": "theaters",
        "img": "https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg",
        "address": "Ram gopal naidu colony, Madanapalle, AP 517325",
        "timings": "Shows: 11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM",
        "contact": "+91 98765 66677",
        "reviews": ["Popular for Telugu releases, budget-friendly", "Good snack options"],
        "map": "https://maps.app.goo.gl/9AR3CiX7zJU6CLgY8?g_st=aw"
    },
    {
        "place_id": "t6",
        "name": "Siddartha Theatre",
        "info": "Dolby Atmos, 2 Screens multiplex.",
        "rating": 4.2,
        "category": "theaters",
        "img": "https://th.bing.com/th/id/OIP.zS2ekTMYDH98t9gKopc-hAHaEK?w=273&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
        "address": "Kadiri Road, Madanapalle, AP 517325",
        "timings": "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
        "contact": "+91 91234 77788",
        "reviews": ["Good sound system, family crowd", "Multiplex experience"],
        "map": "https://maps.app.goo.gl/RbjVFtKRsBX81Sv89?g_st=aw"
    },
    {
        "place_id": "t7",
        "name": "ASR Theatre",
        "info": "Dolby Atmos, 1 Screen cinema.",
        "rating": 3.9,
        "category": "theaters",
        "img": "https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg",
        "address": "Near Burma Street, Madanapalle, AP 517325",
        "timings": "Shows: 11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM",
        "contact": "+91 99887 99900",
        "reviews": ["Decent seating, convenient location", "Budget friendly tickets"],
        "map": "https://maps.app.goo.gl/yS74v5NJ9NXLdiLf9?g_st=aw"
    },

    # --- BUS STANDS & RAILWAY TRANSIT ---
    {
        "place_id": "b1",
        "name": "Madanapalle RTC Busstand",
        "info": "Central Busstand transportation services connecting Tirupati, Bangalore, Kadapa, & Hyderabad.",
        "rating": 4.2,
        "category": "busstands",
        "img": "https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg",
        "address": "Near Z.P.H.S. High School, RTC Busstand Road, Madanapalle, AP 517325",
        "timings": "24/7 Round-the-clock Services",
        "contact": "+91 08571 222040 (RTC Enquiry)",
        "reviews": ["Convenient location, frequent buses", "Reservation counter inside"],
        "map": "https://maps.app.goo.gl/UkFqyRTm57sSLAYRA?g_st=ac"
    },
    {
        "place_id": "b2",
        "name": "Bangalore Busstand",
        "info": "Express boarding depot for AC sleeper & intercity Volvo buses to Chintamani & Bengaluru.",
        "rating": 4.2,
        "category": "busstands",
        "img": "https://static.vecteezy.com/system/resources/thumbnails/052/073/386/small_2x/a-sleek-and-modern-bus-races-energetically-down-an-expansive-expressway-during-a-vibrant-sunset-symbolizing-the-concept-of-fastpaced-travel-and-capturing-the-dynamic-essence-of-urban-movement-photo.jpg",
        "address": "Bangalore Bypass Road, Madanapalle, AP 517325",
        "timings": "24/7 Hours Boarding",
        "contact": "+91 98765 43210",
        "reviews": ["Convenient location, frequent buses", "Boarding hub for AC sleeper buses"],
        "map": "https://maps.app.goo.gl/EacFbaw3DbQfgfUs5?g_st=ac"
    },
    {
        "place_id": "b3",
        "name": "Madanapalle Road Railway Station (MPL)",
        "info": "Indian Railways Station (Station Code: MPL) serving Madanapalle on the Guntakal-Pakala line with express trains to Tirupati, Bangalore, & Kadapa.",
        "rating": 4.4,
        "category": "busstands",
        "img": "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&auto=format&fit=crop",
        "address": "NH-205, Nethaji Colony, Chinna Tippasamudram (CTS), Madanapalle, Annamayya District, AP 517319",
        "timings": "24/7 Round-the-clock Train Operations",
        "contact": "139 (Indian Railway Enquiry)",
        "reviews": ["Clean platform, frequent passenger & express trains to Tirupati and Bangalore", "Easy auto connectivity"],
        "map": "https://maps.google.com/?q=Madanapalle+Road+Railway+Station"
    },

    # --- HOSPITALS ---
    {
        "place_id": "h1",
        "name": "Government Area Hospital",
        "info": "Major public multi-specialty healthcare center equipped with 24/7 Emergency & ICU.",
        "rating": 4.3,
        "category": "hospitals",
        "img": "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=600&auto=format&fit=crop",
        "address": "Hospital Road, Madanapalle, Annamayya District, AP 517325",
        "timings": "24 Hours Emergency Service",
        "contact": "+91 08571 222100",
        "reviews": ["Free emergency care & blood bank", "Qualified doctors on duty"],
        "map": "https://maps.google.com/?q=Government+Hospital+Madanapalle"
    },
    {
        "place_id": "h2",
        "name": "Apex Super Speciality Hospital",
        "info": "Advanced multi-specialty hospital for cardiology, orthopedics, and trauma emergency care.",
        "rating": 4.5,
        "category": "hospitals",
        "img": "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&auto=format&fit=crop",
        "address": "Near Gandhi Circle, Madanapalle, Annamayya District, AP 517325",
        "timings": "24 Hours Emergency & Pharmacy",
        "contact": "+91 91234 99000",
        "reviews": ["Modern diagnostic labs", "Attentive nursing staff"],
        "map": "https://maps.google.com/?q=Apex+Hospital+Madanapalle"
    },

    # --- TOURIST & HILLS ---
    {
        "place_id": "v1",
        "name": "Horsley Hills (Yenugulla Mallamma Konda)",
        "info": "Famous hill station at 4,232 feet (1,290m) altitude with cool climate, eucalyptus forests, APTDC Haritha Resort, viewpoint, and mini zoo.",
        "rating": 4.7,
        "category": "tourist",
        "img": "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&auto=format&fit=crop",
        "address": "Horsley Hills Road, Madanapalle Mandal, Annamayya District, AP 517325",
        "timings": "6:00 AM - 7:00 PM (Best sunrise & sunset views)",
        "contact": "+91 08571 286300 (APTDC Resort)",
        "reviews": ["Breathtaking valley view", "Pleasant chilly breeze all year round", "Zipline & adventure sports"],
        "map": "https://maps.google.com/?q=Horsley+Hills"
    },
    {
        "place_id": "v2",
        "name": "Rishi Valley Bird Sanctuary & School",
        "info": "World-famous eco-friendly educational centre & bird sanctuary founded in 1931 by philosopher Jiddu Krishnamurti.",
        "rating": 4.8,
        "category": "tourist",
        "img": "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&auto=format&fit=crop",
        "address": "Rishi Valley Education Centre, KFI, Madanapalle, Annamayya District, AP 517352",
        "timings": "9:00 AM - 5:00 PM",
        "contact": "+91 08571 280622",
        "reviews": ["Peaceful spiritual surroundings", "Bird sanctuary with over 200 bird species"],
        "map": "https://maps.google.com/?q=Rishi+Valley+Madanapalle"
    },
    {
        "place_id": "v3",
        "name": "Gurramkonda Fort & Rangin Mahal",
        "info": "Historic 14th century hilltop fort of Vijayanagara kings and Tipu Sultan with stunning architectural ruins.",
        "rating": 4.4,
        "category": "tourist",
        "img": "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?w=600&auto=format&fit=crop",
        "address": "Gurramkonda Fort Hill, NH-71, Gurramkonda, Annamayya District, AP 517297",
        "timings": "8:00 AM - 5:30 PM",
        "contact": "Archaeological Survey of India (ASI)",
        "reviews": ["Rich historical heritage", "Trekking to top offers great panoramic views"],
        "map": "https://maps.google.com/?q=Gurramkonda+Fort"
    },
    {
        "place_id": "v4",
        "name": "Kaigal Waterfalls (Dumukurallu Waterfalls)",
        "info": "Natural 40-foot cascade waterfall located inside the Koundinya Wildlife Sanctuary.",
        "rating": 4.6,
        "category": "tourist",
        "img": "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&auto=format&fit=crop",
        "address": "Near Kaigal Village, Palamaner-Madanapalle Road, Annamayya District, AP 517425",
        "timings": "9:00 AM - 5:00 PM",
        "contact": "+91 98765 00011",
        "reviews": ["Lush forest surroundings", "Best visit after monsoons"],
        "map": "https://maps.google.com/?q=Kaigal+Waterfalls"
    },

    # --- COLLEGES & INSTITUTIONS ---
    {
        "place_id": "c1",
        "name": "MITS - Madanapalle Institute of Technology & Science",
        "info": "Autonomous engineering college (NAAC A+ accredited) offering B.Tech, M.Tech, MCA, and MBA degrees.",
        "rating": 4.6,
        "category": "colleges",
        "img": "https://images.unsplash.com/photo-1562774053-701939374585?w=600&auto=format&fit=crop",
        "address": "Post Box No 14, Kadiri Road, Angallu, Madanapalle, Annamayya District, AP 517325",
        "timings": "9:00 AM - 5:00 PM",
        "contact": "+91 08571 280255",
        "reviews": ["Top placement records in MNCs", "Modern green campus & robotics labs"],
        "map": "https://maps.google.com/?q=MITS+Madanapalle"
    },
    {
        "place_id": "c2",
        "name": "BT College (Besant Theosophical College)",
        "info": "Historic college established in 1915 by Dr. Annie Besant where Rabindranath Tagore set 'Jana Gana Mana' to music.",
        "rating": 4.7,
        "category": "colleges",
        "img": "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&auto=format&fit=crop",
        "address": "College Road, Opposite Municipal Office, Madanapalle, Annamayya District, AP 517325",
        "timings": "9:30 AM - 4:30 PM",
        "contact": "+91 08571 222035",
        "reviews": ["Historic national heritage campus", "Affiliated to Sri Venkateswara University"],
        "map": "https://maps.google.com/?q=BT+College+Madanapalle"
    },
    {
        "place_id": "c3",
        "name": "Viswam Engineering & Pharmacy Colleges",
        "info": "Premier technical campus offering B.Tech, B.Pharmacy, and Diploma programs.",
        "rating": 4.3,
        "category": "colleges",
        "img": "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&auto=format&fit=crop",
        "address": "Angallu, Madanapalle, Annamayya District, AP 517325",
        "timings": "9:00 AM - 4:30 PM",
        "contact": "+91 08571 280111",
        "reviews": ["Well-equipped pharmaceutical labs", "Active campus placements"],
        "map": "https://maps.google.com/?q=Viswam+College+Madanapalle"
    },
    {
        "place_id": "c4",
        "name": "Government Degree College for Men",
        "info": "Public higher education degree college offering BA, B.Com, and B.Sc courses.",
        "rating": 4.2,
        "category": "colleges",
        "img": "https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&auto=format&fit=crop",
        "address": "C.T.M. Road, Madanapalle, Annamayya District, AP 517325",
        "timings": "9:30 AM - 5:00 PM",
        "contact": "+91 08571 222120",
        "reviews": ["Spacious green campus", "Experienced faculty"],
        "map": "https://maps.google.com/?q=Government+Degree+College+Madanapalle"
    }
]

EMERGENCY_DATA = [
    {"service": "Police Control Room", "number": "100", "icon": "fa-shield-halved"},
    {"service": "Medical Emergency Ambulance", "number": "108", "icon": "fa-truck-medical"},
    {"service": "Fire Rescue Services", "number": "101", "icon": "fa-fire-extinguisher"},
    {"service": "Railway Police (GRP)", "number": "1512", "icon": "fa-train"},
    {"service": "APSRTC Bus Station Enquiry", "number": "08571-222040", "icon": "fa-bus"}
]

class Command(BaseCommand):
    help = "Seed database with real Madanapalle city guide places, railway station, tourist hills, colleges, and emergency contacts"

    def handle(self, *args, **options):
        self.stdout.write("Seeding database with authentic Madanapalle data...")
        for p in ALL_PLACES:
            reviews = p.pop("reviews", [])
            place, created = Place.objects.update_or_create(
                place_id=p["place_id"],
                defaults=p
            )
            for r_text in reviews:
                Review.objects.get_or_create(
                    place=place,
                    text=r_text,
                    defaults={"author": "Verified Visitor", "rating": 5.0}
                )

        for em in EMERGENCY_DATA:
            EmergencyContact.objects.get_or_create(
                service=em["service"],
                defaults=em
            )

        self.stdout.write(self.style.SUCCESS("Successfully seeded all real Madanapalle places & Railway Station into Django database!"))
