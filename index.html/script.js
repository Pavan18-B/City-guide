function showSection(id) {
  document.querySelectorAll('.section, .details').forEach(sec => sec.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}
const places = {
  malls: [
  {
    name: "Chandana Shopping Mall",
    img: "https://chandanashoppingmall.com/wp-content/uploads/2025/01/Chandana-Shopping-Mall-Final-logo-1.png",
    info: "Fashion, clothes for children to adults",
    rating: "⭐ 4.5",
    map: "https://maps.app.goo.gl/z2LFYQ6Weoa84L9d8?g_st=ac",
    address: "Near RTC Bus Stand, Madanapalle",
    timings: "10:00 AM – 9:00 PM",
    contact: "+91 98765 43210",
    reviews: "Trendy fashion, family shopping, food court"
  },
  {
    name: "Vishal Mega Mart",
    img: "https://www.hindustantimes.com/ht-img/img/2024/12/13/1600x900/Vishal_Mega_Mart_1720597857588_1734067885859.jpg",
    info: "Clothes, footwear, grocery",
    rating: "⭐ 4.1",
    map: "https://maps.app.goo.gl/E3oDSW3ZsomR9mw3A?g_st=ac",
    address: "Opposite Gandhi Circle, Madanapalle",
    timings: "9:30 AM – 9:30 PM",
    contact: "+91 91234 56789",
    reviews: "Affordable daily essentials"
  },
  {
    name: "Dmart",
    img: "https://i.ytimg.com/vi/nZA-oIMf8J4/maxresdefault.jpg",
    info: "All types of items",
    rating: "⭐ 4.5",
    map: "https://maps.app.goo.gl/7LLYeY9B8JukUF3M6?g_st=ac",
    address: "Bypass Road, Madanapalle",
    timings: "9:00 AM – 10:00 PM",
    contact: "+91 99887 77665",
    reviews: "Best for groceries and bulk shopping"
  },
  {
    name: "Trends",
    img: "https://i.ytimg.com/vi/vLgIDebiOp8/hq2.jpg",
    info: "Fashion and lifestyle",
    rating: "⭐ 3.9",
    map: "https://maps.app.goo.gl/Fis1TZ5ejEmpJpbq8?g_st=ac",
    address: "Near Reliance Mall, Madanapalle",
    timings: "10:30 AM – 9:00 PM",
    contact: "+91 98765 11122",
    reviews: "Popular for branded clothes"
  },
  {
    name: "Reliance Smart Bazaar",
    img: "https://th.bing.com/th/id/OIP.NQJT4nxp9UHWCwqYf8tRRwHaEk?w=274&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    info: "Groceries, fashion, electronics",
    rating: "⭐ 4.3",
    map: "https://maps.app.goo.gl/relianceSmartMadanapalle",
    address: "Near Reliance Mall, Madanapalle",
    timings: "9:00 AM – 10:00 PM",
    contact: "+91 91234 22233",
    reviews: "One-stop shop for essentials"
  },
  {
    name: "Max Fashion",
    img: "https://snackfax.com/wp-content/uploads/2024/02/Website-featured-2-Copy-27-696x392.webp",
    info: "Fashion and lifestyle clothing",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/maxFashionMadanapalle",
    address: "Opposite RTC Bus Stand, Madanapalle",
    timings: "10:00 AM – 9:30 PM",
    contact: "+91 98765 55566",
    reviews: "Trendy fashion at affordable prices"
  },
  {
    name: "Bata Showroom",
    img: "https://www.signnews.in/wp-content/uploads/2024/03/65e9beed23d07-680x430.jpeg",
    info: "Footwear and accessories",
    rating: "⭐ 4.0",
    map: "https://maps.app.goo.gl/bataMadanapalle",
    address: "Near Gandhi Circle, Madanapalle",
    timings: "10:00 AM – 9:00 PM",
    contact: "+91 91234 77788",
    reviews: "Best footwear collection"
  },
  {
    name: "Reliance Digital",
    img: "https://images.freekaamaal.com/post_images/1692178439.webp",
    info: "Electronics and gadgets",
    rating: "⭐ 4.4",
    map: "https://maps.app.goo.gl/28ceLr6YZQ4VsbLm9?g_st=ac",
    address: "Bypass Road, Madanapalle",
    timings: "10:00 AM – 9:30 PM",
    contact: "+91 99887 99900",
    reviews: "Latest electronics and appliances"
  },
  {
    name: "Big Bazaar",
    img: "https://tse4.mm.bing.net/th/id/OIP.J-CP9HWnr8UyIRejH7l8FAHaFH?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    info: "Groceries, fashion, household items",
    rating: "⭐ 4.1",
    map: "https://maps.app.goo.gl/JJjSRZ1DxCBSRea86?g_st=ac",
    address: "Near RTC Depot, Madanapalle",
    timings: "9:00 AM – 10:00 PM",
    contact: "+91 98765 33344",
    reviews: "Affordable shopping for families"
  },
  {
    name: "Pantaloons",
    img: "https://freekaamaal.com/blog/wp-content/uploads/2022/01/pantaloons.jpg",
    info: "Branded fashion clothing",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/pantaloonsMadanapalle",
    address: "Kadiri Road, Madanapalle",
    timings: "10:30 AM – 9:30 PM",
    contact: "+91 91234 11122",
    reviews: "Trendy branded clothes"
  },
  {
    name: "Lifestyle Store",
    img: "https://miro.medium.com/v2/resize:fit:1124/1*IOHve8r0Z9EWyfccZWdFNA.jpeg",
    info: "Fashion, footwear, accessories",
    rating: "⭐ 4.3",
    map: "https://maps.app.goo.gl/3dPZAQfRxum7KVeV9",
    address: "Near Gandhi Circle, Madanapalle",
    timings: "10:00 AM – 9:00 PM",
    contact: "+91 98765 66677",
    reviews: "Premium fashion and lifestyle"
  },
  ],
  restaurants: [
  {
    name: "Spicy Hub",
    img: "https://tse3.mm.bing.net/th/id/OIP.g6_T5QomYXe-7htVt3CdXwHaHX",
    info: "Multi-cuisine restaurant",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/TxR6pAnq9GeVf3Q39?g_st=aw",
    address: "Opposite Reliance Mall, Madanapalle",
    timings: "11:00 AM – 11:00 PM",
    contact: "+91 91234 56789",
    reviews: "Best biryani spot in town"
  },
  {
    name: "Andhra Spice",
    img: "https://img.restaurantguru.com/cb0e-Restaurant-ANDHRA-SPICE-photo.jpg",
    info: "Authentic Andhra cuisine",
    rating: "⭐ 4.3",
    map: "https://maps.app.goo.gl/a4Wg38HSVCheNntn7?g_st=ac",
    address: "Near RTC Bus Stand, Madanapalle",
    timings: "12:00 PM – 11:00 PM",
    contact: "+91 99887 77665",
    reviews: "Spicy curries, family dining"
  },
  {
    name: "Royal Arania - The Lake Restaurant",
    img: "https://i.ytimg.com/vi/uI_0JKU3Sw8/maxresdefault.jpg",
    info: "Lake view dining",
    rating: "⭐ 4.1",
    map: "https://maps.app.goo.gl/jW13aHdNmnKPntt86?g_st=ac",
    address: "Beside Madanapalle Lake",
    timings: "12:00 PM – 10:30 PM",
    contact: "+91 98765 22233",
    reviews: "Romantic ambience, great seafood"
  },
  {
    name: "Vennela Garden Restaurant",
    img: "https://i.ytimg.com/vi/Ve8tr-ba1n0/maxresdefault.jpg",
    info: "Garden-themed dining",
    rating: "⭐ 4.0",
    map: "https://maps.app.goo.gl/UJ1SEgockKL9UhQi8?g_st=ac",
    address: "Kadiri Road, Madanapalle",
    timings: "11:00 AM – 11:00 PM",
    contact: "+91 91234 33344",
    reviews: "Outdoor seating, family-friendly"
  },
  {
    name: "Sri Durga Restaurant",
    img: "https://tse1.mm.bing.net/th/id/OIP.IE-ziZ-_MsdG3QMw3tN7lgHaHS?r=0&rs=1&pid=ImgDetMain&o=7&rm=3", // replace with actual image
    info: "Authentic South Indian meals",
    rating: "⭐ 4.1",
    map: "https://maps.app.goo.gl/yfcJ3DwQxo9PvDEk7?g_st=ac", 
    address: "Near RTC Depot, Madanapalle",
    timings: "7:00 AM – 10:00 PM",
    contact: "+91 91234 22211",
    reviews: "Best place for traditional Andhra meals"
  },
  {
    name: "Pitta's Bawarchi",
    img: "https://tse1.mm.bing.net/th/id/OIP.7XXnisud2OpuY1o2ycXxTQHaHa?r=0&rs=1&pid=ImgDetMain&o=7&rm=3",
    info: "Famous for biryani",
    rating: "⭐ 4.4",
    map: "https://maps.app.goo.gl/Wd3kyAwAFVXV2DpL9?g_st=aw",
    address: "Near Reliance Mall, Madanapalle",
    timings: "12:00 PM – 11:00 PM",
    contact: "+91 98765 99988",
    reviews: "Signature biryani, spicy curries"
  },
  ],
  busstands: [
  {
    name: "Madanapalle RTC Busstand",
    img: "https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg",
    info: "Central Busstand",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/UkFqyRTm57sSLAYRA?g_st=ac",
    address: "Near Z.P.H.S. School, Madanapalle",
    timings: "24/7",
    contact: "+91 98765 43210",
    reviews: "Convenient location, frequent buses"
  },
  {
    name: "Bangalore Busstand",
    img: "https://i.ytimg.com/vi/UXkFIZFwgb8/maxresdefault.jpg",
    info: "Transportation services",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/EacFbaw3DbQfgfUs5?g_st=ac",
    address: "Near Z.P.H.S. School, Madanapalle",
    timings: "24/7",
    contact: "+91 98765 43210",
    reviews: "Convenient location, frequent buses"
  }
  ],
  theaters: [
  {
    name: "Ravi Theatre",
    img: "https://i.ytimg.com/vi/Je89pKvSRYY/maxresdefault.jpg",
    info: "Dolby Atmos, 1 Screen",
    rating: "⭐ 4.3",
    map: "https://maps.google.com/?q=Ravi+Theatre+Madanapalle",
    address: "Ram gopal naidu colony, Madanapalle",
    timings: "Shows: 11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM",
    contact: "+91 99887 77665",
    reviews: "Great sound system, comfy seating"
  },
  {
    name: "Sree Krishna Theatre",
    img: "https://th.bing.com/th/id/OIP.I9UebCZXWb9fn7tDysVy4AHaHY",
    info: "Dolby Atmos, 1 Screen",
    rating: "⭐ 4.0",
    map: "https://maps.app.goo.gl/W3nA7rtXALrRfzrA7?g_st=ac",
    address: "kadir road,marpuri steet, Madanapalle",
    timings: "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
    contact: "+91 98765 44455",
    reviews: "Affordable tickets, family crowd"
  },
  {
    name: "SP Saichitra",
    img: "https://tse3.mm.bing.net/th/id/OIP.cvqENn3CeaJ6qPaHogSsJQHaNK",
    info: "Dolby Atmos, 1 Screen",
    rating: "⭐ 3.6",
    map: "https://maps.app.goo.gl/NEz79qzsnhtCrizt9?g_st=ac",
    address: "Ram gopal naidu colony, Madanapalle",
    timings: "Shows: 11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM",
    contact: "+91 91234 55566",
    reviews: "Decent seating, budget-friendly"
  },
  {
    name: "Sri Venkateswara Theatre",
    img: "https://i.ytimg.com/vi/hUW4T8nhrGk/maxresdefault.jpg?sqp=-oaymwEmCIAKENAF8quKqQMa8AEB-AHUBoAC4AOKAgwIABABGGUgYihaMA8=&rs=AOn4CLB_ACitXfM5aSlYLrnHU8yzt-BOBw",
    info: "Dolby Atmos, 1 Screen",
    rating: "⭐ 4.1",
    map: "https://goo.gl/maps/9rznTpMFFQBRiiFX8?g_st=aw",
    address: "pungnur, Madanapalle",
    timings: "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
    contact: "+91 91234 88899",
    reviews: "Comfortable seating, popular for Telugu movie releases"
  },
  {
    name: "Sunil Theatre",
    img: "https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg",
    info: "Dolby Digital, 1 Screen",
    rating: "⭐ 4.0",
    map: "https://maps.app.goo.gl/9AR3CiX7zJU6CLgY8?g_st=aw", 
    address: "Ram gopal naidu colony, Madanapalle",
    timings: "Shows: 11:00 AM, 2:30 PM, 6:30 PM, 9:30 PM",
    contact: "+91 98765 66677",
    reviews: "Popular for Telugu releases, budget-friendly"
  },
  {
    name: "Siddartha Theatre",
    img: "https://th.bing.com/th/id/OIP.zS2ekTMYDH98t9gKopc-hAHaEK?w=273&h=180&c=7&r=0&o=7&dpr=1.5&pid=1.7&rm=3",
    info: "Dolby Atmos, 2 Screens",
    rating: "⭐ 4.2",
    map: "https://maps.app.goo.gl/RbjVFtKRsBX81Sv89?g_st=aw",
    address: "Kadiri Road, Madanapalle",
    timings: "Shows: 12:00 PM, 3:00 PM, 7:00 PM, 10:00 PM",
    contact: "+91 91234 77788",
    reviews: "Good sound system, family crowd"
  },
  {
    name: "ASR Theatre",
    img: "https://static.vecteezy.com/system/resources/previews/010/922/079/original/film-reel-icon-on-white-background-film-strip-sign-film-reel-movie-symbol-flat-style-vector.jpg",
    info: "Dolby Atmos, 1 Screen",
    rating: "⭐ 3.9",
    map: "https://maps.app.goo.gl/yS74v5NJ9NXLdiLf9?g_st=aw",
    address: "near burma st, Madanapalle",
    timings: "Shows: 11:30 AM, 2:30 PM, 6:30 PM, 9:30 PM",
    contact: "+91 99887 99900",
    reviews: "Decent seating, convenient location"
  }
  ],

};
// CREATE CARDS
function renderCards(){
    Object.keys(places).forEach(type=>{
        const container =
        document.getElementById(type+"Cards");
        container.innerHTML="";
        places[type].forEach(place=>{
            const card=document.createElement("div");
            card.className="card";
            card.innerHTML=`
            <img src="${place.img}" 
            alt="${place.name}">
            <div class="card-content">
            <h2>${place.name}</h2>
            <p>${place.info}</p>
            <span class="rating">
            ${place.rating}
            </span>
            <button class="view-btn">
            View Details →
            </button>
            </div>
            `;
            card.querySelector(".view-btn")
            .onclick=function(e){
                e.stopPropagation();
                openDetails(place);
            };
            card.onclick=()=>openDetails(place);
            container.appendChild(card);
        });
    });
}
// DETAILS PAGE
function openDetails(place){
document.getElementById("placeImg")
.src=place.img;
document.getElementById("placeName")
.textContent=place.name;
document.getElementById("placeInfo")
.innerHTML=`
<p>
<strong>Category:</strong>
${place.info}
</p>
<p>
<strong>⭐ Rating:</strong>
${place.rating}
</p>
<p>
<strong>📍 Address:</strong>
${place.address}
</p>
<p>
<strong>🕒 Timings:</strong>
${place.timings}
</p>
<p>
<strong>📞 Contact:</strong>
${place.contact}
</p>
<p>
<strong>💬 Reviews:</strong>
${place.reviews}
</p>
`;
document.getElementById("mapBtn")
.onclick=function(){
window.open(place.map,"_blank");
};
showSection("details");
}
// SEARCH FUNCTION
function searchPlace(){
let searchValue=
document.getElementById("searchInput")
.value
.toLowerCase()
.trim();
if(searchValue===""){
alert("Please enter a place name");
return;
}
let foundPlace=null;
let foundType=null;
Object.keys(places).forEach(type=>{
places[type].forEach(place=>{
if(place.name.toLowerCase()
.includes(searchValue)){
foundPlace=place;
foundType=type;
}
});
});
if(foundPlace){
showSection(foundType);
setTimeout(()=>{
let cards=
document.querySelectorAll(".card");
cards.forEach(card=>{
if(card.innerText
.includes(foundPlace.name)){
card.scrollIntoView({
behavior:"smooth",
block:"center"
});
card.style.border=
"3px solid #2563eb";
setTimeout(()=>{
card.style.border="none";
},2000);
}
});
},300);
}
else{
alert("Place not found");
}
}
// BACK BUTTON
function back(){
showSection("home");
}
// SEARCH ENTER BUTTON
document
.getElementById("searchInput")
.addEventListener("keypress",
function(event){
if(event.key==="Enter"){
searchPlace();
}
});
// START WEBSITE
renderCards();
