var arr = [
    {
        team: "csk",
        primaryColor: "yellow",
        secondaryColor: "blue"
    },
    {
        team: "rcb",
        primaryColor: "red",
        secondaryColor: "white"
    },
    {
        team: "srh",
        primaryColor: "orange",
        secondaryColor: "golden"
    },
    {
        team: "kkr",
        primaryColor: "purple",
        secondaryColor: "black"
    },
    {
        team: "lsg",
        primaryColor: "blue",
        secondaryColor: "brown"
    },
    {
        team: "dc",
        primaryColor: "grey",
        secondaryColor: "yellow"
    },
    {
        team: "mi",
        primaryColor: "dark blue",
        secondaryColor: "sky blue"
    },
    {
        team: "pbks",
        primaryColor: "light red",
        secondaryColor: "green"
    },
    {
        team: "rr",
        primaryColor: "pink",
        secondaryColor: "orange"
    },
    {
        team: "gt",
        primaryColor: "majenta pink",
        secondaryColor: "white"
    },
];
var btn=document.querySelector('button')
var h1=document.querySelector("h1")


btn.addEventListener("click",function(){
    var num=Math.floor(Math.random()*arr.length)
    var winner=arr[num]
    h1.innerHTML=winner.team
    
    
    
})
