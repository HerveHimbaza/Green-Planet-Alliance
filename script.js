const WA_PHONE_NUMBER = "250790117796";
const TARGET_EMAIL = "grepa2024@gmail.com";

document.addEventListener("DOMContentLoaded", () => {
    
    // 1. Dynamic Marquee Loop
    const marqueeTrack = document.getElementById("marqueeTrack") || document.querySelector(".marquee-track");
    if (marqueeTrack) {
        marqueeTrack.innerHTML += marqueeTrack.innerHTML;
    }

    // 2. Mobile 3-Line Hamburger Navigation
    const menuToggle = document.querySelector(".mobile-menu-toggle");
    const navCenter = document.querySelector(".nav-center");
    const navLinks = document.querySelectorAll(".nav-center a");

    if (menuToggle && navCenter) {
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navCenter.classList.toggle("active");
        });

        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                menuToggle.classList.remove("active");
                navCenter.classList.remove("active");
            });
        });
    }

    // 3. WhatsApp Popup & Direct Chat Logic
    const waTriggerBtn = document.getElementById("waTriggerBtn");
    const waCloseBtn = document.getElementById("waCloseBtn");
    const waPopupChat = document.getElementById("waPopupChat");
    const waSendBtn = document.getElementById("waSendBtn");
    const waInput = document.getElementById("waInput");

    const toggleChat = () => {
        if (waPopupChat) waPopupChat.classList.toggle("active");
    };

    if (waTriggerBtn) waTriggerBtn.addEventListener("click", toggleChat);
    if (waCloseBtn) waCloseBtn.addEventListener("click", toggleChat);

    const sendWhatsAppMessage = () => {
        const text = waInput ? waInput.value.trim() : "";
        const encodedText = text !== "" ? encodeURIComponent(text) : "%20%20%20%20%20";
        const url = `https://wa.me/${WA_PHONE_NUMBER}?text=${encodedText}`;
        
        window.open(url, "_blank");
        
        if (waInput) waInput.value = "";
        if (waPopupChat) waPopupChat.classList.remove("active");
    };

    if (waSendBtn) waSendBtn.addEventListener("click", sendWhatsAppMessage);

    if (waInput) {
        waInput.addEventListener("keypress", (e) => {
            if (e.key === "Enter") {
                sendWhatsAppMessage();
            }
        });
    }

    // 4. EmailJS Contact Form Handler
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", function(e) {
            e.preventDefault();
            const submitBtn = document.getElementById("submitBtn");
            if (submitBtn) submitBtn.textContent = "Sending...";

            emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
                .then(() => {
                    alert("Thank you! Your message has been sent successfully.");
                    contactForm.reset();
                    if (submitBtn) submitBtn.textContent = "Submit Request";
                }, (error) => {
                    alert(`Failed to send message. Please try again or email ${TARGET_EMAIL} directly.`);
                    console.error("EmailJS Error:", error);
                    if (submitBtn) submitBtn.textContent = "Submit Request";
                });
        });
    }
});