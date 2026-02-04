/* ACCORDÉON */
document.querySelectorAll(".accordion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        let content = btn.nextElementSibling;

        document.querySelectorAll(".accordion-content").forEach(c => {
            if(c !== content) c.style.display = "none";
        });

        content.style.display =
        content.style.display === "block" ? "none" : "block";
    });
});


/* SLIDER AUTOMATIQUE */
let slides = document.querySelectorAll(".slide");
let index = 0;

function showSlide() {
    slides.forEach(s => s.classList.remove("active"));
    slides[index].classList.add("active");

    index++;
    if(index >= slides.length) index = 0;
}

setInterval(showSlide, 3000);