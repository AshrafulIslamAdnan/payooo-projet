document.querySelector(".add_but").addEventListener("click",function(){

    let add_sel = valout("add_selec");
    if(add_sel=="Select Bank"){
         alert("please select a bank ");
        return;
    }

    let bankAccountNumber = valout("b_acc_name");
    let ammount = valout("add_amount_inp");
    let pin_inp =  valout("add_pin");
    let main_bal = Number(balance("bank-balance"));
    if(bankAccountNumber.length != 11  ||bankAccountNumber ==""){
        alert("please give propr number");
        return;
    }
    if(ammount ==""){
        alert("please give amount number");
        return;
    }
    if(pin_inp.length != 4 ||pin_inp =="" ){
        alert("please give 4 digit  pin number");
        return;
    }
    document.querySelector(".bank-balance").innerText =  `${main_bal+Number(ammount)}`;

    tran("add money",` +$${ammount}`);

   

})

document.querySelector(".with_but").addEventListener("click",function(){
    let agent_num = valout("agent_number");
    let with_amount = valout("withdraw_amount");
    let with_pin =  valout("with_pin");
    let main_bal = Number(balance("bank-balance"));
    if(agent_num.length != 11  || agent_num ==""){
        alert("please give propr number");
        return;
    }
    if(with_amount ==""){
        alert("please give amount number");
        return;
    }
    if(main_bal  < Number(with_amount)){
        alert("insufficient balance");
        return;
    }
    if(with_pin.length != 4 ||with_pin =="" ){
        alert("please give 4 digit  pin number");
        return;
    }
    document.querySelector(".bank-balance").innerText =  `${main_bal-Number(with_amount)}`;
    tran("withdraw money ",`-$${with_amount}`);

   

})

document.querySelector(".t_send").addEventListener("click",function(){
    let agent_num = valout("transfer_acc");
    let with_amount = valout("t-amount");
    let with_pin =  valout("t-pin");
    let main_bal = Number(balance("bank-balance"));
    if(agent_num.length != 11  || agent_num ==""){
        alert("please give propr number");
        return;
    }
    if(with_amount ==""){
        alert("please give amount number");
        return;
    }
    if(main_bal < Number(with_amount)){
        alert("insufficient balance");
        return;
    }
    if(with_pin.length != 4 ||with_pin =="" ){
        alert("please give 4 digit  pin number");
        return;
    }
    document.querySelector(".bank-balance").innerText =  `${main_bal-Number(with_amount)}`;

     tran("send money ",`-$${with_amount}`);

   

})
document.querySelector(".bonus_but").addEventListener("click",function(){
    let bon = valout("bonus_inp");
     let main_bal = Number(balance("bank-balance"));
    if(bon.length!=11 || bon==""){
        alert("wrong cupon");
        return;
    }
    else{
    document.querySelector(".bank-balance").innerText =  `${main_bal+100}`;
    alert("you have got 100tk");
    
    }
     tran("bonus",`+$${100}`);
})



document.querySelector(".bil_pay_but").addEventListener("click",function(){

    let add_sel = valout("select_pay_bill");
    if(add_sel=="What you want to pay"){
         alert("please select what bill you want to pay ");
        return;
    }
 let agent_num = valout("biller_account_num");
    let with_amount = valout("bil_amount");
    let with_pin =  valout("bill_pin");
    let main_bal = Number(balance("bank-balance"));
    if(agent_num.length != 11  || agent_num ==""){
        alert("please give propr number");
        return;
    }
    if(with_amount ==""){
        alert("please give amount number");
        return;
    }
    if(main_bal < Number(with_amount)){
        alert("insufficient balance");
        return;
    }
    if(with_pin.length != 4 ||with_pin =="" ){
        alert("please give 4 digit  pin number");
        return;
    }
    document.querySelector(".bank-balance").innerText =  `${main_bal-Number(with_amount)}`;
    tran("bill payed ",`-$${with_amount}`);

   

})


document.querySelector(".h_add_money").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.add("hidden");
    document.querySelector(".m_Transfer-money").classList.add("hidden");
    document.querySelector(".m_get-money").classList.add("hidden");
    document.querySelector(".m_pay_bill").classList.add("hidden");
    document.querySelector(".m_add-money").classList.remove("hidden");
    document.querySelector(".ggg").classList.add("hidden");


})

document.querySelector(".h-cash-out").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.remove("hidden");
    document.querySelector(".m_Transfer-money").classList.add("hidden");
    document.querySelector(".m_get-money").classList.add("hidden");
    document.querySelector(".m_pay_bill").classList.add("hidden");
    document.querySelector(".m_add-money").classList.add("hidden");
    document.querySelector(".ggg").classList.add("hidden");

})
document.querySelector(".h-t-money").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.add("hidden");
    document.querySelector(".m_Transfer-money").classList.remove("hidden");
    document.querySelector(".m_get-money").classList.add("hidden");
    document.querySelector(".m_pay_bill").classList.add("hidden");
    document.querySelector(".m_add-money").classList.add("hidden");
    document.querySelector(".ggg").classList.add("hidden");


})
document.querySelector(".h-bon").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.add("hidden");
    document.querySelector(".m_Transfer-money").classList.add("hidden");
    document.querySelector(".m_get-money").classList.remove("hidden");
    document.querySelector(".m_pay_bill").classList.add("hidden");
    document.querySelector(".m_add-money").classList.add("hidden");
    document.querySelector(".ggg").classList.add("hidden");


})
document.querySelector(".h-pay-bill").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.add("hidden");
    document.querySelector(".m_Transfer-money").classList.add("hidden");
    document.querySelector(".m_get-money").classList.add("hidden");
    document.querySelector(".m_pay_bill").classList.remove("hidden");
    document.querySelector(".m_add-money").classList.add("hidden");
     document.querySelector(".ggg").classList.add("hidden");

})


document.querySelector(".h-tran").addEventListener("click", function(){
    
    document.querySelector(".m_Cashout").classList.add("hidden");
    document.querySelector(".m_Transfer-money").classList.add("hidden");
    document.querySelector(".m_get-money").classList.add("hidden");
    document.querySelector(".m_pay_bill").classList.add("hidden");
    document.querySelector(".m_add-money").classList.add("hidden");
    document.querySelector(".ggg").classList.remove("hidden");


})








