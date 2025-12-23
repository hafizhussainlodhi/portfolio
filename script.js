// Typing Animation
const typed = new Typed("#typing", {
    strings: ["Frontend Developer", "Web Designer", "Creative Coder"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// Active Link on Scroll
let sections = document.querySelectorAll('section');
let navLinks = document.querySelectorAll('header nav a');

window.onscroll = () => {
    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('header nav a[href*=' + id + ']').classList.add('active');
            });
        }
    });
};

// --- FORM HANDLING WITHOUT RELOAD ---
const form = document.getElementById('contactForm');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
    e.preventDefault(); // Page refresh hone se rokta hai

    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    submitBtn.innerHTML = "Sending..."; // Loading state
    submitBtn.disabled = true;

    fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
        },
        body: json
    })
    .then(async (response) => {
        let json = await response.json();
        if (response.status == 200) {
            // Success Popup
            Swal.fire({
                title: 'Thank You!',
                text: 'Your message has been sent successfully.',
                icon: 'success',
                confirmButtonColor: '#00eeff' // Apne theme ke mutabiq color change kar sakte hain
            });
            form.reset(); // Form clear karna
        } else {
            console.log(response);
            Swal.fire({
                title: 'Error!',
                text: 'Something went wrong.',
                icon: 'error'
            });
        }
    })
    .catch(error => {
        console.log(error);
        Swal.fire({
            title: 'Error!',
            text: 'Please check your connection.',
            icon: 'error'
        });
    })
    .then(function() {
        submitBtn.innerHTML = "Send Message"; // Button wapis normal karna
        submitBtn.disabled = false;
    });
});