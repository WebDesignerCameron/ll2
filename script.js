window.addEventListener("DOMContentLoaded",()=>{
    var btnreset=document.getElementById("reset");
    btnreset.addEventListener("click",()=>{
        localStorage.setItem("logl1"," ");
        localStorage.setItem("logl2"," ");
        localStorage.setItem("logl3"," ");
    });
    var input1=document.getElementById("log1i");
    const btn1=document.getElementById("add-log1");
    btn1.addEventListener("click",()=>{
        if(localStorage.getItem("logl1")!==" "){
            localStorage.setItem("logl1",localStorage.getItem("logl1")+" End of Log. Next Log: "+input1.value);
        }else{
            localStorage.setItem("logl1", input1.value);
        };
        document.getElementById("logs-1").textContent=localStorage.getItem("logl1");
        document.getElementById("log1i").value=" ";
    });
    var input2=document.getElementById("log2i");
    const btn2=document.getElementById("add-log2");
    btn2.addEventListener("click",()=>{
        if(localStorage.getItem("logl2")!==" "){
            localStorage.setItem("logl2",localStorage.getItem("logl2")+" End of Log. Next Log: "+input2.value);
        }else{
            localStorage.setItem("logl2", input2.value);
        };
        document.getElementById("logs-2").textContent=localStorage.getItem("logl2");
        document.getElementById("log2i").value=" ";
    });
    var input3=document.getElementById("log3i");
    const btn3=document.getElementById("add-log3");
    btn3.addEventListener("click",()=>{
        if(localStorage.getItem("logl3")!==" "){
            localStorage.setItem("logl3",localStorage.getItem("logl3")+" End of Log. Next Log: "+input3.value);
        }else{
            localStorage.setItem("logl3", input3.value);
        };
        document.getElementById("logs-3").textContent=localStorage.getItem("logl3");
        document.getElementById("log3i").value=" ";
    });
});