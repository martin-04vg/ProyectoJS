let contadorAtletasRegistrados = 0

//A. Inicializar la página
function inicializar_datos() {
    atletas = [
        new Atleta(1, "Juan", "Gomez", "Sub-18", 18, "100m", "Federación Andaluza", 240),
        new Atleta(2, "Maria", "Garcia", "Senior", 20, "Maraton", "Federación Extremadura", 7200),
        new Atleta(3, "Juan Jose", "Lopez", "Sub-16", 16, "400 metros", "Federación Andaluza", 324),
        new Atleta(4, "Jimena", "Gonzalez", "Sub-20", 21, "1500 metros", "Federación Murcia", 3003),
        new Atleta(5, "Gonzalo", "Jimenez", "Master", 19, "Salto de longitud", "Federación Catalana", 20),
        new Atleta(6, "Alba", "Martin", "Sub-20", 20, "100 metros", "Federación Andaluza", 19),
        new Atleta(7, "Ventura", "Gomez", "Master", 34, "Maraton", "Federación Andaluza", 7000),
        new Atleta(8, "Manuel", "Heredia", "Sub-20", 20, "100 metros", "Federación Andaluza", 18),
        new Atleta(9, "Marta", "Diaz", "Sub-18", 18, "400 metros", "Federación Andaluza", 23),
        new Atleta(10, "Juan Maria", "Navarro", "Senior", 26, "100 metros", "Federación Andaluza", 18),
    ];
}

function imprimir_tabla(atletas) {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    vaciar_tabla();
    atletas.forEach(atleta => {
        const tr = document.createElement("tr");
        cuerpo_tabla.appendChild(tr);

        Object.values(atleta).forEach((dato, idx) => {
            const td = document.createElement("td");
            td.textContent = dato;
            tr.appendChild(td);
        });
    });
}

//B. Filtrar atletas por categoria
function filtrar_atletas(atletas) {
    const categoria = document.getElementById("input-busqueda").value;
    const filtro = atletas.filter(atleta => atleta.categoria.trim().toUpperCase().includes(categoria.toUpperCase()));
    imprimir_tabla(filtro);
    if (filtro.length == 0) {
        const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
        const span = document.createElement("span");
        span.classList.add("mensaje-vacio");
        span.textContent = "No hay datos";
        cuerpo_tabla.appendChild(span);
    }
}

//C Mostrar todos los atletas
function mostrar_atletas(atletas) {
    imprimir_tabla(atletas);
}

//D Calcular estadísticas del club. 
function mejor_marca(atletas) {
    let mejor_marca = [];
    mejor_marca.push(atletas.slice().sort((atl1, atl2) => atl1.marcaPersonal - atl2.marcaPersonal)[0]);
    imprimir_tabla(mejor_marca);
}

function contar_inscritos(atletas) {
    let totalInscritos = atletas.length;
    let mensaje = `El total de atletas es de ${totalInscritos}`;
    let msgTotal = document.getElementById("msg-estadisticas");
    msgTotal.textContent = mensaje;
}

function mayor_edad(atletas) {
    let atleta_mayor = [];
    atleta_mayor.push(atletas.slice().sort((atl1, atl2) => atl2.edad - atl1.edad)[0]);
    imprimir_tabla(atleta_mayor);
}


function menor_edad(atletas) {
    let atleta_menor = [];
    atleta_menor.push(atletas.slice().sort((atl1, atl2) => atl1.edad - atl2.edad)[0]);
    imprimir_tabla(atleta_menor);
}

function edad_media(atletas) {
    let totalEdades = atletas.map(atleta => atleta.edad).reduce((edad, acum) => acum + edad);
    let mensaje = `La edad media de los atletas es de ${totalEdades / atletas.length} años`;
    let msgEdadMedia = document.getElementById("msg-estadisticas");
    msgEdadMedia.textContent = mensaje;
}

//E Incorporar un nuevo atleta
function inscribir_atleta(atletas) {
    let dorsal = window.prompt("Introduce el dorsal: ")
    let nombre = window.prompt("Introduce el nombre: ");
    let apellidos = window.prompt("Introduce los apellidos: ");
    let categoria = window.prompt("Introduce la categoria: ");
    let edad = window.prompt("Introduce la edad: ");
    let especialidad = window.prompt("Introduce la especialidad: ");
    let licencia = window.prompt("Introduce la licencia: ");
    let marcaPersonal = window.prompt("Introduce la marcaPersonal: ");

    let atletaNuevo = new Atleta(dorsal, nombre, apellidos, categoria, edad, especialidad, licencia, marcaPersonal);
    contadorAtletasRegistrados++;
    atletas.push(atletaNuevo);
    imprimir_tabla(atletas);
}

//F Dar de baja a un atleta
function dar_de_baja(atletas) {
    let dorsal = window.prompt("Introduce el dorsal: ");
    let posEliminar = atletas.findIndex(atleta => atleta.dorsal == dorsal);
    atletas.splice(posEliminar, 1);
    imprimir_tabla(atletas);
}

//G Ordernar los atletas
function ordenar(criterio, atletas) {
    switch (criterio) {
        case "dorsal":
            atletas.sort((atl1, atl2) => atl1.dorsal - atl2.dorsal);
            break;
        case "nombre":
            atletas.sort((atl1, atl2) => atl1.nombre.localeCompare(atl2.nombre));
            break;
        case "apellidos":
            atletas.sort((atl1, atl2) => atl1.apellidos.localeCompare(atl2.apellidos));
            break;
        case "categoria":
            atletas.sort((atl1, atl2) => atl1.categoria.localeCompare(atl2.categoria));
            break;
        case "edad":
            atletas.sort((atl1, atl2) => atl1.edad - atl2.edad);
            break;
        case "especialidad":
            atletas.sort((atl1, atl2) => atl1.especialidad.localeCompare(atl2.especialidad));
            break;
        case "licencia":
            atletas.sort((atl1, atl2) => atl1.licencia.localeCompare(atl2.licencia));
            break;
        case "marcaPersonal":
            atletas.sort((atl1, atl2) => atl1.marcaPersonal - atl2.marcaPersonal);
            break;
        default:
            console.error("Criterio no valido");
            break;
    }

    imprimir_tabla(atletas);

}

//H Mostrar información del listado
function mostrar_info(atletas) {
    let totalInscritos = atletas.length;
    
    let mensaje = `El total de atletas es de ${totalInscritos} y el total de atletas registrados es ${contadorAtletasRegistrados + 10}`;
    let msgTotal = document.getElementById("msg-info");
    msgTotal.textContent = mensaje;
}

//I Mejorar las marcas personales
function mejorar_marcas_personales(atletas){
    let mejora = window.prompt("Cuanto deseas subir la marca personal");
    

    imprimir_tabla(atletas);
}
//J Detectar atletas duplicados
function eliminar_duplicados(atletas){

}

//K Vaciar el registro de atletas
function vaciar_tabla() {
    const cuerpo_tabla = document.getElementById("cuerpo-tabla-atletas");
    cuerpo_tabla.textContent = "";
}