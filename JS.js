const submitBtn = document.getElementById("submit");
const children = document.getElementByName("children")

function submission(event) {
    event.preventDefault();
    console.log("Submitted");
}

function childrenOptionChange(event) {
    
}

for (let childrenOption of children) {
    childrenOption.addEventListener("change", childrenOptionChange);
}

submitBtn.addEventListener("click", submission);