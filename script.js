// imgs
const products = [
  {
    title: "Classic Black Tee",
    price: "$29.00",
    sideImg: "/assets/black-shrit-side.png",
    frontImg: "/assets/black-shrit-front.png",
    hookOffset: 8,
    url: "#product-1"
  },
  {
    title: "Essential Oversized Tee",
    price: "$32.00",
    sideImg: "/assets/vintage-green-side.png",
    frontImg: "/assets/vintage-green-front.png",
    hookOffset: 6,
    url: "#product-2"
  },
  {
    title: "Heavyweight Crewneck",
    price: "$35.00",
    sideImg: "/assets/black-hoodie-side.png",
    frontImg: "/assets/black-hoodie-front.png",
    hookOffset: 6,
    url: "#product-3"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/zipper-hoodie-side.png",
    frontImg: "/assets/zipper-hoodie-front.png",
    hookOffset: 11,
    url: "#product-4"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/marron-tshirt-side.png",
    frontImg: "/assets/maroon-tshirt-front.png",
    hookOffset: 9,
    url: "#product-5"
  },
  {
    title: "Minimalist Boxy Tee",
    price: "$28.00",
    sideImg: "/assets/Grey_cotton_hoodie_side.png",
    frontImg: "/assets/Grey_hoodie_front.png",
    hookOffset: 8,
    url: "#product-6"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/pocket-side.png",
    frontImg: "/assets/pocket-front.png",
    hookOffset: 8,
    url: "#product-7"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/blue-shrit-side.png",
    frontImg: "/assets/blue-shrit-front.png",
    url: "#product-8"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/blue-tshirt-side.png",
    frontImg: "/assets/blue-tshrit-front.png",
    hookOffset: -2,
    url: "#product-9"
  },
  {
    title: "Streetwear Drop Tee",
    price: "$30.00",
    sideImg: "/assets/Denim-side.png",
    frontImg: "/assets/denim-front.png",
    hookOffset: 8,
    url: "#product-10"
  }
];

const track = document.getElementById("clothesTrack");

// Render all clothes onto the rod
products.forEach((item) => {
  const link = document.createElement("a");
  link.href = item.url;
  link.className = "cloth-item";

  link.style.setProperty(
    "--hook-offset",
    `${item.hookOffset || 0}px`
  );

  link.innerHTML = `
  <div class="cloth-visual">
    <img src="${item.sideImg}"
         alt="${item.title} Side View"
         class="cloth-img side-view" />

    <img src="${item.frontImg}"
         alt="${item.title} Front View"
         class="cloth-img front-view" />
  </div>
`;


  // Natural cloth movement on hover
  const frontView = link.querySelector(".front-view");

  // Hover start
  link.addEventListener("pointerenter", () => {

    // Clear previous animations from all clothes
    track.querySelectorAll(".cloth-item").forEach((item) => {
      item.classList.remove(
        "cloth-center-moving",
        "cloth-center-settling",
        "cloth-left-moving",
        "cloth-right-moving"
      );
    });

    // Start current cloth animation
    link.classList.add("cloth-center-moving");

    link.previousElementSibling?.classList.add("cloth-left-moving");
    link.nextElementSibling?.classList.add("cloth-right-moving");

  });

  // Hover end
  link.addEventListener("pointerleave", () => {

    link.classList.remove("cloth-center-moving");

    void link.offsetWidth;

    link.classList.add("cloth-center-settling");

  });

  // Center image animation complete
  frontView.addEventListener("animationend", (e) => {
    if (e.animationName === "clothSwing") {
      link.classList.remove("cloth-center-moving");
    }
  });

  // Individual animations complete
  link.addEventListener("animationend", (e) => {

    if (e.target !== link) return;

    if (e.animationName === "centerClothSettle") {
      link.classList.remove("cloth-center-settling");
    }

    if (e.animationName === "leftClothSwing") {
      link.classList.remove("cloth-left-moving");
    }

    if (e.animationName === "rightClothSwing") {
      link.classList.remove("cloth-right-moving");
    }

  });


  // Mobile touch support: 1st tap opens front view, 2nd tap opens product link
  link.addEventListener("click", (e) => {
    if (window.innerWidth <= 900 && !link.classList.contains("active")) {
      e.preventDefault();
      document.querySelectorAll(".cloth-item").forEach((el) => el.classList.remove("active"));
      link.classList.add("active");
    }
  });

  track.appendChild(link);
});



