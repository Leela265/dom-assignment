let head=document.getElementById("htag");
head.textContent="Welcome to the DOM World";
let paras=document.getElementsByTagName("p");
for(let i=0;i<paras.length;i++){
    paras.style.color="blue";
}
let box=document.querySelector(".divtag");
box.style.backgroundColor="yellow";