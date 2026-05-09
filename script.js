// FIRST SECTION WHERE CLICK THE ICON IT DISAPPEAR : X

var content=document.querySelector(".first-container__topname");
var click=document.getElementById("first-container__icon");


if(sessionStorage.getItem("bannerClosed")==="true"){
    content.style.display="none";
}
click.addEventListener("click",function(){
    content.style.display="none";

    sessionStorage.setItem("bannerClosed","true");

    
})

// SIDE NAV BAR :
var sidenav=document.querySelector(".side-navbar")
var menu=document.querySelector(".navbar-menu-toggle")
var close=document.querySelector(".close-nav")


// OPEN THE NAVE :
menu.addEventListener("click",function(){
    sidenav.style.left="0"
})

// CLOSE THE NAVE :

close.addEventListener("click",function(){
    sidenav.style.left="-60%"
})


// SLIDER :

var slidercontainer=document.querySelector(".slider-image__container")
var leftbtn=document.querySelector(".slider-left__button")
var rightbtn=document.querySelector(".slider-right__button")

var currentslide=0;
var totalslide=3;
leftbtn.addEventListener("click",function(){
    currentslide--;
    if(currentslide<0){
        currentslide=totalslide-1;
    }
    slidercontainer.style.transform=`translateX(-${currentslide * 100}%)`
})

rightbtn.addEventListener("click",function(){
    currentslide++;
    if(currentslide>=totalslide){
            currentslide=0;
    }
     slidercontainer.style.transform=`translateX(-${currentslide * 100}%)`
    
})

// MOST WANTED 

var likebtn=document.querySelectorAll(".heart-icon");
likebtn.forEach(function(btn){
       btn.addEventListener("click",function(){
        btn.classList.toggle("fa-regular");
        btn.classList.toggle("fa-solid");
        btn.classList.toggle("liked");
       })
})


// NAIMATION EFFECT :
window.addEventListener("scroll", revealFunction);

function revealFunction() {
    let reveals = document.querySelectorAll(".reveal");

    reveals.forEach(function(item) {
        let windowHeight = window.innerHeight;
        let elementTop = item.getBoundingClientRect().top;
        let revealPoint = 100;

        if (elementTop < windowHeight - revealPoint) {
            item.classList.add("active");
        }
    });
}

revealFunction();



// TO FILTER THE PRODUCT IS :

let checkboxes = document.querySelectorAll("input[type='checkbox']");
let products = document.querySelectorAll(".product");
let search = document.getElementById("search");

function filterProducts() {
    let selected = [];

    checkboxes.forEach(box=>{
        if(box.checked){
            selected.push(box.value);
        }
    });

    let searchValue = search.value.toLowerCase();

    products.forEach(product=>{
        let tags = product.dataset.tags;
        let title = product.querySelector("h3").innerText.toLowerCase();

        let matchFilter =
            selected.length===0 ||
            selected.some(tag=>tags.includes(tag));

        let matchSearch = title.includes(searchValue);

        if(matchFilter && matchSearch){
            product.style.display="block";
        }else{
            product.style.display="none";
        }
    });
}

checkboxes.forEach(box=>{
    box.addEventListener("change", filterProducts);
});

search.addEventListener("keyup", filterProducts);
