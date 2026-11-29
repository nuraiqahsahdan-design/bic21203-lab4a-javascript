// select html elements
const generateBtn = document.getElementById("generateBtn");
const numberList = document.getElementById("numberList");

// create a function
function generateNumbers() {

    // clear existing list items
    numberList.textContent = "";

    // for loop
    for (let i = 1; i <= 5; i++) {

        // create new list item
        const listItem = document.createElement("li");

        // set text
        listItem.textContent = "The number is " + i;

        // add list item to ordered list
        numberList.appendChild(listItem);
    }
}

// add click event listener
generateBtn.addEventListener("click", generateNumbers);
