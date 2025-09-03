 var arr=[{
        username:"salmon",
        age:65,
        married:false,
        isStatus:"Stranger",
        img:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqN7U5J8HwcVA5H7AXWj0w1x1mYB7pfIK085B5lYRuvl0ohBsxHUg6JBu2saAw7qAkxSU&usqp=CAU"
    
    },{
        username:"sharukh",
        age:60,
        married:true,
        isStatus:"Stranger",
        img:"https://images.unsplash.com/photo-1513956589380-bad6acb9b9d4?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8bW9kZWwlMjBtYWxlfGVufDB8fDB8fHww"
    
    },{
        username:"Asmit",
        age:25,
        married:false,
        isStatus:"Stranger",
        img:"https://images.unsplash.com/photo-1480429370139-e0132c086e2a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTF8fG1vZGVsJTIwbWFsZXxlbnwwfHwwfHx8MA%3D%3D"
    
    }]
    var main=document.querySelector("#main")
    function herofunction(){
        var sum='';
        arr.forEach(function(elem,idx){
            sum=sum+`<div class="card">
            <img src="${elem.img}">
            
            <h1>${elem.username}</h1>
            <h5>${elem.age}</h5>
            <h4>Married:${elem.married}</h4>
            <h5>${elem.isStatus}</h5>
            <button id=${idx}>Add friend</button>
        </div>`;
        
        })
        main.innerHTML=sum;
    }
    herofunction()
    
    main.addEventListener("click",function(dets){
    var gold=(arr[dets.target.id]);
    if(gold.isStatus=="Stranger"){
        gold.isStatus="Friends"
        
    }
    else{
    gold.isStatus="Stranger";
    }
    herofunction()

    
    

   })

    
    
    
    