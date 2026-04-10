// ============================================================
//   VELOCE — LUXURY CAR WEBSITE SCRIPT
// ============================================================

const CARS = [
  {
    id:1, name:"Lamborghini Urus", make:"Lamborghini", type:"Luxury SUV",
    year:2023, price:18500000, km:"8,200", fuel:"Petrol",
    color:"Nero Noctis Black", transmission:"Automatic", condition:"New",
    img:"https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=700&q=85",
    desc:"The world's first Super Sport Utility Vehicle. 641 horsepower, 0-100 in 3.6 seconds, with the practicality of an SUV and the soul of a Lamborghini. This example is finished in the stunning Nero Noctis with a full Senso interior package."
  },
  {
    id:2, name:"Ferrari Roma", make:"Ferrari", type:"Supercar",
    year:2022, price:14200000, km:"6,500", fuel:"Petrol",
    color:"Rosso Portofino", transmission:"Automatic", condition:"Used",
    img:"https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=700&q=85",
    desc:"The Ferrari Roma embodies La Dolce Vita — the sweet life. Its 620 horsepower V8 delivers breathtaking performance wrapped in the most beautiful bodywork Ferrari has produced in decades. Single owner, full Ferrari service history."
  },
  {
    id:3, name:"Porsche 911 Turbo S", make:"Porsche", type:"Sports",
    year:2023, price:9800000, km:"4,100", fuel:"Petrol",
    color:"GT Silver Metallic", transmission:"PDK", condition:"Used",
    img:"https://images.unsplash.com/photo-1555215695-3004980ad54e?w=700&q=85",
    desc:"650 horsepower. 2.7 seconds to 100 km/h. The 911 Turbo S is the benchmark by which all sports cars are measured. This example is in exceptional condition with the Sports Chrono package and ceramic brakes."
  },
  {
    id:4, name:"Rolls-Royce Ghost", make:"Rolls-Royce", type:"Luxury Sedan",
    year:2022, price:22000000, km:"15,000", fuel:"Petrol",
    color:"Andalusian White", transmission:"Automatic", condition:"Used",
    img:"https://images.unsplash.com/photo-1563720223185-11003d516935?w=700&q=85",
    desc:"The Ghost is Rolls-Royce's most technologically advanced car. It features the legendary Spirit of Ecstasy, a Starlight Headliner with 1,340 hand-placed fiber optics, and an interior finished to the most exacting standards imaginable."
  },
  {
    id:5, name:"Bentley Continental GT", make:"Bentley", type:"Supercar",
    year:2021, price:12500000, km:"28,000", fuel:"Petrol",
    color:"Viridian", transmission:"DCT", condition:"Used",
    img:"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=700&q=85",
    desc:"A 626 horsepower grand tourer that crosses continents in absolute luxury. The Continental GT represents the pinnacle of the coachbuilding tradition — entirely handcrafted in Crewe, England. Impeccable service history."
  },
  {
    id:6, name:"Mercedes-AMG GT 63 S", make:"Mercedes-AMG", type:"Sports",
    year:2023, price:7600000, km:"11,200", fuel:"Petrol",
    color:"Obsidian Black", transmission:"AMG SPEEDSHIFT", condition:"Used",
    img:"https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=700&q=85",
    desc:"The AMG GT 63 S 4-Door Coupé is a 630-horsepower daily supercar. It delivers the performance of a thoroughbred sports car with the practicality of a four-door. AMG Performance Package included."
  },
  {
    id:7, name:"BMW M8 Competition", make:"BMW", type:"Sports",
    year:2022, price:6200000, km:"19,500", fuel:"Petrol",
    color:"Frozen Arctic Grey", transmission:"M STEPTRONIC", condition:"Used",
    img:"https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=700&q=85",
    desc:"617 horsepower, a 4.4-litre twin-turbo V8, and the kind of focused driver experience that BMW M is famous for. This M8 Competition features the exclusive Frozen Arctic Grey exterior — a colour BMW charges significantly extra for."
  },
  {
    id:8, name:"Aston Martin DBX 707", make:"Aston Martin", type:"Luxury SUV",
    year:2023, price:11800000, km:"5,800", fuel:"Petrol",
    color:"Stirling Green", transmission:"Automatic", condition:"New",
    img:"https://images.unsplash.com/photo-1616788494707-ec28f08d05a1?w=700&q=85",
    desc:"The DBX 707 is the world's most powerful luxury SUV. 707 horsepower, a 9-speed wet-clutch gearbox, and an interior wrapped in the finest Bridge of Weir leather. Delivered with the full Aston Martin touring specification."
  },
  {
    id:9, name:"McLaren 720S", make:"McLaren", type:"Supercar",
    year:2021, price:10900000, km:"14,000", fuel:"Petrol",
    color:"Papaya Spark", transmission:"SSG", condition:"Used",
    img:"https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=700&q=85",
    desc:"710 horsepower. A carbon fibre monocage. Dihedral doors that open to the sky. The McLaren 720S is a technological masterpiece dressed in art. In iconic Papaya Spark with the Carbon Pack, this is a collectors piece."
  }
];

let visible   = 6;
let activeFilter = "all";
let favs      = [];

try { favs = JSON.parse(localStorage.getItem("veloce_favs") || "[]"); } catch(e) {}

// ============================================================
//   INIT
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initCursor();
  initNav();
  initFilters();
  renderCars();
  initLoadMore();
  initModal();
  initForm();
  initScrollAnimations();
  initBTT();
  initHeroParallax();
});

// ============================================================
//   LOADER
// ============================================================
function initLoader() {
  const fill    = document.getElementById("loader-fill");
  const pct     = document.getElementById("loader-pct");
  const loader  = document.getElementById("loader");
  let progress  = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => loader.classList.add("gone"), 400);
    }
    fill.style.width   = progress + "%";
    pct.textContent    = Math.floor(progress) + "%";
  }, 100);
}

// ============================================================
//   CUSTOM CURSOR
// ============================================================
function initCursor() {
  const cur   = document.getElementById("cursor");
  const trail = document.getElementById("cursor-trail");
  if (!cur || window.matchMedia("(hover:none)").matches) return;

  let tx = 0, ty = 0;
  let cx = 0, cy = 0;

  document.addEventListener("mousemove", e => {
    tx = e.clientX;
    ty = e.clientY;
    cur.style.left = tx + "px";
    cur.style.top  = ty + "px";
  });

  (function animTrail() {
    cx += (tx - cx) * 0.15;
    cy += (ty - cy) * 0.15;
    trail.style.left = cx + "px";
    trail.style.top  = cy + "px";
    requestAnimationFrame(animTrail);
  })();
}

// ============================================================
//   NAVBAR
// ============================================================
function initNav() {
  const nav    = document.getElementById("nav");
  const burger = document.getElementById("nav-burger");
  const menu   = document.getElementById("nav-menu");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("solid", window.scrollY > 60);
  }, { passive:true });

  burger.addEventListener("click", () => menu.classList.toggle("open"));
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => menu.classList.remove("open")));
}

// ============================================================
//   FILTERS
// ============================================================
function initFilters() {
  document.querySelectorAll(".cf").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cf").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeFilter = btn.dataset.f;
      visible = 6;
      renderCars();
    });
  });
}

// ============================================================
//   RENDER CARS
// ============================================================
function getFiltered() {
  return activeFilter === "all"
    ? CARS
    : CARS.filter(c => c.type === activeFilter);
}

function formatPrice(n) {
  if (n >= 1000000) return (n / 1000000).toFixed(1) + "M";
  if (n >= 1000)    return Math.round(n/1000) + "K";
  return n;
}

function renderCars() {
  const grid      = document.getElementById("cars-grid");
  const filtered  = getFiltered();
  const toShow    = filtered.slice(0, visible);
  const loadBtn   = document.getElementById("load-more");

  grid.innerHTML = "";

  if (!toShow.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;padding:5rem;text-align:center;color:#6B6B6B;">
      <i class="fa-solid fa-car" style="font-size:3rem;color:#2A2A2A;margin-bottom:1rem;display:block;"></i>
      <p style="font-family:'Barlow Condensed',sans-serif;letter-spacing:3px;font-size:0.8rem;text-transform:uppercase;">No vehicles in this category</p>
    </div>`;
    loadBtn.style.display = "none";
    return;
  }

  toShow.forEach((car, i) => {
    const isFav = favs.includes(car.id);
    const el    = document.createElement("div");
    el.className = "car-card";
    el.style.animationDelay = `${i * 0.07}s`;
    el.dataset.id = car.id;
    el.innerHTML = `
      <img class="cc-img" src="${car.img}" alt="${car.name}" loading="lazy"/>
      <div class="cc-overlay"></div>
      <div class="cc-top">
        <span class="cc-badge ${car.condition === 'New' ? 'new-badge' : 'used-badge'}">${car.condition}</span>
      </div>
      <button class="cc-fav ${isFav ? "active" : ""}" data-id="${car.id}" title="Save">
        <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
      </button>
      <div class="cc-info">
        <div class="cc-type">${car.type}</div>
        <div class="cc-name">${car.name}</div>
        <div class="cc-meta">
          <span><i class="fa-solid fa-road"></i>${car.km} km</span>
          <span><i class="fa-solid fa-gas-pump"></i>${car.fuel}</span>
          <span><i class="fa-solid fa-gears"></i>${car.transmission}</span>
          <span><i class="fa-solid fa-calendar"></i>${car.year}</span>
        </div>
        <div class="cc-footer">
          <div class="cc-price">
            ${formatPrice(car.price)}
            <small>EGP</small>
          </div>
          <button class="cc-cta view-btn" data-id="${car.id}">
            Details <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>`;
    grid.appendChild(el);
  });

  loadBtn.style.display = filtered.length > visible ? "inline-flex" : "none";

  grid.querySelectorAll(".cc-fav").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      toggleFav(parseInt(btn.dataset.id));
    });
  });
  grid.querySelectorAll(".view-btn").forEach(btn => {
    btn.addEventListener("click", e => {
      e.stopPropagation();
      openModal(parseInt(btn.dataset.id));
    });
  });
  grid.querySelectorAll(".car-card").forEach(card => {
    card.addEventListener("click", () => openModal(parseInt(card.dataset.id)));
  });
}

// ============================================================
//   FAVOURITES
// ============================================================
function toggleFav(id) {
  const idx = favs.indexOf(id);
  idx > -1 ? favs.splice(idx, 1) : favs.push(id);
  try { localStorage.setItem("veloce_favs", JSON.stringify(favs)); } catch(e) {}
  renderCars();
}

// ============================================================
//   LOAD MORE
// ============================================================
function initLoadMore() {
  document.getElementById("load-more").addEventListener("click", () => {
    visible += 3;
    renderCars();
  });
}

// ============================================================
//   MODAL
// ============================================================
function initModal() {
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", e => {
    if (e.target === document.getElementById("modal-overlay")) closeModal();
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
}

function openModal(id) {
  const car   = CARS.find(c => c.id === id);
  if (!car) return;
  const isFav = favs.includes(car.id);

  document.getElementById("modal-content").innerHTML = `
    <img class="modal-img" src="${car.img}" alt="${car.name}"/>
    <div class="modal-body-inner">
      <p class="modal-make"><i class="fa-solid fa-industry"></i> ${car.make} · ${car.type} · ${car.year}</p>
      <h2 class="modal-car-name">${car.name}</h2>
      <div class="modal-specs">
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-road"></i></div>
          <span class="ms-val">${car.km}</span>
          <span class="ms-key">Kilometres</span>
        </div>
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-gas-pump"></i></div>
          <span class="ms-val">${car.fuel}</span>
          <span class="ms-key">Fuel Type</span>
        </div>
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-gears"></i></div>
          <span class="ms-val">${car.transmission}</span>
          <span class="ms-key">Gearbox</span>
        </div>
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-palette"></i></div>
          <span class="ms-val" style="font-size:0.85rem;">${car.color}</span>
          <span class="ms-key">Colour</span>
        </div>
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-calendar"></i></div>
          <span class="ms-val">${car.year}</span>
          <span class="ms-key">Year</span>
        </div>
        <div class="ms">
          <div class="ms-icon"><i class="fa-solid fa-shield-halved"></i></div>
          <span class="ms-val" style="color:#C9A84C;font-size:0.85rem;">Verified</span>
          <span class="ms-key">Inspected</span>
        </div>
      </div>
      <p class="modal-desc">${car.desc}</p>
      <div class="modal-footer-row">
        <div>
          <div class="modal-price-num">${formatPrice(car.price)}<span style="font-family:'Barlow',sans-serif;font-size:0.9rem;font-weight:300;color:#6B6B6B;"> EGP</span></div>
          <div class="modal-price-label">Private financing available on request</div>
        </div>
        <div class="modal-actions">
          <button onclick="toggleFav(${car.id}); updateModalFav(${car.id})" style="width:44px;height:44px;background:rgba(255,255,255,0.04);border:1px solid rgba(201,168,76,0.2);display:flex;align-items:center;justify-content:center;cursor:pointer;color:${isFav ? '#EF4444' : '#6B6B6B'};font-size:1rem;transition:all 0.3s;" id="modal-fav-btn">
            <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
          </button>
          <a href="#contact" class="cta-gold" onclick="closeModal();" style="padding:13px 26px;font-size:0.68rem;">
            <span>Enquire Now</span>
            <i class="fa-solid fa-arrow-right"></i>
          </a>
        </div>
      </div>
    </div>`;

  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function updateModalFav(id) {
  const isFav = favs.includes(id);
  const btn   = document.getElementById("modal-fav-btn");
  if (btn) {
    btn.style.color = isFav ? "#EF4444" : "#6B6B6B";
    btn.innerHTML   = `<i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>`;
  }
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

// ============================================================
//   CONTACT FORM
// ============================================================
function initForm() {
  document.getElementById("contact-form").addEventListener("submit", e => {
    e.preventDefault();
    const btn = e.target.querySelector(".ef-submit");
    btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> <span>Sending...</span>';
    btn.disabled  = true;
    setTimeout(() => {
      btn.innerHTML = '<span>Send Enquiry</span><i class="fa-solid fa-arrow-right"></i>';
      btn.disabled  = false;
      const ok = document.getElementById("ef-success");
      ok.style.display = "flex";
      e.target.reset();
      setTimeout(() => ok.style.display = "none", 6000);
    }, 1800);
  });
}

// ============================================================
//   SCROLL ANIMATIONS
// ============================================================
function initScrollAnimations() {
  // Timeline items
  const tlItems = document.querySelectorAll(".tl-item");
  const estats  = document.querySelectorAll(".estat");

  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("visible"), i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  [...tlItems, ...estats].forEach(el => observer.observe(el));

  // Generic fade-up
  const fadeEls = document.querySelectorAll(".sr-card, .tq, .sri");
  const fadeObs = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.transitionDelay = `${i * 0.05}s`;
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        fadeObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  fadeEls.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(22px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    fadeObs.observe(el);
  });
}

// ============================================================
//   BACK TO TOP
// ============================================================
function initBTT() {
  const btn = document.getElementById("btt");
  window.addEventListener("scroll", () => {
    btn.classList.toggle("show", window.scrollY > 500);
  }, { passive:true });
  btn.addEventListener("click", () => window.scrollTo({ top:0, behavior:"smooth" }));
}

// ============================================================
//   HERO PARALLAX
// ============================================================
function initHeroParallax() {
  const img = document.getElementById("hero-bg-img");
  if (!img) return;
  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    img.style.transform = `scale(1) translateY(${y * 0.25}px)`;
  }, { passive:true });
}
