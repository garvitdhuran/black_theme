const button1 = document.getElementById("black_theme_switch");
// alr here we have selected the button i made and gave it a name button1 in js for easier access 

button1.addEventListener("click", function(){
    document.body.classList.toggle("page");
}); 
