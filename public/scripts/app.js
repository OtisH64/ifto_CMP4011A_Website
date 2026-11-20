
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