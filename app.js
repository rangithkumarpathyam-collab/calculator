number=document.querySelectorAll(".number");
plus=document.querySelector("#plus");
minu=document.querySelector("#minus");
mul=document.querySelector("#mul");
div=document.querySelector("#div");
mod=document.querySelector("#mod");
option=document.querySelectorAll(".option");
equal=document.querySelector(".equal");
let firstval=null;
let val1=null;
let val2=null;
let clicked=null;
let result=null;
let num=0;
inputbox=document.querySelector(".show input");
 number.forEach((num)=>{
        
    num.addEventListener("click",(event)=>{
            if(inputbox.value=="enter number for calculation")
            {
            inputbox.value=event.target.textContent.trim();
            }
            else{
                inputbox.value+=event.target.textContent.trim();
         }
     });
    
 });

plus.addEventListener("click",(event)=>{
    val1=inputbox.value;
    num=num+Number(val1);
    clicked="+";
    inputbox.value="";
  
});
minu.addEventListener("click",(event)=>{
    val1=inputbox.value;
    num=num+Number(val1);
    clicked="-";
    inputbox.value="";
});
mul.addEventListener("click",(event)=>{
    if(num==0)
    {
        num=1;
    }
    val1=inputbox.value;
    num=num*Number(val1);
    clicked="*";
    inputbox.value="";
});
div.addEventListener("click",(event)=>{
     if(num==0)
    {
        num=1;
    }
    val1=inputbox.value;
    num=num/Number(val1);
    clicked="/";
    inputbox.value="";
});
mod.addEventListener("click",(event)=>{
     if(num==0)
    {
        num=1;
    }
    val1=inputbox.value;
    num=num%Number(val1);
    clicked="%";
    inputbox.value="";
});
equal.addEventListener("click",(event)=>{
    val2=inputbox.value;
    if(clicked=="+")
    {
    num=num+Number(val2);
    }
    else if(clicked=="-")
    {
    num=num-Number(val2);
    }
    else if(clicked=="*")
    {
    num=num*Number(val2);
    }
    else if(clicked=="/")
    {
    num=num/Number(val2);
    }
    else if(clicked=="%")
    {
    num=num%Number(val2);
    }
    inputbox.value=num;
});

