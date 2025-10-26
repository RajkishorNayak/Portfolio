// Typing animation for hero section
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = "";
  element.style.opacity = "1";

  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    } else {
      // Add cursor blink effect after typing
      element.innerHTML += '<span class="cursor">|</span>';
      setTimeout(() => {
        document.querySelector(".cursor").remove();
        // Show subtitle after main title is done
        setTimeout(() => {
          const subtitle = document.querySelector(".hero-content p");
          subtitle.style.opacity = "1";
          subtitle.style.animation = "slideIn 1s ease-out forwards";
        }, 500);
      }, 1000);
    }
  }

  type();
}

// Initialize typing animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  const mainTitle = document.querySelector(".hero-content h1");
  const text = "Hi, I'm Raj";

  // Start typing animation
  setTimeout(() => {
    typeWriter(mainTitle, text, 150);
  }, 500);
});

// Smooth scrolling for navigation links
document.querySelectorAll("nav a").forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    target.scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe project cards with water drop animation
document.querySelectorAll(".project-card").forEach((card, index) => {
  observer.observe(card);

  // Add water drop animation on scroll
  const dropObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Trigger water drops with staggered timing
          setTimeout(() => {
            createWaterDrops(entry.target);
          }, index * 300); // Stagger by 300ms per card
        }
      });
    },
    { threshold: 0.3 }
  );

  dropObserver.observe(card);
});

// Observe skill items
document.querySelectorAll(".skill-item").forEach((item) => {
  observer.observe(item);
});

// Observe experience items
document.querySelectorAll(".experience-item").forEach((item) => {
  observer.observe(item);
});

// Observe education items
document.querySelectorAll(".education-item").forEach((item) => {
  observer.observe(item);
});

// Add glow effect to profile image on hover
document.querySelector(".profile-image").addEventListener("mouseenter", () => {
  document.querySelector(".profile-image").style.filter =
    "drop-shadow(0 0 20px #00ff00) brightness(1.1)";
});

document.querySelector(".profile-image").addEventListener("mouseleave", () => {
  document.querySelector(".profile-image").style.filter = "none";
});

// Add glow effect to skill icons on hover
document.querySelectorAll(".skill-icon").forEach((icon) => {
  icon.addEventListener("mouseenter", () => {
    icon.style.filter = "drop-shadow(0 0 10px #00ff00)";
  });
  icon.addEventListener("mouseleave", () => {
    icon.style.filter = "none";
  });
});

// Form submission (placeholder)
document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thank you for your message! (This is a demo)");
});

// Add some dynamic background particles
function createParticle() {
  const particle = document.createElement("div");
  particle.className = "particle";
  particle.style.left = Math.random() * 100 + "vw";
  particle.style.animationDuration = Math.random() * 3 + 2 + "s";
  particle.style.animationDelay = Math.random() * 2 + "s";
  document.body.appendChild(particle);

  setTimeout(() => {
    particle.remove();
  }, 5000);
}

setInterval(createParticle, 200);

// Function to create water drops for project cards
function createWaterDrops(cardElement) {
  const cardRect = cardElement.getBoundingClientRect();
  const cardCenterX = cardRect.left + cardRect.width / 2;
  const cardTop = cardRect.top;

  // Create multiple water drops
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const drop = document.createElement("div");
      drop.className = "water-drop";

      // Random horizontal position around the card
      const randomX = (Math.random() - 0.5) * cardRect.width * 0.8;
      drop.style.left = cardCenterX + randomX + "px";
      drop.style.top = cardTop - 20 + "px";

      // Random size and animation delay
      const size = Math.random() * 8 + 4;
      drop.style.width = size + "px";
      drop.style.height = size + "px";
      drop.style.animationDelay = Math.random() * 0.5 + "s";

      document.body.appendChild(drop);

      // Remove drop after animation
      setTimeout(() => {
        if (drop.parentNode) {
          drop.parentNode.removeChild(drop);
        }
      }, 2000);
    }, i * 100); // Stagger drop creation
  }
}

// Add CSS for particles and water drops
const style = document.createElement("style");
style.textContent = `
    .particle {
        position: absolute;
        top: -10px;
        width: 2px;
        height: 2px;
        background: #00ffff;
        border-radius: 50%;
        animation: fall linear infinite;
        pointer-events: none;
    }

    @keyframes fall {
        to {
            transform: translateY(100vh);
            opacity: 0;
        }
    }

    .water-drop {
        position: fixed;
        background: linear-gradient(135deg, rgba(0, 255, 255, 0.8), rgba(255, 0, 255, 0.6));
        border-radius: 50%;
        pointer-events: none;
        z-index: 1000;
        animation: waterDrop 2s ease-out forwards;
        box-shadow: 0 0 10px rgba(0, 255, 255, 0.5);
    }

    @keyframes waterDrop {
        0% {
            transform: translateY(-20px) scale(0);
            opacity: 1;
        }
        20% {
            transform: translateY(0) scale(1.2);
            opacity: 0.9;
        }
        100% {
            transform: translateY(100px) scale(0.8);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);
