const hamburgar  = document.querySelector(".hamburgar");
const leftSidebar = document.querySelector(".left-sidebar");
const mobileOverlay = document.querySelector(".mobile-overlay");


function openAside(){
    leftSidebar.classList.toggle("mobile-open");
    mobileOverlay.classList.toggle("active");

    const isOpen = leftSidebar.classList.contains("mobile-open");

    hamburgar.setAttribute("aria-expanded", isOpen);
}


hamburgar.addEventListener('click',openAside);
mobileOverlay.addEventListener('click', openAside);
