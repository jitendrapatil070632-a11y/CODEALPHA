// Scroll reveal
window.addEventListener("scroll",()=>{
    document.querySelectorAll(".reveal").forEach(sec=>{
        const top = sec.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            sec.classList.add("active");
        }
    });
});

// Popup
function openPopup(title, desc){
    document.getElementById("popup").style.display="block";
    document.getElementById("popup-title").innerText=title;
    document.getElementById("popup-desc").innerText=desc;
}

function closePopup(){
    document.getElementById("popup").style.display="none";
}
