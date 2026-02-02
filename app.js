let name = prompt(" What is your name?");

if (name === null) {
    name = "Anonymous Wizard";
}else if (name.trim() === ""){
    name = "Nameless Wonder";
}else{
    name = name.trim();
}

const nameSpan = document.getElementById("studentName");
nameSpan.innerText = name;

let luckyInput = prompt("Pick a lucky number (0-100)");
let luckyNumber = parseInt(luckyInput);

function fixLucky(lucky){
    if (isNaN(lucky)){
        return  "You Don't have a lucky number!"
    }else{
        return  lucky.toString();
    }
}

let luckyOutput = fixLucky(luckyNumber);

const luckyNumberSpan = document.getElementById("luckyNumber");
luckyNumberSpan.innerText = luckyOutput;

const facts = [name, luckyOutput];

//new chud on the way
const ulElement = document.createElement("ul");
ulElement.innerHTML = "Facts"

// const liElement0 = document.createElement("li");
// liElement0.innerText = name;
// const liElement1 = document.createElement("li");
// liElement1.innerText = luckyOutput;
// ulElement.appendChild(liElement0);
// liElement1.appendChild(liElement1);
// or
for(const fact of facts){
    const liElement = document.createElement("li");
    liElement.innerText = fact.toString();
    ulElement.appendChild(liElement);
}



// parent (acquired by id-ing the body tag)
const body = document.getElementById("content")
// last chud (acquired by id-ing the script tag) (reference chud)
const my_script = document.getElementById("my_script");

body.insertBefore(ulElement, my_script);