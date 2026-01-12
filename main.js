// Scrivi un programma che simuli un distributore di bevande e che rispetti i seguenti passaggi:
// l'utente deve poter inserire un numero (ipotizziamo che l'utente possa inserire SOLO numeri)
// in console dev’essere stampato il messaggio del distributore
// se inserisce 1, seleziona acqua e quindi stampare in console: “È stata selezionata l'acqua”
// se inserisce 2, seleziona coca cola e quindi stampare in console: “È stata selezionata coca cola”
// se inserisce 3, seleziona birra e quindi stampare in console: “È stata selezionata birra”
// se inserisce qualcosa di diverso, il programma dovra’ riproporre automaticamente la domanda di partenza

// Extra: correggere l'esercizio facendo in modo che l'utente non sia obbligato ad inserire solo numeri ma possa scrivere ciò che vuole. Nel caso il dato inserito non sia una scelta accettabile il programma dovrà rifiutare la risposta e riproporre automaticamente la domanda di partenza.

// let choice = Number(prompt('Inserisci la tua scelta: '));

// while(isNaN(choice) || choice < 1 || choice > 3){
//     choice = Number(prompt('Inserisci la tua scelta: '));
// }

// switch(choice){
//     case 1:
//         console.log(`È stata selezionata l'acqua`);
//         break;
//     case 2:
//         console.log(`È stata selezionata coca cola`);
//         break;
//     case 3:
//         console.log(`È stata selezionata birra`);
//         break;
// }

let choice;
let check = false;

do {
    choice = prompt('Inserisci la tua scelta: ');
    choice = choice.toLocaleLowerCase();    //Mi assicuro che la scelta sia in minuscolo per il confronto

    if(choice == '1' || choice == 'acqua' || choice == '2' || choice == 'coca cola' || choice == '3' || choice == 'birra'){
        check = true;
    }
}while(check==false)

switch(choice){
    case '1' :
    case 'acqua':
        console.log(`È stata selezionata l'acqua`);
        break;
    case '2' :
    case 'coca cola':
        console.log(`È stata selezionata coca cola`);
        break;
    case '3' :
    case 'birra':
        console.log(`È stata selezionata birra`);
        break;
}