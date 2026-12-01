
//  -- Navbar --

//tutorial for this code: https://www.youtube.com/watch?v=_IRSvzxmRj8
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



// -- Specific Goal Page Dynamic Scroll --

//trying to make the background image gradually fade on scroll
let specificGoalContainer = document.querySelector(".specificGoalMainImageContainer");

if(specificGoalContainer){
    let specificGoalContainerOffset = window.innerHeight * 0.05;
    let specificGoalScrollTop = window.pageYOffset;

    window.addEventListener("scroll", () => {
        if(specificGoalScrollTop > specificGoalContainerOffset)
        {

        }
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
			body: JSON.stringify(newsletterFormBody)})
			.then(response => response.json())
			.then((responsedata) => {
				console.log(responsedata);
				document.getElementById("confirmMessage").textContent = 
                    `* Hi ${responsedata.firstname}, your newsletter registration has been submitted, 
                    we will email you at ${responsedata.email}`
            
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
let messageBoxContact = document.getElementById("messageBoxAreaContact");
let contactSubmitButton = document.getElementById("contactSubmit");

if (contactForm && contactEmail && contactFirstname && contactLastname && 
    messageBoxContact)
{
    contactForm.addEventListener('submit', (e)=>{

        contactSubmitButton.disabled = true;
        contactEmail.disabled = true;
        contactFirstname.disabled = true;
        contactLastname.disabled = true;
        contactMessageBoxContact.disabled = true;

        e.preventDefault();
        const contactFormBody = {
            email:contactEmail.value,
            firstname:contactFirstname.value,
            lastname:contactLastname.value,
            message:contactMessageBoxContact.value
        };

        const contactRequestHeaders = {
            "Content-Type": "application/json"
        };

        fetch('/contactSubmit', {
			method: 'POST',
			headers: contactRequestHeaders, 
			body: JSON.stringify(contactFormBody)})
			.then(response => response.json())
			.then((responsedata) => {
				console.log(responsedata);
				document.getElementById("confirmMessage").textContent = 
                    `* Hi ${responsedata.firstname}, your contact message has been submitted, 
                    we will email you at ${responsedata.email}`
            
                contactSubmitButton.disabled = false;
                contactEmail.disabled = false;
                contactFirstname.disabled = false;
                contactLastname.disabled = false;
                contactMessageBoxContact.disabled = false;
		});
    });
}