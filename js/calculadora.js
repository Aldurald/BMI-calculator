
//Inicializamos con window.onload para que cargue toda la página antes de se ejecuta Js.
window.onload = iniciar;



// En esta primera función llamamos al boton "Calcular (btnCalcular)" y le añadimos el evento "click".
function iniciar(){
    //llamamos al elemento html del botón (btnCalcular) y lo guardamos en una variable. Esta variable, por coherencia, normalmente se pone el nombre del ID del elemento al que señala. 
    let btnCalcular =document.getElementById("btnCalcular");
    btnCalcular.addEventListener("click", clickBtnCalcular); 
}

// Esta función se ejecutará cuando hagamos click en el botón. 

function clickBtnCalcular(){
    let txtPeso = document.getElementById("txtPeso");
    // añadimos propiedas para recoger el valor para despues, añadirlo a una variable ( en este caso "peso".) 
    let peso = txtPeso.value; 
    let txtAltura = document.getElementById("txtAltura");
    let altura = txtAltura.value;

    let imc = peso/(altura*altura);
    let redondeo = Math.round(imc);
    let resultado = document.getElementById("resultadoImc");


    if(resultado){
        resultado.innerHTML = `Tu IMC es ${redondeo}`;

        if(imc <= 24){
         resultado.innerHTML = ` Tu IMC es <b><span style="color: green;">${redondeo}</span></b>`;
        
        }

        else if(imc <= 29){
            resultado.innerHTML = ` Tu IMC es <b><span style="color:#fcec03;">${redondeo}</span></b>`;
        }

        else if(imc <= 34){
            resultado.innerHTML = ` Tu IMC es <b><span style="color:orange;">${redondeo}</span></b>`;
        }

        else if (imc > 35){
            resultado.innerHTML = `Tu IMC es <b><span style="color:red;">${redondeo}</span></b>`;
        }
    }


    






}