/* TODO : Gestion d'erreur, formulaire vide, cookies */
let errorMessage = "";

try {

    window.addEventListener("DOMContentLoaded", (event) => {

        const form = document.getElementById("addItemForm");

        if (form) {

            form.addEventListener("submit", function(event) {
                event.preventDefault();

                const itemName = document.getElementById("itemName").value;
                const itemQuantity = document.getElementById("itemQuantity").value;

                if (itemName == "" || itemQuantity == "") {
                    errorMessage = "Veuillez remplir tous les champs du formulaire.";
                    displayError(errorMessage);
                    return;

                } else {
                    
                    let newItem = document.createElement("li");
                    newItem.innerHTML = `<input type="checkbox" class="itemCheckbox" id="${itemName.toLowerCase().replace(" ", "_")}" onchange="greyOut()"> <span class="itemsName">${itemName}</span> <span class="itemsQuantity">${itemQuantity}</span>`;
                    document.getElementById("itemList").appendChild(newItem);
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