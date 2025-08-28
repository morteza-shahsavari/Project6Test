const btn1=document.getElementById("btn1")
const btn2=document.getElementById("btn2")
const btn3=document.getElementById("btn3")

const disc1=document.getElementById("disc1")
const disc2=document.getElementById("disc2")
const disc3=document.getElementById("disc3")
console.log
btn1.addEventListener("click",function(){
  
    btn1.classList.remove("bg-[#b6c9f0]") 
    btn1.classList.remove("bg-[#ffe5e2]") 
    btn1.classList.add("bg-[#ffe5e2]") 

   btn2.classList.remove("bg-[#b6c9f0]")
   btn2.classList.remove("bg-[#ffe5e2]") 
    btn2.classList.add("bg-[#b6c9f0]")

   btn3.classList.remove("bg-[#b6c9f0]")
   btn3.classList.remove("bg-[#ffe5e2]") 
   btn3.classList.add("bg-[#b6c9f0]")

  
   //bg-[#b6c9f0]
   disc1.classList.add("block")
   disc1.classList.remove("hidden")
   disc2.classList.add("hidden")
   disc2.classList.remove("block")
   disc3.classList.add("hidden")
   disc3.classList.remove("block") 
})
btn2.addEventListener("click",function(){


btn2.classList.remove("bg-[#b6c9f0]") 
    btn2.classList.remove("bg-[#ffe5e2]") 
btn2.classList.add("bg-[#ffe5e2]") 


   btn3.classList.remove("bg-[#b6c9f0]")
   btn3.classList.remove("bg-[#ffe5e2]") 
     btn3.classList.add("bg-[#b6c9f0]")

   btn1.classList.remove("bg-[#b6c9f0]")
   btn1.classList.remove("bg-[#ffe5e2]") 
   btn1.classList.add("bg-[#b6c9f0]")
   
  


  
   disc2.classList.add("block")
   disc2.classList.remove("hidden")
   disc1.classList.add("hidden")
    disc1.classList.remove("block") 
     disc3.classList.remove("block") 
   disc3.classList.add("hidden") 
})

btn3.addEventListener("click",function(){
//   btn1.classList.add("bg-[#ffe5e2]") 


   btn3.classList.remove("bg-[#b6c9f0]") 
    btn3.classList.remove("bg-[#ffe5e2]") 
btn3.classList.add("bg-[#ffe5e2]") 


   btn2.classList.remove("bg-[#b6c9f0]")
   btn2.classList.remove("bg-[#ffe5e2]") 
     btn2.classList.add("bg-[#b6c9f0]")

   btn1.classList.remove("bg-[#b6c9f0]")
      btn1.classList.remove("bg-[#ffe5e2]") 
   btn1.classList.add("bg-[#b6c9f0]")



   disc3.classList.add("block")
   disc3.classList.remove("hidden")
   disc2.classList.add("hidden")
   disc1.classList.add("hidden") 
    disc1.classList.remove("block") 
     disc2.classList.remove("block") 
})
