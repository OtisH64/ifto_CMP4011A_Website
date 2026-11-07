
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



