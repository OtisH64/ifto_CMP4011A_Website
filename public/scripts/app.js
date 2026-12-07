
//  -- Navbar --
let lastScrollTop = 0;
let navbar = document.querySelector("nav")
window.addEventListener("scroll", () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    if (scrollTop > lastScrollTop)
    {
        navbar.classList.add('active');
    }
    else if (scrollTop < lastScrollTop || scrollTop == 0)
    {
        navbar.classList.remove('active');
    }
    lastScrollTop = scrollTop;
})


// -- Specific Goal Page Blur Image on scroll --

let specificGoalContainer = document.querySelector(".specificGoalMainImageContainer");

if(specificGoalContainer){
    window.addEventListener("scroll", () => {
        let num = (window.scrollY/window.innerHeight)*5;
        specificGoalContainer.style.filter = 'blur('
        + num + 'px)'
    });
}


// -- Flyout Hamburger Menu --

const hamburgerMenu = document.getElementById('hamburger');
const flyoutmenu = document.getElementById('navBarFlyout');
let hamburgerOpen = false;
hamburgerMenu.addEventListener('click', () => {
    if(hamburgerOpen == false)
    {
        hamburgerMenu.style.transform = 'rotate(90deg)';
        flyoutmenu.style.display = 'block';
        hamburgerMenu.src = "resources/images/close.svg";
        hamburgerOpen = true;

        document.documentElement.style.overflowY = "hidden";
        document.body.style.overflowY = "hidden";

        window.onresize = function(){
            if (window.innerWidth > 630)
            {
                hamburgerMenu.style.transform = 'rotate(-180deg)';
                flyoutmenu.style.display = 'none';
                hamburgerMenu.src = "resources/images/hamburgerMenu.svg";
                hamburgerOpen = false;

                document.documentElement.style.overflowY = "";
                document.body.style.overflowY = "";
            }
        };
    }
    else
    {
        hamburgerMenu.style.transform = 'rotate(-180deg)';
        flyoutmenu.style.display = 'none';
        hamburgerMenu.src = "resources/images/hamburgerMenu.svg";
        hamburgerOpen = false;

        document.documentElement.style.overflowY = "";
        document.body.style.overflowY = "";
    }
});

flyoutmenu.addEventListener('click', () => {
    hamburgerMenu.style.transform = 'rotate(-180deg)';
    flyoutmenu.style.display = 'none';
    hamburgerMenu.src = "resources/images/hamburgerMenu.svg";
    hamburgerOpen = false;
    document.documentElement.style.overflowY = "";
    document.body.style.overflowY = "";
});

const flyoutNavLinks = document.getElementsByClassName("flyoutNavLink");
flyoutmenu.addEventListener('click', () => {
    hamburgerMenu.style.transform = 'rotate(-180deg)';
    flyoutmenu.style.display = 'none';
    hamburgerMenu.src = "resources/images/hamburgerMenu.svg";
    hamburgerOpen = false;
    document.documentElement.style.overflowY = "";
    document.body.style.overflowY = "";
});



// -- Home page newsletter form submit --
let newsletterForm = document.getElementById("newsletterHomePageForm");
let newsletterEmail = document.getElementById("emailNewsletter");
let newsletterFirstname = document.getElementById("firstNameNewsletter");
let newsletterLastname = document.getElementById("lastNameNewsletter");
let newsletterTOSAgreement = document.getElementById("tosAgreementCheck");
// let newsletterConfirmMessage = document.querySelector('#newsletterConfirmMessage');
let newsletterSubmitButton = document.getElementById("newsletterSubmit");

//Form validation to ensure all fields have data and are not empty strings
if (newsletterForm && newsletterEmail && newsletterFirstname && newsletterLastname && 
    newsletterTOSAgreement)
{
    newsletterForm.addEventListener('submit', (e)=>{

        newsletterSubmitButton.disabled = true;
        newsletterEmail.disabled = true;
        newsletterFirstname.disabled = true;
        newsletterLastname.disabled = true;
        newsletterTOSAgreement.disabled = true;

        e.preventDefault();
        const newsletterFormBody = {
            email:newsletterEmail.value,
            firstname:newsletterFirstname.value,
            lastname:newsletterLastname.value
        };

        const newsletterRequestHeaders = {
            "Content-Type": "application/json"
        };

        fetch('/newsletterSubmit', {
			method: 'POST',
			headers: newsletterRequestHeaders, 
			body: JSON.stringify(newsletterFormBody)
        })
        .then(response => {
            if (!response.ok) {
                throw new Error ("Newsetter registration failed");
            }
            return response.json();
        })
        .then((responsedata) => {
            console.log(responsedata);
            document.getElementById("confirmMessage").textContent = 
                `* Hi ${responsedata.firstname}, your newsletter registration has been submitted, 
                we will email you at ${responsedata.email}`;
        })
        .catch( () => {
            document.getElementById("confirmMessage").textContent = 
                    "* Registration failed. Please try again";
        })
        .finally(() => {
            newsletterSubmitButton.disabled = false;
            newsletterEmail.disabled = false;
            newsletterFirstname.disabled = false;
            newsletterLastname.disabled = false;
            newsletterTOSAgreement.disabled = false;
        });
    });
}


// -- Contact us page form submit --
let contactForm = document.getElementById("contactForm");
let contactEmail = document.getElementById("emailContact");
let contactFirstname = document.getElementById("firstNameContact");
let contactLastname = document.getElementById("lastNameContact");
let contactMessageBox = document.getElementById("messageBoxAreaContact");
let contactSubmitButton = document.querySelector(".contactSubmit");

//Form validation to ensure all fields have data and are not empty stringa
if (contactForm && contactEmail && contactFirstname && contactLastname && 
    contactMessageBox)
{
    contactForm.addEventListener('submit', (e)=>{

        contactSubmitButton.disabled = true;
        contactEmail.disabled = true;
        contactFirstname.disabled = true;
        contactLastname.disabled = true;
        contactMessageBox.disabled = true;

        e.preventDefault();
        const contactFormBody = {
            email:contactEmail.value,
            firstname:contactFirstname.value,
            lastname:contactLastname.value,
            message:contactMessageBox.value
        };

        const contactRequestHeaders = {
            "Content-Type": "application/json"
        };

        fetch('/contactSubmit', {
			method: 'POST',
			headers: contactRequestHeaders, 
			body: JSON.stringify(contactFormBody)
        })
        .then(response => {
            if (!response.ok){
                throw new Error ("Failed to submit message")
            }
            return response.json();
        })
        .then((responsedata) => {
            console.log(responsedata);
            document.getElementById("contactConfirmMessage").textContent = 
                `* Hi ${responsedata.firstname}, your message has been submitted, 
                we will reply to you at ${responsedata.email}`         
        })
        .catch(() => {
            document.getElementById("contactConfirmMessage").textContent = 
                    "Message failed to send. Please try again";
        })
        .finally(() => {
            contactSubmitButton.disabled = false;
            contactEmail.disabled = false;
            contactFirstname.disabled = false;
            contactLastname.disabled = false;
            contactMessageBox.disabled = false;
        });
    });
}