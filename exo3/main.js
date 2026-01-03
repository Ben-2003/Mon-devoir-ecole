function verifierAge () {
    let age = parseFloat(document.getElementById('age').value);
    let message = "" ;


    if (age >= 1 && age <=6) {
        message = "Vous etes un jeune enfant.";
    }else if (age >= 7 && age <= 11) {
        message = " Vous etes un enfant qui aztteint l'age de naissance"; 
    }else if (age >= 12 && age <= 17) {
        message = "Vous etes un adolescent.";
    }else if (age >= 18 && age <= 120) {
        message = "Vous etes adulte.";
    }else {
        message = "Age invalide;"
    }


    document.getElementById("commentaire").textContent = message;
}