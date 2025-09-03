var btn = document.querySelector("button");
var percent = document.querySelector("#percent");
var growth = document.querySelector("#growth"); // Use the correct selector for your element

var grow = 0;

btn.addEventListener("click", function () {
    var int = setInterval(function () {
        grow++;
        percent.innerHTML = grow + '%'; 
        growth.style.width = grow + '%';
    }, 50);
    
    setTimeout(() => {
        clearInterval(int); 
        percent.innerHTML = "downloaded";
        btn.style.opacity = 0.5;
    }, 5000);
});
