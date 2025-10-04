const newLien = document.getElementById("lienWiki");//selectionne l'id lienWiki qui est dans le html
newLien.href="https://fr.wikipedia.org/wiki/Wikip%C3%A9dia:Accueil_principal";

function fonctionOuiNon(){

    const texte = document.getElementById("texte1"); //on crée une constante, cette constante devient texte1 et elle sera modifié par la fonction

    if (texte.value==="Oui" || texte.value==="Non")
    {
        //Bah on fait rien, tout est nickel
    }
    else
    {
        texte.value="il faut mettre Oui ou Non (respecter maj min !)";
        //on avertie au lecteur se qu'il faut écrire dans la zone de texte
    }
}

bp1.addEventListener("click", fonctionOuiNon); //quand on clique sur le button dont l'id est bp1 cela applique la fonction OuiNon

const c1 = document.getElementById("choix1"); //c1 correspond à choix1
const c2 = document.getElementById("choix2");
const c3 = document.getElementById("choix3");

c1.nextSibling.nodeValue = "HP"; //modifie la valeur du contenu juste après c1 donc ce qui correspond au texte Choix N°1
c2.nextSibling.nodeValue = "Casque";
c3.nextSibling.nodeValue = "Bluetooth";

// Sélection des radios
const radios = document.querySelectorAll('input[name="choix"]');

// Référence à l'input range
const range = document.getElementById("range1");

// Fonction pour mettre le type de son après "volume"
function modifierVolume() {
    
    // ici le this pointe sur l'élément qui vient de subir l'événement donc button, 
    // on récupère la valeur à côté du bouton choisi et la met dans une constante
    const texteChoix = this.nextSibling.nodeValue.trim();//trim sert à retirer les espaces avant/arrière
    // Insère la valeur obtenue à côté du range
    range.nextSibling.nodeValue = "Volume " + texteChoix;
    // Montre au codeur si c'est un succès pour toutes les possibilités ou si il y a une erreur
    if (this.value == "valeur1") 
    {
        console.log("Tu as choisi HP");
    } 
    else if (this.value == "valeur2") 
    {
        console.log("Tu as choisi Casque");
    } 
    else if (this.value == "valeur3") 
    {
        console.log("Tu as choisi Bluetooth");
    }
}

// quand on appuie sur l'un des bouton "radio" cela lance la fonction modifierVolume
radios.forEach(function(radio) {
    radio.addEventListener("change", modifierVolume);
});

// Récupérer l'élément range

// Définir dynamiquement min, max et valeur initiale
range.min = 0;
range.max = 100;
range.value = 0; // valeur de départ
console.log("le volume max est de 100")

// Créer un élément <p> pour afficher la valeur
const valueDisplay = document.createElement("p");
valueDisplay.textContent = range.value;

// Insérer <p> juste après le label
range.parentNode.appendChild(valueDisplay);

// Quand on touche au range (volume) appel de la fonction
range.addEventListener("input", function () {
    valueDisplay.textContent = this.value;
});

//change le texte de base par "Mute"
document.querySelector("label[for='case']").textContent = "Mute";

//récupère la case à cocher
const checkbox = document.getElementById("case");
//EventListener qui mute la barre de volume si la case mute est coché
checkbox.addEventListener("change", function () {
    // Si coché, on mute → désactive le range
    if (this.checked) {
        range.disabled = true;
    } else {
        range.disabled = false;
    }
});

/*
J'ai fais une version différente parce que appendChild fait en sorte de créer qqch
en dessous du parent selectionné, ici ça serai image mais le problème c'est que img ne peut
pas être considéré comme étant un parent, donc à la place on utilise insertBefore et le parent est hr
*/
const nouvelleImage = document.createElement("img");
nouvelleImage.src = "https://upload.wikimedia.org/wikipedia/commons/b/bd/UPHF_logo.svg";
nouvelleImage.width = 200;
nouvelleImage.alt = "Logo UPHF";

// Sélectionner la balise <hr>
const hr = document.querySelector("hr");

// faire de h1 un parent
const parent = hr.parentNode;

// Insérer l'image avant le <hr>
parent.insertBefore(nouvelleImage, hr);

// Récupère tous les <h1>
const titres = document.querySelectorAll("h1");

titres.forEach(titre => {
    // Créer un bouton ▼
    const bouton = document.createElement("button");
    bouton.textContent = "▼";
    bouton.style.marginLeft = "10px";

    // Insérer le bouton juste après le <h1>
    titre.insertAdjacentElement("afterend", bouton);

    // Trouver tous les éléments entre le <h1> et le <hr> suivant
    let contenu = [];
    let element = bouton.nextElementSibling;

    while (element && element.tagName !== "HR") {
        contenu.push(element);
        element = element.nextElementSibling;
    }

    // Masquer ce contenu au départ
    contenu.forEach(el => el.style.display = "none");

    // Toggle sur clic du bouton
    let visible = false;
    bouton.addEventListener("click", () => {
        visible = !visible;
        contenu.forEach(el => {
            el.style.display = visible ? "block" : "none";
        });
        bouton.textContent = visible ? "▲" : "▼";
    });
});

const inputDate = document.getElementById("date");

inputDate.addEventListener("change", function() {
    const annee = this.value.split("-")[0];
    console.log("Année choisie :", annee);
});

const progress = document.getElementById("file");
const meter = document.getElementById("espace_dispo");

progress.value = 0;
meter.value = 0;

const maxProgress = progress.max; // 100
const maxMeter = 1; // meter value max est 1 (par défaut)

const step = 0.05; // 5% = 0.05 pour le meter

const intervalId = setInterval(() => {
  // Incrémenter progress
  if (progress.value < maxProgress) {
    progress.value += 5; // +5 chaque seconde
  }

  // Incrémenter meter
  if (meter.value < maxMeter) {
    meter.value += step;
  }

  // Si les deux ont atteint leur max, arrêter le timer
  if (progress.value >= maxProgress && meter.value >= maxMeter) {
    clearInterval(intervalId);
  }
}, 1000); // toutes les 1000 ms (1 seconde)