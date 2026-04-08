let operation;
let a=0;
let b=0;
let inputNumbers=0;

function type(){
  for(let i=0;i<=9;i++){
   document.getElementById(i).addEventListener("click", ()=>{
    if(document.getElementById("input").textContent == "0"){
      document.getElementById("input").textContent = "";
    }
    document.getElementById("input").textContent += document.getElementById(i).textContent;
    inputNumbers += document.getElementById(i).textContent;
   })
  }
  document.getElementById("add").addEventListener("click",()=>{
    document.getElementById("input").textContent += "+";
    setA();
    operation="+";
  })
  document.getElementById("sub").addEventListener("click",()=>{
    document.getElementById("input").textContent += "-";
    setA();
    operation="-";
  })
  document.getElementById("divide").addEventListener("click",()=>{
    document.getElementById("input").textContent += "÷";
    setA();
    operation="/";
  })
  document.getElementById("multi").addEventListener("click",()=>{
    document.getElementById("input").textContent += "·";
    setA();
    operation="*";
  })
  document.getElementById("equals").addEventListener("click",()=>{
    setB();
    calculate(operation);
  })
  document.getElementById("less-than").addEventListener("click",()=>{
    erase();
  })
}
type();
function setA(){
  a = inputNumbers;
  inputNumbers=0;
}
function setB(){
  b = inputNumbers;
  inputNumbers=0;
}
function erase(){
  document.getElementById("input").textContent = "0";
  inputNumbers=0;
  a=0;
  b=0;
}
function calculate(o){
  if(o=="+"){
    document.getElementById("input").textContent = parseInt(a)+parseInt(b);
  } else if(o=="-"){
    document.getElementById("input").textContent = parseInt(a)-parseInt(b);
  } else if(o=="*"){
    document.getElementById("input").textContent = parseInt(a)*parseInt(b);
  } else if(o=="/"){
    document.getElementById("input").textContent = parseInt(a)/parseInt(b);
  }
  
}
