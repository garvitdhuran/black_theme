const button1 = document.getElementById("black_theme_switch");
// alr here we have selected the button i made and gave it a name button1 in js for easier access 


const music = document.getElementById("spacemusic");

button1.addEventListener("click", function () {
    document.body.classList.toggle("page");
    if (document.body.classList.contains("page")) {
        button1.textContent = "🌙"
        music.play();

    }
    else {
        button1.textContent = "☀️"
        music.pause();
    }
});

// this is the most important line of code, 
// what it does is, it activates from when you click button1 which is the button and what it does is change the layout of body to "page" which is the dark mode we have made

if (document.body.classList.contains("page")) {
    button1.textContent = "🌙"
}
else {
    button1.textContent = "☀️"
};

// this if else condition keeps the button aligned with the theme of the page if the theme is dark them button changes to moon if its light it becomes sun
