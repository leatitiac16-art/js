/* Exercice 1 : Variables et Opérations de Base */

//let name = "Leatitia";
//let age = 43;
//let greeting = "Je m'appelle" + name +  "et j'ai" + age + "ans.";
//console.log(greeting);
//Alternative avec les template literals...........
//console.log(`Je m'appelle ${name} et j'ai ${age} ans.`);

/* FIN Exercice 1 */

/* Exercice 2 : Manipulation de Variables */

//let score = 0;
//score += 5;
//console.log(score);

/* FIN Exercice 2 */

/* Exercice 3 : Corrections d'Erreurs Courantes */

//let prix = 12;
//let devise = "€";
//console.log(`Le prix est de ${prix} ${devise}.`);

/* FIN Exercice 3 */

/* Exercice 4 : Pratique Supplémentaire */

//let estConnecte = "true/false";
//let message = "Utilisateur connecté";
//console.log(estConnecte + message);
//CORRECTION:
//let estConnecte = true; // ou false
//let message = "Utilisateur connecté : ";
//console.log(message + estConnecte);

/* FIN Exercice 4 */

/* Exercice 5 : Diverses Pratiques de Variables */

//let a = 10;
//let b = 4;
//let somme = a + b;
//console.log(somme);
//let difference = a - b;
//console.log(difference);
//let produit = a * b;
//console.log(produit);
//let quotient = a / b;
//console.log(quotient);

/* FIN Exercice 5 */

/* Exercice 6 : Corrections et Pratiques Avancées */

//let nom = "Dupont"; 
//let ville = "Paris";    
//let adresse = "habite à ";
//console.log(`${nom} ${adresse} ${ville}.`); 
//CORRECTION: 
//console.log(`${nom} habite à ${ville}.`);

/* FIN Exercice 6 */

/* Exercice 7 : Pratique Finale avec Variables */

//let compteur = 1;
//compteur += 1;
//compteur += 1;
//compteur += 1;
//console.log(compteur);

/* FIN Exercice 7 */

/* Exercice 8 : Pratique avec Tableaux et Variables */

//let couleur1 = "rouge"; 
//let couleur2 = "bleu";
//let couleur3 = "rouge" + "bleu";
//console.log(`Les couleurs sont : ${couleur1}, ${couleur2}, et ${couleur3}.`);
//CORRECTION:
//let couleurs = ["rouge", "bleu", "vert"];
//console.log(`Première couleur : ${couleurs[0]}`);
//console.log(`Troisième couleur : ${couleurs[2]}`);

/* FIN Exercice 8 */

/* Exercice 9 : Pratique avec Fonctions et Variables */

//function moi() {
//  let nom = "Leatitia";
//  let age = 25;
//  console.log(`Nom: ${nom}, ${age} ans.`);
//}

//moi();  // Appel de la fonction
/* FIN Exercice 9 */

/* Exercice 10 : Pratique Complète avec Variables */
//function presentation() {
  //let prenom = "Leatitia";
  //let nom = "Mari";
  //let age = 43;
  //let ville = "Paris";
  //console.log(`Bonjour, je suis ${prenom} ${nom}, j'ai ${age} ans et j'habite à ${ville}.`);
//}
  //presentation();  // Appel de la fonction
/* FIN Exercice 10 */

/* Exercice 11 : Pratique Avancée avec Variables */

//let joursSemaine = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
//console.log(`Premier jour : ${joursSemaine[0]}`);
//console.log(`Dernier jour : ${joursSemaine[6]}`);
//**AMELIORATION**
//let joursSemaine = ["lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi", "dimanche"];
//console.log(`Premier jour : ${joursSemaine[0]}`);
//console.log(`Dernier jour : ${joursSemaine[joursSemaine.length - 1]}`);
//**OU**
//Méthode 1 : .at(-1) (moderne, très pratique)
//javascriptconsole.log(`Dernier jour : ${joursSemaine.at(-1)}`);
//Les indices négatifs comptent depuis la fin : -1 = dernier, -2 = avant-dernier, etc.

/* FIN Exercice 11 */

