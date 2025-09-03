var btn=document.querySelector("button")
var h5=document.querySelector("h5")


// var check=0;

// btn.addEventListener("click",function(){
//     if(check==0){
//     h5.innerHTML="Friends"
//     h5.style.color="green"
//     btn.innerHTML="Remove friends"
//     console.log("friendship done");
    
//     check=1;
//     }
//     else{
        
//     h5.innerHTML="Stranger"
//     h5.style.color="golden"
//     btn.innerHTML="Add friends"
//     console.log("friendship gyi ma chudane");
    
//     check=0;

//     }
// })
var flag=0;
btn.addEventListener("click",function(){
    if(flag==0){
    h5.innerHTML="Request Sending"
    h5.style.color="golden"
    btn.innerHTML="Adding"
    setTimeout(function(){
        h5.innerHTML="Friends"
        h5.style.color="green"
        btn.innerHTML="Remove Friend"
    },2000)
    flag=1;
}
else{
    h5.innerHTML="Stranger"
    h5.style.color="purple"
    btn.innerHTML="Add Friend"
    flag=0;

}

})
