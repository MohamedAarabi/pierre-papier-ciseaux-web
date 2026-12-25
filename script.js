// Le tableau qui contient les trois choix possibles
let choix = ["pierre", "papier", "ciseaux"];

// Cette fonction est appelée quand on clique sur un bouton
function jouer(choixJoueur) {

  // L'ordinateur choisit au hasard un nombre : 0, 1 ou 2
  let indice = Math.floor(Math.random() * 3);
  let choixOrdi = choix[indice];

  // Le message qui dira qui a gagné
  let message;

  // Cas 1 : même choix -> égalité
  if (choixJoueur === choixOrdi) {
    message = "Égalité !";
  }
  // Cas 2 : les possibilités où le joueur GAGNE
  else if (choixJoueur === "pierre" && choixOrdi === "ciseaux") {
    message = "Vous avez gagné ! La pierre casse les ciseaux.";
  }
  else if (choixJoueur === "papier" && choixOrdi === "pierre") {
    message = "Vous avez gagné ! Le papier enveloppe la pierre.";
  }
  else if (choixJoueur === "ciseaux" && choixOrdi === "papier") {
    message = "Vous avez gagné ! Les ciseaux coupent le papier.";
  }
  // Cas 3 : tout le reste -> le joueur PERD
  else {
    message = "Vous avez perdu...";
  }

  // Affichage dans la console
  console.log("Vous avez choisi : " + choixJoueur);
  console.log("L'ordinateur a choisi : " + choixOrdi);
  console.log(message);
  console.log("----------------------");

  // Affichage sur la page (dans les 3 champs du HTML)
  document.getElementById("vous").value = choixJoueur;
  document.getElementById("ordi").value = choixOrdi;
  document.getElementById("resultat").value = message;
}