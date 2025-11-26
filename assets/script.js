$(function () {

    $('#btnColor').click(function () {

        $("#miLista li").css("color", "blue");


        $("#miLista").append(`<li class="list-group-item">Estudiar JQuery</li>`);
    })
});

$(function () {

    $("#btnToggle").click(function () {

        // si la lista está visible
        if ($("#miLista").is(":visible")) {
            $("#miLista").hide();               // la ocultamos
            $("#btnToggle").text("Mostrar lista");  // cambiamos el texto del botón
        } else {
            $("#miLista").show();               // la mostramos
            $("#btnToggle").text("Ocultar lista");  // texto original
        }

    });

});

$(function () {

    $("#agregarBtn").click(function () {
        const texto = $("#nuevaTarea").val().trim();

        if (texto === "") return; // si está vacío, no hace nada

        $("#miLista").append(`<li class="list-group-item">${texto}</li>`);
        $("#nuevaTarea").val(""); // limpiar el input
    });

});