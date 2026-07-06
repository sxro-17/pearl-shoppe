// Dynamic Greeting
const greeting = document.getElementById("greeting");

if (greeting) {
    const hour = new Date().getHours();

    if (hour < 12) {
        greeting.textContent = "Good Morning! Welcome to Pearl Shoppe.";
    } else if (hour < 18) {
        greeting.textContent = "Good Afternoon! Explore our beautiful pearl collections.";
    } else {
        greeting.textContent = "Good Evening! Find the perfect pearl jewelry today.";
    }
}


// Form Validation
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event){

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if(name === "" || email === "" || message === ""){
            alert("Please fill in all fields.");
            event.preventDefault();
        }
    });
}