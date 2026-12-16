const menuBtn=document.getElementById("menuBtn");
const navbar=document.getElementById("navbar");

menuBtn.addEventListener("click",()=>{
    navbar.classList.toggle("show");

    const icon=menuBtn.querySelector("i");

    if(navbar.classList.contains("show")){
        icon.classList.remove("bi-list");
        icon.classList.add("bi-x")
    }else{
        icon.classList.remove("bi-x")
        icon.classList.add("bi-list")
    }
});

const navLinks = document.querySelectorAll(".navbar a");
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("show");
        const icon = menuBtn.querySelector("i");
        icon.classList.remove("bi-x");
        icon.classList.add("bi-list");
    });
});

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{
    let current ="";
    sections.forEach(section =>{
        const sectionTop=section.offsetTop-150;
        const sectionHeight=section.offsetHeight;

        if(
            window.scrollY>=sectionTop &&
            window.scrollY<=sectionTop+sectionHeight
        ){
            current=section.getAttribute("id");
        }
    });
    navLinks.forEach(link=>{
        link.classList.remove("active");
        if(link.getAttribute("href")===" " + current){
            link.classList.add("active")
        }
    });
});

const topBtn=document.getElementById("topBtn");
window.addEventListener("scroll",()=>{
    if(window.scrollY>500){
        topBtn.style.display="grid";
    }else{
        topBtn.style.display="none"
    }
});

topBtn.addEventListener("click",()=>{
    window.scrollTo({
    top:0,
    behavior:"smooth"
    });
});

const contactForm=document.getElementById("contactForm");
contactForm.addEventListener("submit",(event)=>{
    event.preventDefault();
    const name=document.getElementById("name").value;

    alert(
        `Thank you ${name}! Your message has been received.`
    );
    contactForm.reset();
});