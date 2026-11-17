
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

document.getElementById('hamburger').addEventListener('click', () => {
	document.querySelector('nav #navBarFlyout').classList.add('shownav');
});