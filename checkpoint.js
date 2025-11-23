// Inverser une chaîne de caractères 

function inverserChaine(str) {
    return str.split("").reverse().join("");
}

// Compter les caractères 

function compterCaracteres(str) {
    return str.length;
}


// Mettre en majuscule la première lettre de chaque mot

function majPremiereLettre(phrase) {
    return phrase
        .split(" ")
        .map(mot => mot.charAt(0).toUpperCase() + mot.slice(1))
        .join(" ");
}




// Fonctions de tableau Trouver le max 

function trouverMax(tab) {
    return Math.max(...tab);
}

// Trouver le min 

function trouverMin(tab) {
    return Math.min(...tab);
}


// Somme des éléments d’un tableau

function sommeTableau(tab) {
    let somme = 0;
    for (let i = 0; i < tab.length; i++) {
        somme += tab[i];
    }
    return somme;
}


// Filtrer un tableau selon une condition



function filtrerTableau(tab, condition) {
    return tab.filter(condition);
}





// Fonctions mathématiques Factorielle

function factorielle(n) {
    let resultat = 1;
    for (let i = 1; i <= n; i++) {
        resultat *= i;
    }
    return resultat;
}


// Vérifier si un nombre est premier

function estPremier(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}



// Suite de Fibonacci (n termes)

function fibonacci(n) {
    let suite = [0, 1];

    for (let i = 2; i < n; i++) {
        suite.push(suite[i - 1] + suite[i - 2]);
    }

    return suite.slice(0, n);
}



