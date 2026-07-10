/* TODO : Gestion d'erreur, formulaire vide, cookies */
let errorMessage = "";

try {

    window.addEventListener("DOMContentLoaded", (event) => {

        loadElements(); // Chargement des éléments de la liste de course

        const form = document.getElementById("addItemForm");

        if (form) {

            form.addEventListener("submit", function(event) {
                event.preventDefault();

                const itemName = document.getElementById("itemName").value;
                const itemQuantity = document.getElementById("itemQuantity").value;

                if (itemName == "") {
                    errorMessage = "Veuillez renseigner le nom de l'article.";
                    displayError(errorMessage);
                    return;

                } else {
                    
                    hideError(); // Masquer le message d'erreur si le formulaire est rempli correctement
                    let newItem = document.createElement("li");
                    newItem.innerHTML = `<input type="checkbox" class="itemCheckbox" id="${itemName.toLowerCase().replace(" ", "_")}" onchange="greyOut(); saveElements();"> <span class="elementsName">${itemName}</span> <span class="elementsQuantity">${itemQuantity ? itemQuantity : "N/A"}</span>`;
                    document.getElementById("itemList").appendChild(newItem);
                    saveElements(); // Sauvegarde des éléments dans le localStorage
                    form.reset();
                }
            });

        } else {

            // Renvoi d'une erreur sur le formulaire
            errorMessage = "Une erreur est survenue lors de la soumission du formulaire. Veuillez réessayer.";
            throw new Error(errorMessage);
        }

    });

} catch (error) {

    if (empty(errorMessage)) {
        errorMessage = "Une erreur innatendue s'est produite.";
    }
    displayError(errorMessage);

}


function clearList() {

    try {

        const itemList = document.getElementById("itemList");
        itemList.innerHTML = "";
        saveElements(); // Sauvegarde la suppression dans le localStorage

    } catch (error) {

        errorMessage = "Une erreur est survenue lors de la suppression de la liste. Veuillez réessayer.";
        displayError(errorMessage);
    }

}

function greyOut() {

    const checkboxes = document.querySelectorAll(".itemCheckbox");
    for (const checkbox of checkboxes) {
        if (checkbox.checked) {
            /* Changer la couleur de toute la ligne */
            checkbox.parentElement.style.backgroundColor = "lightgrey";
            checkbox.parentElement.style.color = "grey";
        } else {
            checkbox.parentElement.style.backgroundColor = "white";
            checkbox.parentElement.style.color = "black";
        }
    }
}

function displayError(message) {

    const errorBanner = document.getElementById("errorBanner");
    errorBanner.textContent = message;
    errorBanner.style.display = "block";
}

function hideError() {

    const errorBanner = document.getElementById("errorBanner");
    errorBanner.style.display = "none";
}

function saveElements() {
    const elements = [];

    document.querySelectorAll("#itemList li").forEach(li => {
        elements.push({
            name: li.querySelector(".elementsName").textContent,
            quantity: li.querySelector(".elementsQuantity").textContent,
            checked: li.querySelector(".itemCheckbox").checked
        });
    });

    localStorage.setItem("shoppingList", JSON.stringify(elements));
}

function loadElements() {

    const savedElements = localStorage.getItem("shoppingList");

    if (!savedElements) return;

    const elements = JSON.parse(savedElements);

    elements.forEach(item => {
        
        let newItem = document.createElement("li");

        newItem.innerHTML = `
            <input
                type="checkbox"
                class="itemCheckbox"
                ${item.checked ? "checked" : ""}
                onchange="greyOut(); saveElements();">

            <span class="elementsName">${item.name}</span>
            <span class="elementsQuantity">${item.quantity}</span>
        `;

        document.getElementById("itemList").appendChild(newItem);
    });
}