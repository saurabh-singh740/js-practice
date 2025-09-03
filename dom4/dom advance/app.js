// var img1=document.querySelector("#img1")
// var img2=document.querySelector("#img2")


// var btn=document.querySelector("button")


// btn.addEventListener("click", function(){
//     var img1src=img1.getAttribute("src")
//     var img2src=img2.getAttribute("src")

//     img1.setAttribute("src", img2src)
//     img2.setAttribute("src", img1src)
// })

//creating an element
// var h1=document.createElement("h1")
// h1.innerHTML="hello from js"

// var body=document.querySelector("body")
// body.appendChild(h1)



// var btn=document.querySelector("button")
// var body=document.querySelector("body")
// btn.addEventListener("click",function(){
// var img= document.createElement("img")
//     img.setAttribute("src",'https://images.unsplash.com/photo-1741851374655-3911c1b0e95a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw2fHx8ZW58MHx8fHx8')
//     img.style.height="50px"
//     body.appendChild(img)
    
// })




// Select the body element
var body = document.querySelector("body");
var btn=document.querySelector("button")
// Add a double-click event to the body
btn.addEventListener("dblclick", function(event) {
    // Create a heart element
    var heart = document.createElement("div");
    heart.innerText = "❤️";
    heart.style.position = "absolute";
    heart.style.left = event.clientX + "px" // Set position based on double-click
    heart.style.top = event.clientY + "px";
    heart.style.fontSize = "2rem";
    heart.style.opacity = "1"; // Start with full opacity
    heart.style.transition = "opacity 1s ease"; // Smooth opacity transition
    body.appendChild(heart); // Append the heart to the body

    // Gradually fade out the heart using opacity
    setTimeout(function() {
        heart.style.opacity = "0.5"; // Reduce opacity to 0.5even
    }, 200);

    // Remove the heart from DOM after the fade-out
    setTimeout(function() {
        body.removeChild(heart);
    }, 1000);
});
