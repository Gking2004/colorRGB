// Attendere che il documento sia completamente caricato prima di eseguire lo script
$(document).ready(function () {

    // Funzione per cambiare il colore in base ai valori degli input
    function cambiaColore() {
        // Ottenere i valori degli input per rosso, verde e blu
        var rosso = $('#red').val();
        var verde = $('#green').val();
        var blu = $('#blue').val();

        // Creare una stringa RGB con i valori ottenuti
        var rgb = 'rgb(' + rosso + ',' + verde + ',' + blu + ')';

        // Aggiornare il testo nell'elemento con id "coloreRGB"
        $('#coloreRGB h3').text('Colore RGB: ' + rgb);

        // Applicare il colore di sfondo al corpo della pagina
        $('body').css('background-color', rgb);
    }

    // Aggiornare il colore quando cambiano i valori degli input
    $('#red, #green, #blue').on('input', function () {
        cambiaColore();
    });

    // Chiamare la funzione cambiaColore() inizialmente per impostare il colore iniziale
    cambiaColore();
});
