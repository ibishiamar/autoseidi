// script.js
AOS.init({ duration: 800, once: true });

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});

// Active link highlighting based on scroll
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-links a');

function highlightActiveLink() {
    const scrollPosition = window.scrollY + 100;
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
            const currentId = section.getAttribute('id');
            navItems.forEach(item => {
                item.classList.remove('active');
                if (item.getAttribute('href') === `#${currentId}`) {
                    item.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightActiveLink);
highlightActiveLink();

// Mobile menu toggle
const mobileBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');

if (mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('show');
    });
}

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// Të dhënat e veturave
const carsData = [
    {
        id: 1, brand: "Audi", model: "A3 2.0 TDI", year: 2010, km: 150000, price: 8500,
        fuel: "Diesel", transmission: "Manual", engine: "2.0 TDI",
        image: "assets/img/A3 2.0 TDI 2010/1.jpg",
        gallery: [
            "assets/img/A3 2.0 TDI 2010/1.jpg",
            "assets/img/A3 2.0 TDI 2010/2.jpg",
            "assets/img/A3 2.0 TDI 2010/3.jpg"
        ],
        description: "Audi A3 2.0 TDI në gjendje perfekte, e servisuar rregullisht."
    },
    {
        id: 2, brand: "Alfa Romeo", model: "Giulietta 1.4 TB", year: 2015, km: 85000, price: 12500,
        fuel: "Benzine", transmission: "Manual", engine: "1.4 TB",
        image: "assets/img/ALFA ROMEO GIULIETTA 1.4 TB/1.jpg",
        gallery: [
            "assets/img/ALFA ROMEO GIULIETTA 1.4 TB/1.jpg",
            "assets/img/ALFA ROMEO GIULIETTA 1.4 TB/2.jpg",
            "assets/img/ALFA ROMEO GIULIETTA 1.4 TB/3.jpg"
        ],
        description: "Alfa Romeo Giulietta, elegant dhe sportive."
    },
    {
        id: 3, brand: "Volkswagen", model: "Passat B6 DSG 2.0 TDI", year: 2015, km: 85000, price: 12500,
        fuel: "Diesel", transmission: "Automatic", engine: "2.0 TDI",
        image: "assets/img/ASSAT B6 DSG 2.0 TDI 8v nga Ch/1.jpg",
        gallery: [
            "assets/img/ASSAT B6 DSG 2.0 TDI 8v nga Ch/1.jpg",
            "assets/img/ASSAT B6 DSG 2.0 TDI 8v nga Ch/2.jpg",
            "assets/img/ASSAT B6 DSG 2.0 TDI 8v nga Ch/3.jpg",
            "assets/img/ASSAT B6 DSG 2.0 TDI 8v nga Ch/4.jpg"
        ],
        description: "Passat B6 DSG, komod dhe ekonomik."
    },
    {
        id: 4, brand: "Audi", model: "A3 1.9 TDI 77 KW", year: 2008, km: 150000, price: 7500,
        fuel: "Diesel", transmission: "Manual", engine: "1.9 TDI",
        image: "assets/img/AUDI A3 1.9 TDI 77 KW 2008/1.jpg",
        gallery: [
            "assets/img/AUDI A3 1.9 TDI 77 KW 2008/1.jpg",
            "assets/img/AUDI A3 1.9 TDI 77 KW 2008/2.jpg",
            "assets/img/AUDI A3 1.9 TDI 77 KW 2008/3.jpg"
        ],
        description: "Audi A3 1.9 TDI, ekonomike dhe e besueshme."
    },
    {
        id: 5, brand: "Audi", model: "A4 2.0 TDI 150 KW", year: 2015, km: 85000, price: 18500,
        fuel: "Diesel", transmission: "Automatic", engine: "2.0 TDI",
        image: "assets/img/AudiA4/1.jpg",
        gallery: [
            "assets/img/AudiA4/1.jpg",
            "assets/img/AudiA4/2.jpg",
            "assets/img/AudiA4/3.jpg"
        ],
        description: "Audi A4 luksoze, performancë e lartë."
    },
    {
        id: 6, brand: "Volkswagen", model: "Passat B7 1.6 TDI", year: 2011, km: 85000, price: 11500,
        fuel: "Diesel", transmission: "Automatic", engine: "1.6 TDI",
        image: "assets/img/B7 DSG F1 2011 NGA CH/1.jpg",
        gallery: [
            "assets/img/B7 DSG F1 2011 NGA CH/1.jpg",
            "assets/img/B7 DSG F1 2011 NGA CH/2.jpg",
            "assets/img/B7 DSG F1 2011 NGA CH/3.jpg"
        ],
        description: "Passat B7, komod dhe ekonomik në konsum."
    },
    {
        id: 7, brand: "BMW", model: "520D Limousine", year: 2011, km: 85000, price: 16500,
        fuel: "Diesel", transmission: "Automatic", engine: "2.0 D",
        image: "assets/img/BMW 520d Limousine Automatik 2011/1.jpg",
        gallery: [
            "assets/img/BMW 520d Limousine Automatik 2011/1.jpg",
            "assets/img/BMW 520d Limousine Automatik 2011/2.jpg",
            "assets/img/BMW 520d Limousine Automatik 2011/3.jpg",
            "assets/img/BMW 520d Limousine Automatik 2011/4.jpg",
            "assets/img/BMW 520d Limousine Automatik 2011/5.jpg"
        ],
        description: "BMW 520D Limousine, luks dhe performancë."
    },
    {
        id: 8, brand: "BMW", model: "E90 320D", year: 2006, km: 85000, price: 8500,
        fuel: "Diesel", transmission: "Manual", engine: "2.0 D",
        image: "assets/img/BMW E90 2006 MANUEL/1.jpg",
        gallery: [
            "assets/img/BMW E90 2006 MANUEL/1.jpg",
            "assets/img/BMW E90 2006 MANUEL/2.jpg",
            "assets/img/BMW E90 2006 MANUEL/3.jpg"
        ],
        description: "BMW E90, dinamik dhe sportiv."
    },
    {
        id: 9, brand: "BMW", model: "E90 320D Automatik", year: 2008, km: 85000, price: 9500,
        fuel: "Diesel", transmission: "Automatic", engine: "2.0 D",
        image: "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/1.jpg",
        gallery: [
            "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/1.jpg",
            "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/2.jpg",
            "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/3.jpg",
            "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/4.jpg",
            "assets/img/BMW E90 AUTOMATIK 2.0 DISEL 130 KW 177 PS VITI 2008/5.jpg"
        ],
        description: "BMW E90 Automatik, komod dhe i fuqishëm."
    },
    {
        id: 10, brand: "Mercedes", model: "C180 Kompressor", year: 2004, km: 85000, price: 7500,
        fuel: "Benzine", transmission: "Automatic", engine: "1.8 Kompressor",
        image: "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/5.jpg",
        gallery: [
            "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/1.jpg",
            "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/2.jpg",
            "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/3.jpg",
            "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/4.jpg",
            "assets/img/MERCEDES C CLASS 180 BENZIN 2004 AUTOMATIK/5.jpg"
        ],
        description: "Mercedes C180, komod dhe elegant."
    },
    {
        id: 11, brand: "Skoda", model: "Octavia 1.4 TSI", year: 2015, km: 85000, price: 12500,
        fuel: "Benzine", transmission: "Manual", engine: "1.4 TSI",
        image: "assets/img/shkoda1/1.jpg",
        gallery: [
            "assets/img/shkoda1/1.jpg",
            "assets/img/shkoda1/2.jpg",
            "assets/img/shkoda1/3.jpg",
            "assets/img/shkoda1/4.jpg",
            "assets/img/shkoda1/5.jpg"
        ],
        description: "Skoda Octavia, praktike dhe e gjerë."
    },
    {
        id: 12, brand: "Seat", model: "Ibiza FR 2.0 TDI", year: 2015, km: 85000, price: 10500,
        fuel: "Diesel", transmission: "Manual", engine: "2.0 TDI",
        image: "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/1.jpg",
        gallery: [
            "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/1.jpg",
            "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/2.jpg",
            "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/3.jpg",
            "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/4.jpg",
            "assets/img/SEAT IBIZA FR 2.0 TDI 143PS/5.jpg"
        ],
        description: "Seat Ibiza FR, sportive dhe ekonomike."
    },
    {
        id: 13, brand: "Volkswagen", model: "Tiguan 2.0 TDI 4x4", year: 2009, km: 85000, price: 12500,
        fuel: "Diesel", transmission: "Manual", engine: "2.0 TDI",
        image: "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/1.jpg",
        gallery: [
            "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/1.jpg",
            "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/2.jpg",
            "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/3.jpg",
            "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/4.jpg",
            "assets/img/TIGUAN 2.0 TDI 4x4 viti 2009 nga CH/5.jpg"
        ],
        description: "Tiguan 4x4, SUV i fuqishëm dhe praktik."
    },
    {
        id: 14, brand: "Fiat", model: "Bravo 1.9", year: 2015, km: 85000, price: 8500,
        fuel: "Diesel", transmission: "Manual", engine: "1.9 Multijet",
        image: "assets/img/FIAT BRAVO 1.9/1.jpg",
        gallery: [
            "assets/img/FIAT BRAVO 1.9/1.jpg",
            "assets/img/FIAT BRAVO 1.9/2.jpg",
            "assets/img/FIAT BRAVO 1.9/3.jpg",
            "assets/img/FIAT BRAVO 1.9/4.jpg",
            "assets/img/FIAT BRAVO 1.9/5.jpg",
            "assets/img/FIAT BRAVO 1.9/6.jpg"
        ],
        description: "Fiat Bravo, dizajn italian dhe ekonomi."
    },
    {
        id: 15, brand: "BMW", model: "X3 M Package", year: 2008, km: 85000, price: 14500,
        fuel: "Diesel", transmission: "Manual", engine: "2.0 D",
        image: "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/1.jpg",
        gallery: [
            "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/1.jpg",
            "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/2.jpg",
            "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/3.jpg",
            "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/4.jpg",
            "assets/img/BMW X3 MPaket 2.0 2008 nga ch 🇨🇭🇨🇭/5.jpg"
        ],
        description: "BMW X3 M Package, SUV sportiv."
    },
    {
        id: 16, brand: "BMW", model: "X3", year: 2015, km: 85000, price: 19500,
        fuel: "Diesel", transmission: "Automatic", engine: "2.0 D",
        image: "assets/img/Bmw X3/1.jpg",
        gallery: [
            "assets/img/Bmw X3/1.jpg",
            "assets/img/Bmw X3/2.jpg",
            "assets/img/Bmw X3/3.jpg",
            "assets/img/Bmw X3/4.jpg",
            "assets/img/Bmw X3/5.jpg"
        ],
        description: "BMW X3, rehati dhe performancë."
    },
    {
        id: 17, brand: "Opel", model: "Corsa D 1.4", year: 2008, km: 85000, price: 5500,
        fuel: "Benzine", transmission: "Manual", engine: "1.4",
        image: "assets/img/CORSA D 1.4 BENZIN 2008 NGA CH/1.jpg",
        gallery: [
            "assets/img/CORSA D 1.4 BENZIN 2008 NGA CH/1.jpg",
            "assets/img/CORSA D 1.4 BENZIN 2008 NGA CH/2.jpg",
            "assets/img/CORSA D 1.4 BENZIN 2008 NGA CH/3.jpg",
            "assets/img/CORSA D 1.4 BENZIN 2008 NGA CH/4.jpg"
        ],
        description: "Opel Corsa D, ideale për qytet."
    },
    {
        id: 18, brand: "Volkswagen", model: "Polo 1.0", year: 2014, km: 85000, price: 8500,
        fuel: "Benzine", transmission: "Manual", engine: "1.0",
        image: "assets/img/POLO 1.0 BENZIN 2014 NGA CH/1.jpg",
        gallery: [
            "assets/img/POLO 1.0 BENZIN 2014 NGA CH/1.jpg",
            "assets/img/POLO 1.0 BENZIN 2014 NGA CH/2.jpg",
            "assets/img/POLO 1.0 BENZIN 2014 NGA CH/3.jpg",
            "assets/img/POLO 1.0 BENZIN 2014 NGA CH/4.jpg"
        ],
        description: "VW Polo, ekonomike dhe e besueshme."
    }
];

let currentCars = [...carsData];

function renderCars() {
    const container = document.getElementById('carsContainer');
    if (!container) return;

    const brandFilter = document.getElementById('filterBrand')?.value || 'all';
    const priceLimit = parseInt(document.getElementById('filterPrice')?.value) || 1000000;
    const yearFrom = parseInt(document.getElementById('filterYear')?.value) || 0;

    let filtered = currentCars.filter(car => {
        if (brandFilter !== 'all' && car.brand.toLowerCase() !== brandFilter.toLowerCase()) return false;
        if (car.price > priceLimit) return false;
        if (car.year < yearFrom) return false;
        return true;
    });

    if (filtered.length === 0) {
        container.innerHTML = `<div class="no-cars">Nuk u gjet asnjë veturë me këto kritere.</div>`;
        return;
    }

    container.innerHTML = filtered.map(car => `
        <div class="car-card">
            <img class="car-img" src="${car.image}" alt="${car.brand} ${car.model}" onerror="this.src='https://placehold.co/600x400/1a1a1a/E31B23?text=${car.brand}+${car.model}'">
            <div class="car-info">
                <h3 class="car-title">${car.brand} ${car.model}</h3>
                <div class="car-details">
                    <span><i class="fas fa-calendar"></i> ${car.year}</span>
                    <span><i class="fas fa-tachometer-alt"></i> ${car.km.toLocaleString()} km</span>
                </div>
                <div class="price">€${car.price.toLocaleString()}</div>
                <button class="btn-outline detail-btn" data-id="${car.id}"><i class="fas fa-info-circle"></i> Detaje</button>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.detail-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = parseInt(btn.getAttribute('data-id'));
            const car = filtered.find(c => c.id === id);
            if (car) openModal(car);
        });
    });
}

function openModal(car) {
    const modal = document.getElementById('carModal');
    if (!modal) return;

    document.getElementById('modalTitle').innerHTML = `${car.brand} ${car.model} (${car.year})`;
    
    const galleryDiv = document.getElementById('modalGallery');
    galleryDiv.innerHTML = car.gallery.map(img => `<img src="${img}" alt="${car.brand} ${car.model}">`).join('');
    
    document.getElementById('modalDescription').innerHTML = `<strong>Përshkrimi:</strong> ${car.description}`;
    
    document.getElementById('modalSpecs').innerHTML = `
        <div class="specs">
            <p><i class="fas fa-tachometer-alt"></i> Motori: ${car.engine}</p>
            <p><i class="fas fa-gas-pump"></i> Karburanti: ${car.fuel}</p>
            <p><i class="fas fa-cogs"></i> Transmisioni: ${car.transmission}</p>
            <p><i class="fas fa-road"></i> KM: ${car.km.toLocaleString()} km</p>
            <p><i class="fas fa-euro-sign"></i> Çmimi: €${car.price.toLocaleString()}</p>
        </div>
    `;
    
    modal.style.display = 'flex';
    
    const closeBtn = document.querySelector('.close-modal');
    closeBtn.onclick = () => modal.style.display = 'none';
    
    const modalContactBtn = document.getElementById('modalContactBtn');
    if (modalContactBtn) {
        modalContactBtn.onclick = () => {
            modal.style.display = 'none';
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        };
    }
    
    window.onclick = (e) => { if (e.target === modal) modal.style.display = 'none'; };
}

// Filter functions
function filterCars() {
    renderCars();
}

function resetFilters() {
    const brandSelect = document.getElementById('filterBrand');
    const priceInput = document.getElementById('filterPrice');
    const yearInput = document.getElementById('filterYear');
    
    if (brandSelect) brandSelect.value = 'all';
    if (priceInput) priceInput.value = '';
    if (yearInput) yearInput.value = '';
    
    renderCars();
}

// Event listeners për filtra
const brandSelect = document.getElementById('filterBrand');
const priceInput = document.getElementById('filterPrice');
const yearInput = document.getElementById('filterYear');
const resetBtn = document.getElementById('resetFilters');

if (brandSelect) brandSelect.addEventListener('change', filterCars);
if (priceInput) priceInput.addEventListener('input', filterCars);
if (yearInput) yearInput.addEventListener('input', filterCars);
if (resetBtn) resetBtn.addEventListener('click', resetFilters);

// Initial render
renderCars();