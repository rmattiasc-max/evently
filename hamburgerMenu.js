const hamburger = document.querySelector(".hamburger")
const navBar = document.querySelector(".hamburger-navbar")

hamburger.addEventListener("click", () => {
    const isOpen = navBar.classList.toggle("open")
    hamburger.setAttribute("aria-expanded", isOpen)
})