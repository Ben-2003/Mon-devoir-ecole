var comptClic = 0;                                         //on declare la variable on initialise

var elementSpan= document.getElementById("nbclic");          //var elementSpan et qui va recuperer la, 


function nbclic() {

    comptClic++;                                             //on encrimente la variable

    elementSpan.textContent = comptClic;                        // On change la valeur de 
   
}






function calmoyenne() {
    var note1 = document.getElementById("note1").value;
    var note2 = document.getElementById("note2").value;
    var note3 = document.getElementById("note3").value;
    var moyenne= document.getElementById("moyenne");


    var result = (parseFloat(note) + parseFloat(note3) + parseFloat(note3)) / 3;

    console.log(note1, note2, note3);


    calmoyenne();
}

