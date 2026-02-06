// Global scripts (extracted from original one-file HTML).
// Kept as a classic script (not a module) so inline onclick handlers work.

// Mobile Menu Toggle
function toggleMobileMenu() {
  var mobileMenu = document.getElementById("mobileMenu");
  var menuBtn = document.querySelector(".mobile-menu-btn");

  if (!mobileMenu || !menuBtn) return;

  if (mobileMenu.classList.contains("active")) {
    mobileMenu.classList.remove("active");
    menuBtn.classList.remove("active");
    document.body.style.overflow = "";
  } else {
    mobileMenu.classList.add("active");
    menuBtn.classList.add("active");
    document.body.style.overflow = "hidden";
  }
}

function copyEmail() {
  var email = "info@adkey.ma";
  var btn = document.getElementById("copyBtn");
  if (!btn) return;

  var tooltip = btn.querySelector(".copy-tooltip");

  // Prefer modern clipboard API when available.
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    navigator.clipboard
      .writeText(email)
      .then(function () {
        btn.classList.add("copied");
        if (tooltip) {
          tooltip.style.opacity = "1";
          tooltip.style.visibility = "visible";
        }
        setTimeout(function () {
          btn.classList.remove("copied");
          if (tooltip) {
            tooltip.style.opacity = "0";
            tooltip.style.visibility = "hidden";
          }
        }, 2000);
      })
      .catch(function () {
        // Fallback to legacy approach below.
      });
    return;
  }

  // Legacy fallback
  var textArea = document.createElement("textarea");
  textArea.value = email;
  textArea.style.position = "fixed";
  textArea.style.left = "-9999px";
  document.body.appendChild(textArea);
  textArea.focus();
  textArea.select();

  try {
    var successful = document.execCommand("copy");
    if (successful) {
      btn.classList.add("copied");
      if (tooltip) {
        tooltip.style.opacity = "1";
        tooltip.style.visibility = "visible";
      }
      setTimeout(function () {
        btn.classList.remove("copied");
        if (tooltip) {
          tooltip.style.opacity = "0";
          tooltip.style.visibility = "hidden";
        }
      }, 2000);
    }
  } catch (err) {
    console.log("Copy error:", err);
  }

  document.body.removeChild(textArea);
}

function playVideo() {
  const videoItem = document.getElementById("videoItem");
  if (!videoItem) return;

  const iframe = document.createElement("iframe");
  iframe.src = "https://www.youtube.com/embed/5gHxUvbDiNY?autoplay=1&rel=0";
  iframe.title = "Showreel 2024";
  iframe.setAttribute("frameborder", "0");
  iframe.setAttribute(
    "allow",
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
  );
  iframe.setAttribute("allowfullscreen", "true");
  iframe.style.position = "absolute";
  iframe.style.top = "0";
  iframe.style.left = "0";
  iframe.style.width = "100%";
  iframe.style.height = "100%";
  iframe.style.borderRadius = "16px";

  const thumbnail = videoItem.querySelector(".video-thumbnail");
  const playBtn = videoItem.querySelector(".play-button");
  if (thumbnail) thumbnail.style.display = "none";
  if (playBtn) playBtn.style.display = "none";

  videoItem.appendChild(iframe);
}

// Process Steps
var currentProcess = 1;

function goToProcess(num) {
  currentProcess = num;
  updateProcess();
}

function nextProcess() {
  currentProcess = currentProcess < 5 ? currentProcess + 1 : 1;
  updateProcess();
}

function updateProcess() {
  // Update tabs
  var tabs = document.querySelectorAll(".process-tab");
  for (var i = 0; i < tabs.length; i++) {
    if (i + 1 === currentProcess) {
      tabs[i].classList.add("active");
    } else {
      tabs[i].classList.remove("active");
    }
  }

  // Update timeline
  var progress = document.getElementById("timelineProgress");
  if (progress) {
    progress.style.width = currentProcess * 20 + "%";
  }

  // Update dots
  var dots = document.querySelectorAll(".timeline-dot");
  for (var i = 0; i < dots.length; i++) {
    if (i + 1 <= currentProcess) {
      dots[i].classList.add("active");
    } else {
      dots[i].classList.remove("active");
    }
  }

  // Update cards
  var cards = document.querySelectorAll(".process-card");
  for (var i = 0; i < cards.length; i++) {
    if (i + 1 === currentProcess) {
      cards[i].classList.add("active");
    } else {
      cards[i].classList.remove("active");
    }
  }

  // Update indicators
  for (var i = 0; i < cards.length; i++) {
    var indicators = cards[i].querySelectorAll(".process-indicator");
    for (var j = 0; j < indicators.length; j++) {
      if (j + 1 === currentProcess) {
        indicators[j].classList.add("active");
      } else {
        indicators[j].classList.remove("active");
      }
    }
  }
}

// FAQ Toggle
function toggleFaq(button) {
  var faqItem = button.parentElement;
  var isActive = faqItem.classList.contains("active");

  // Close all FAQ items
  var allFaqItems = document.querySelectorAll(".faq-item");
  for (var i = 0; i < allFaqItems.length; i++) {
    allFaqItems[i].classList.remove("active");
  }

  // Open clicked one if it wasn't active
  if (!isActive) {
    faqItem.classList.add("active");
  }
}

// Initialize on page load
document.addEventListener("DOMContentLoaded", function () {
  updateProcess();
});

