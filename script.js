// Step 1: Find our HTML elements and give them a name we can use.
const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// This is our complete "addTask" function.
function addTask() {
    if (inputBox.value === '') {
        alert("You must write something!");
    } else {
        // We create a new list item and put the text inside.
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);

        // This is the new part we need to add back!
        // We create a "span" for the "x" icon.
        let span = document.createElement("span");
        // We give the span the special "x" character.
        span.innerHTML = "\u00d7";
        // We add the "x" icon to our new list item.
        li.appendChild(span);
    }
    // We clear the input box.
    inputBox.value = "";
    
    // We will add the save and show functions here later.
}

// This is the event listener that listens for clicks on our list.
listContainer.addEventListener("click", function(e) {
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
    } else if (e.target.tagName === "SPAN") {
        e.target.parentElement.remove();
    }
}, false);

// This function saves our list to the browser's memory.
function saveData() {
    // We tell the browser to "set" or save an item in its memory.
    // We give it a name "data" and the value will be all the HTML inside our list container.
    localStorage.setItem("data", listContainer.innerHTML);
}

// This function loads the list when the page first opens.
function showList() {
    // We get the saved data with the name "data" from the browser's memory.
    // We then put that saved HTML back into our list container.
    listContainer.innerHTML = localStorage.getItem("data");
}

// We call the "showList" function right away when the page first loads.
showList();
