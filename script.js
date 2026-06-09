// 1. Initialize EmailJS
emailjs.init("12w-PjRVlHgrRDC3d");


const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(item => item.classList.remove('active'));
    link.classList.add('active');
  });
});


window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    if (window.scrollY > 50) {
      navbar.classList.add('shadow');
    } else {
      navbar.classList.remove('shadow');
    }
  }
});


document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth'
      });
    }
  });
});

// 5. Form Submission Handling (EmailJS)
const form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const sendBtn = document.getElementById("sendBtn");
    const successMsg = document.getElementById("success-message");

    // UI Feedback: Loading State
    sendBtn.innerHTML = "Sending...";
    sendBtn.disabled = true;
    if (successMsg) successMsg.classList.add("d-none"); // Hide if previously shown

    emailjs.sendForm("service_2j04qiq", "zu2sw87", this)
      .then(() => {
        if (successMsg) successMsg.classList.remove("d-none");
        form.reset();
      })
      .catch((error) => {
        console.error("EmailJS Error:", error);
        alert("Failed to send message. Please check your network or EmailJS configuration.");
      })
      .finally(() => {
        // Reset button state regardless of success or failure
        sendBtn.innerHTML = "Send Message";
        sendBtn.disabled = false;
      });
  });
}

// 6. Dynamic Footer Year
const footerText = document.querySelector("footer p");
if (footerText) {
  footerText.innerHTML = `© ${new Date().getFullYear()} Midhunkrishnan M | Portfolio`;
}

// 7. Typing Effect (Fixed Logic)
const texts = ["Full Stack Developer", "VMware Administrator", "System Engineer"];
let count = 0;
let index = 0;
let isDeleting = false;

(function type() {
  const currentText = texts[count];
  
  // Calculate the correct slice of text
  if (isDeleting) {
    index--;
  } else {
    index++;
  }

  // Update the DOM element safely
  const typingElement = document.getElementById("typing");
  if (typingElement) {
    typingElement.textContent = currentText.slice(0, index);
  }

  // Base typing speeds
  let typeSpeed = isDeleting ? 40 : 100; 

  // State changes
  if (!isDeleting && index === currentText.length) {
    // Word is fully typed - pause before starting to delete
    typeSpeed = 2000; 
    isDeleting = true;
  } else if (isDeleting && index === 0) {
    // Word is fully cleared - move to next word
    isDeleting = false;
    count++;
    if (count === texts.length) {
      count = 0; // Loop back to the first word
    }
    typeSpeed = 300; // Small delay before typing the next word
  }

  setTimeout(type, typeSpeed);
})();