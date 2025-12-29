let checkBoxWithLabelContainer = document.getElementById("checkBoxWithLabelContainer");





let inputElement = document.createElement("input");
inputElement.type = "checkbox";
inputElement.id = "checkbox";
inputElement.classList.add("input-checkbox");
checkBoxWithLabelContainer.appendChild(inputElement);

let labelElement = document.createElement("label");
labelElement.id = "checkboxLabel";
labelElement.classList.add("ml-2");
labelElement.textContent = "I am a label";
labelElement.setAttribute("for", "checkbox");
checkBoxWithLabelContainer.appendChild(labelElement);


function toggleStrikeThrough() {
    if (inputElement.checked) {
        labelElement.style.textDecoration = "line-through";
    } else {
        labelElement.style.textDecoration = "none";
    }
}

inputElement.addEventListener("change", toggleStrikeThrough);

// Ensure label click also toggles the checkbox and applies strikethrough
labelElement.addEventListener("click", (event) => {
    event.preventDefault(); // Prevent default label behavior
    inputElement.checked = !inputElement.checked; // Toggle checkbox state
    toggleStrikeThrough(); // Update strikethrough effect
});