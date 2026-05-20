//arreglo global para almacenar los hobbies
const arrayHobbies = [];

function validar() {
    const usuarioValido = validarUsername();
    const passwordValida=validarPassword();
    const confirmacionValida=validarConfirmacion();
    const direccionValida=validarDireccion();
    const telefonoValido =validarTelefono();
    const urlValida = validarURL();
    const comunaValida = validarComuna();
    const aficionesValidas = validarAficiones();
  
    const valido= usuarioValido  &&  passwordValida && confirmacionValida
    && direccionValida && telefonoValido && urlValida 
    && comunaValida && aficionesValidas ;

    if (valido){
        alert ("Formulario enviado exitosamente");
    }
    return valido;
}

function validarUsername() {
    const input = document.getElementById("username");
    const div = document.getElementById("username-msg");
    const username = input.value;

    // se limpia los colores de los mensajes antes de validar
    div.classList.remove("text-danger","text-success");

    //Validando que no esté vacío
    if (username == "") {
        div.classList.add("text-danger");
        div.innerText = "Debe ingresar un nombre de usuario";
        return false;
    } else if (username.length < 5 || username.length >10) {
        div.classList.add("text-danger");
        div.innerText = "El usuario debe tener entre 5 y 10 caracteres"
        return false;
    } else if(!(username[0]>="A" && username[0] <= "Z" ||
        username[0] >="a" && username[0] <= "z")) {
        div.classList.add("text-danger");    
        div.innerText = "El usuario debe comenzar con una letra";
        return false;
    }

// verificando que los digitos estén solo al final 
let letras = true;
for (let i = 0; i < username.length; i++){
    const c = username[i];

    if (c >= "0" && c <= "9"){
        letras = false;
    } else {

        if (!(c >= "A" && c<="Z" ||c >= "a" && c<="z" )){
            div.classList.add("text-danger");
            div.innerText = "No se permiten caracteres especiales";
            return false;
        }
        if (!letras){
            div.classList.add("text-danger");
            div.innerText ="Los digitos solo pueden ir  al final";
            return false;
        }
    }
}
    
    // si pasa las validaciones muestra texto verde
div.classList.add("text-success");
div.innerText = "Usuario válido";
return true;
}




// Validando Contraseña
function validarPassword(){
    const input =document.getElementById("password");
    const div = document.getElementById("password-msg");
    const password = input.value;

    const inputUsuario = document.getElementById("username");
    const usuario = document.getElementById("username").value;

    //Limpiando textos 
    div.classList.remove("text-danger","text-success");
   
    if (password.length < 3 || password.length >6){
        div.classList.add("text-danger");
        div.innerText = "La constraseña debe contener entre 3 y 6 caracteres";
        return false;
    }
    let tieneLetra = false;
    let tieneDigito = false;

    for (let i = 0; i < password.length; i++){
        const  c = password[i];
        if (c >= "A" && c <="Z" || c >= "a" && c <="z"){
            tieneLetra = true;
        }else if (c >= "0" && c <="9") {
            tieneDigito = true;
        }
    }
    if (!tieneLetra || !tieneDigito){
        div.classList.add("text-danger");
        div.innerText = "Debe Contener al menos una letra y un dígito";
        return false;
    } 
    if(usuario !== "" && password.toLowerCase().includes(usuario.toLowerCase())){
        div.classList.add("text-danger");
        div.innerText =" La contraseña no puede contener el nombre del usuario"
        return false;

    }
    div.classList.add("text-success");
    div.innerText = "Contraseña Válida";
    return true;
}
    
//Confirmacion de contraseña
    
function validarConfirmacion(){
    
    const pass = document.getElementById("password").value;
    const rePass = document.getElementById("confirmacion").value;
    const div = document.getElementById("confirmacion-msg");
    //Limpiando mensajes
    div.classList.remove("text-danger","text-success");
    if (rePass === ""){
        div.classList.add("text-danger");
        div.innerText = "Las contraseñas no coinciden";
        return false;
    }
    if (pass !== rePass){
        div.classList.add("text-danger");
        div.innerText = "Las contraseñas no coinciden";
        return false;
    }
    
    div.classList.add("text-success");
    div.innerText = "La contraseña coincide";
    return true;
}
// Validando la direccion
function validarDireccion(){
    const input= document.getElementById("direccion");
    const div = document.getElementById("direccion-msg");
    //Limpiando mensajes 
    div.classList.remove("text-danger","text-success");

    if (input.value.trim() === ""){
        div.classList.add("text-danger");
        div.innerText = "Debe ingresar una dirección";
        return false;
    }
    div.classList.add("text-success");
    div.innerText ="Dirección Válida";
    return true;
}

//Validando el telefono
function validarTelefono(){
    const input = document.getElementById("telefono")
    const div = document.getElementById("telefono-msg");
    const telefono = input.value.trim();
    //Limpiamos mensajes
    div.classList.remove("text-danger","text-success");

    if (telefono === ""){
        div.classList.add("text-danger");
        div.innerText = "Debe ingresar un número de teléfono";
        return false;
    }
    if (telefono.length < 9){
        div.classList.add("text-danger");
        div.innerText ="El número de teléfono debe tener al menos 9 dígitos";
        return false
    }
    for (let i = 0 ; i< telefono.length ;i++){
        const c = telefono[i];
        if (!(c >= "0" && c <= "9")){

            div.classList.add("text-danger");
            div.innerText = "El número de teléfono debe contener números";
            return false;
        }
    }
    div.classList.add("text-success");
    div.innerText = "Teléfono Válido";
    return true;
}

// Validando la url

function validarURL(){
    const input = document.getElementById("url")
    const div = document.getElementById("url-msg");
    const url = input.value.trim();
    //limpiamos mensajes
    div.classList.remove("text-danger" ,"text-danger");

    if (url === ""){
        div.classList.add("text-danger");
        div.innerText = "Debe ingresar una página web";
        return false;
    }
    if (!(url.startsWith("http://") || url.startsWith("https://"))){
        div.classList.add("text-danger");
        div.innerText = "La URL debe comenzar con http:// o https://";
        return false;
    }
    if (!url.includes(".")){
        div.classList.add("text-danger");
        div.innerText = "La página web debe tener al menos un punto"
    }
    div.classList.add("text-success");
    div.innerText = "Página Web Válida";
    return true;
}
// validar comuna

function validarComuna(){
    const select = document.getElementById("comuna");
    const div = document.getElementById("comuna-msg");

    div.classList.remove("text-danger", "text-success");

    if (select.value === ""){
        div.classList.add("text-danger");
        div.innerText = " Debe seleccionar una comuna";
        return false;

    }
    div.classList.add("text-success");
    div.innerText = "Comuna ingresada";
    return true;
}


///// Aficiones
function validarAficiones(){
     const div = document.getElementById ("hobby-msg");
    div.classList.remove("text-danger","text-success");

    if (arrayHobbies.length < 2 ){
        div.classList.add("text-danger");
        div.innerText = "Debe ingresar al menos 2 aficiones";
        return false;
    }
    div.classList.add("text-success");
    div.innerText = "Hobby ingresado";
    return true;
}

//funcion para agregar las aficiones 
function agregarHobby() {
    const input = document.getElementById("hobby");
    const divmsg = document.getElementById("hobby-msg");
    const hobby = input.value.trim();
    // con error oexito se mantienen limpios los inputs
    divmsg.classList.remove("text-success");
    divmsg.classList.add("text-danger");
    console.log("que hay en el arreglo al hacer click",arrayHobbies);
    if (arrayHobbies.length>= 2 ) {
        divmsg.innerText ="Solo puede agregar un máximo de 2 hobbies"
        return;
    }
    if(hobby !==""){
        const hobbyExiste = arrayHobbies.some(h => h.toLowerCase() === hobby.toLowerCase());
        if (hobbyExiste){
            divmsg.innerText = "Este hobby ya fue agregado";    
            return;
        }
        arrayHobbies.push(hobby);
        actualizar();
        input.value = "";
    
        if (arrayHobbies.length === 2){
            validarAficiones();
        }else{
            divmsg.innerText = "";
        }
    }
}   


function actualizar(){
    const ul = document.getElementById("hobby-list");
    ul.innerHTML = "";
    //
    for (let i = 0; i < arrayHobbies.length; i++) {
        const li = document.createElement("li");
        li.innerText = arrayHobbies[i];
        li.className = "list-group-item";
        ul.appendChild(li);
    }
}

function limpiarFormulario(){
    //limpia el cuadro de texto donde se escriben los hobbies
    document.getElementById("hobby").value="";
    // limpia los hobbies de la lista
    document.getElementById("hobby-list").innerHTML="";
    document.getElementById("hobby-msg").innerText ="";
    //limipa todo el formulario
    document.querySelector("form").reset();
}