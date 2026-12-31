const hd=document.querySelector("#heading")

hd.classList.add("red-text")


const p=document.createElement("p")
p.textContent = "This is Paragraph added by js"
document.body.appendChild(p)

const div=document.getElementById("div")
div.style.backgroundColor = "blue"