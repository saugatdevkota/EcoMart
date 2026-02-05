// Simple hero image auto change
  const heroImages = [
    "Assets/images/landing page/home1.jpg",
    "Assets/images/landing page/home2.png",
    "Assets/images/landing page/home3.png"
  ];


let currentIndex = 0;

function changeHeroImage() {
  const hero = document.getElementById("heroImage");
  currentIndex = (currentIndex + 1) % heroImages.length;
  hero.src = heroImages[currentIndex];
}

// Change image every 4 seconds
setInterval(changeHeroImage, 4000);
