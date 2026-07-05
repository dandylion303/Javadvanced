//1
// CREA UNA FUNZIONE CHE CONTROLLI DUE NUMERI INTERI.
//  RITORNA TRUE SE UNO DEI DUE E' 50 O SE LA SOMMA DEI DUE E' 50"

function luckyNumber50(num1, num2) {
    if (num1 === 50 || num2 === 50 || num1 + num2 === 50) {
        return true
    }

    else { return false }
}

console.log(luckyNumber50(40, 10))



//2
/* CREA UNA FUNZIONE CHE RIMUOVA UN CARATTERE DA UNA SPECIFICA POSIZIONE AD UNA STRINGA
PASSA LA STRINGA E LA POSIZIONE COME PARAMETRI 
E RITORNA LA STRINGA MODIFICATA   */

function removeChar(text, pos) {
    return text.slice(0, pos) + text.slice(pos + 1)
}

console.log(removeChar("miao", 2))



//3
/*CONTROLLA CHE DUE NUMERI SIANO COMPRESI TRA 40 e 60 OPPURE TRA 70 e 100.
RITORNA TRUE SE LO FANNO, ALTRIMENTI RITORNA FALSE*/
function checkRange(num1, num2) {
    return (num1 >= 40 && num1 <= 60) && (num2 >= 40 && num2 <= 60) || (num1 >= 70 && num1 <= 100) && (num2 >= 70 && num2 <= 100)
}

console.log(checkRange(40, 71))



//4
/*CREA UNA FUNZIONA CHE ACCETTI IL NOME DI UNA CITTA' COME PARAMETRO E RITORNI IL NOME STESSO SE
INIZIA CON LOS O NEW, ALTRIMENTI RITORNI FALSE*/
function cityName(name) {
    return name.startsWith("los") || name.startsWith("new")
        ? name : false

}
console.log(cityName("los angeles"))
console.log(cityName("newark"))
console.log(cityName("Berkeley"))



//5
/*UNA FUNZIONE CHE CALCOLI E RITORNI LA SOMMA DI TUTTI GLI ELEMENTI DI UN ARRAY.
L'ARRAY DEVE ESSERE PASSATO COME PARAMETRO*/

function sum(numbers) {
    let total = 0
    for (const n of numbers) {
        total += n
    }
    return total
}

console.log(sum([1, 2, 3, 4, 5]))



//6
/*UNA FUNZIONA CHE CONTROLLI CHE UN ARRAY NON CONTENGA I NUMERI 1 E 3.
SE NON LI CONTIENE RITORNA TRUE, ALTRIMENTI FALSE*/

function checkNum(numbers) {
    return !numbers.includes(1) && !numbers.includes(3)
}

console.log(checkNum([1, 2, 3, 4, 5, 6]))
console.log(checkNum([2, 3, 4, 5, 6]))
console.log(checkNum([1, 2, 4, 5, 6]))
console.log(checkNum([2, 4, 5, 6]))



//7
/*TROVA IL TIPO DI ANGOLO PASSANDO I GRADI COME PARAMETRO:
- meno di 90° : angolo acuto
- uguale a 90° : angolo retto
- tra 90° e 180°: ottuso
- uguale a 180° : piatto*/

function checkDeg(deg) {
    if (deg < 90) {
        return "angolo acuto"
    }

    else if (deg === 90) {
        return "angolo retto"
    }

    else if (deg > 90 && deg < 180) {
        return "angolo ottuso"
    }

    else if (deg === 180) {
        return "angolo piatto"
    }

    else { return "non definito" }
}

console.log(checkDeg(90))



//8
//CREA UNA FUNZIONE CHE CREI UN ACRONIMO A PARTIRE DA UNA FRASE
function acronym(text) {
    const words = text.split(" ")
    let risultato = ""
    for (const word of words) {
        risultato += word[0]
    }
    return risultato
}

console.log(acronym("problem in chair, not in computer"));

//EXTRA 1
/*1. Partendo da una stringa (passata come parametro), 
ritorna il carattere più usato nella stringa stessa.*/

function mostFrequentChar(text) {
    let count = {}

    for (let char of text) {
        if (count[char]) {
            count[char] = count[char] + 1
        }
        else {
            count[char] = 1
        }
    }
    return count
}

console.log(mostFrequentChar("gatto"))

//EXTRA 2
/* Controlla che due stringhe passate come parametri siano gli anagrammi l’una dell’altra. 
Ignora punteggiatura e spazi e ricordate di rendere la stringa tutta in minuscolo. 
Se le due parole sono anagrammi, ritorna `true`, altrimenti ritorna `false`. */
function areAnagrams(text1, text2) {
    if (text1.length !== text2.length) {
        return false
    }

    else if (text1.split("").sort().join("") === text2.split("").sort().join("")) {
        return true
    }

    else { return false }
}

console.log(areAnagrams("remo", "more"))

//EXTRA 3
/*Partendo da una lista di possibili anagrammi e da una parola (entrambi passati come parametri), 
ritorna un nuovo array contenente tutti gli anagrammi corretti della parola data. 

Per esempio, partendo da “cartine” e [”carenti”, “incerta”, “espatrio”], 
il valore ritornato deve essere [”carenti”, “incerta”]. */

function areAnagrams2(text1, text2) {
    let possibleWords = []
    for (let word of text2) {
        if (text1.split("").sort().join("") === word.split("").sort().join("")) {
            possibleWords.push(word)
        }

    }
    return possibleWords
}

console.log(areAnagrams2("cartine", ["carenti", "incerta", "espatrio"]))


//EXTRA 4
/* Partendo da una stringa passata come parametro, 
ritorna `true` se la stringa è palindroma o `false` se non lo è. */

function isPalindrome(text) {
    const reversedText = text.split("").reverse().join("")
    if (text !== reversedText) {
        return false
    }

    else {
        return true
    }
}

console.log(isPalindrome("radar"))


//EXTRA 5
/* Partendo da un numero intero (dai parametri) 
ritorna un numero che contenga le stesse cifre, ma in ordine contrario. 
Es. 189 ⇒ 981 */
function reverseNum(num) {
    const stringNum = num.toString()
    const newNumber = stringNum.split("").reverse().join("")

    return parseInt(newNumber)

}

console.log(reverseNum(1895))

//EXTRA 6
//Scrivi una funzione che accetti un numero positivo X come parametro. 
// La funzione dovrebbe stampare a console una “scala” creata con il carattere “#” e avente X scalini.

function hashify(num) {
    for (let i = 1; i <= num; i++) {
        const hash = "#".repeat(i)
        console.log(hash)

    }
}

hashify(4)

//EXTRA 7
/* Crea una funzione che, data una stringa come parametro, ritorni la stessa stringa, ma al contrario. 
Es. “Ciao” ****⇒ “oaiC”
 */

function reversed(text){
    return text.split("").reverse().join("");
}

reversed("ciao")