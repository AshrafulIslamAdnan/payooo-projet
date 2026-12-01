let inp_number = document.getElementById("inp-num");
let inp_password = document.getElementById("inp-pas");

document.getElementById("but").addEventListener("click",function(){

    if(inp_number.value=="" || inp_password.value==""){
        alert("fill the form please");
        return;
    }
    else{
         window.location.assign("homepage.html");
    }
   
})