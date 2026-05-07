const container= document.querySelector(".main");

const hone=document.createElement("h1");
hone.classList.add("hone");
hone.textContent="Hello World";
container.appendChild(hone);


function formatNumber(num) {
  return num.toFixed(2);
}

formatNumber(2);