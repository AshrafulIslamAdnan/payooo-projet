function valout(inp){
  let val =   document.querySelector(`.${inp}`).value ;
  
  return val;

}

function balance(bal){
    let balance = document.querySelector(`.${bal}`).innerText;
    return balance;
}

// function tran(name,ammount){
//   let sel = document.createElement("select");
//   sel.classList.add("max-w-11/12","mx-auto", "hidden", "flex justify-start","items-center", "gap-3", "p-2", "my-4","rounded-2xl" ,"bg-white");

//   let div1 = document.createElement("div");
//    div1.classList.add("p-4", "bg-amber-100", "rounded-full");
//    let imi = document.createElement


// }

function tran(name,ammount){
  let sele = document.createElement("section");
  sele.innerHTML = `<section class="sel max-w-11/12 mx-auto flex justify-start items-center gap-3 p-2 my-4 rounded-2xl bg-white"><div class="p-4 bg-amber-100 rounded-full" ><img class="" src="payoo-resources/assets/opt-1.png" alt=""></div><div><h1> ${name} - ${ammount} </h1><p>time-2:30</p></div></section>`

  let bo = document.querySelector(".ggg");

  bo.prepend(sele);
  
  
}