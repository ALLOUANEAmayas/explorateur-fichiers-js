// ------- VARIABLES GLOBALES

let fileItems;           // Tous les éléments <li> de la liste
let selectedCount;       // Le paragraphe qui affiche le nombre de sélections


// ------- FONCTIONS

function onClickItem(event)
{
    /*
     * event.currentTarget représente la balise qui a déclenché l'évènement
     * sur lequel on a installé le gestionnaire d'évènement de clic.
     */

    // 1- Récupération du fichier (le <li>) qui a déclenché l'évènement
    const clickedItem = event.currentTarget;
    
    // 2- Activation ou désactivation de la classe CSS de sélection
    clickedItem.classList.toggle("selected");
    
    // 3- Recherche de tous les éléments sélectionnés
    const selectedItems = document.querySelectorAll(".file-list li.selected");
    
    // 4- Mise à jour du message indiquant le nombre de fichiers sélectionnés
    updateSelectionCount(selectedItems.length);
}

/**
 * Met à jour le texte affichant le nombre d'éléments sélectionnés
 */
function updateSelectionCount(count) {
    if (count === 0) {
        selectedCount.textContent = "Aucune sélection";
    } else if (count === 1) {
        selectedCount.textContent = "1 fichier sélectionné";
    } else {
        selectedCount.textContent = `${count} fichiers sélectionnés`;
    }
}


// ------- CODE PRINCIPAL -------

function init() {
    // 1- Recherche de tous les <li> de la liste de fichiers
    fileItems = document.querySelectorAll(".file-list li");
    
    // 2- Recherche du paragraphe <p> affichant le nombre d'éléments sélectionnés
    selectedCount = document.querySelector(".selected-count");
    
    // 3- Boucle sur la liste de fichiers pour installer un gestionnaire d'évènement de clic
    fileItems.forEach(function(item) {
        item.addEventListener("click", onClickItem);
    });
    
    console.log("Explorateur de fichiers initialisé !");
}

// Attendre que le DOM soit chargé
document.addEventListener("DOMContentLoaded", init);