const taskArray = [];
const taskCompleted = [];
var currentEdit = 0;
const fecha = new Date();


// funcion para mostrar formularios

function mostrarForm(){
    document.getElementById("formulario").style.display = "block";
    document.getElementById("nombre").value = "";
    document.getElementById("detalle").value = "";
}

function mostrarFormEdit(){
    var task = taskArray[currentEdit];

    document.getElementById("editFormulario").style.display = "block";
    document.getElementById("nombreEdit").value = task.nombre;
    document.getElementById("elecEdit").value = task.elect;
    document.getElementById("detalleEdit").value = task.detalle;
    document.getElementById("estadoEdit").value = task.estado;
}

function mostrarHist(){
    document.getElementById("pantallaAgregar").style.display = "none";
    document.getElementById("pantallaHistorial").style.display = "block";
    return;
}

function mostrarInicio(){
    document.getElementById("pantallaHistorial").style.display = "none";
    document.getElementById("pantallaAgregar").style.display = "block";
    return;

}
//agregar una fila con columnas a la tabla usando valores del formulario

function agregarFila(){

    const task = {}; // objeto

        task.nombre = document.getElementById("nombre").value;
        task.elect = document.getElementById("elec").value;
        task.detalle = document.getElementById("detalle").value;
        task.estado = document.getElementById("estado").value;

        if (task.nombre == "" || task.detalle == ""){
            alert("campos vacios, ingrese algo");
            return
        }
        else {
            taskArray.push(task);

            refreshTable();

        document.getElementById("formulario").style.display = "none";
    }
    
}


//editar una fila usando valored del funcionario

function editarFila() {

    var task = taskArray[currentEdit];

        task.nombre = document.getElementById("nombreEdit").value;
        task.elect = document.getElementById("elecEdit").value;
        task.detalle = document.getElementById("detalleEdit").value;
        task.estado = document.getElementById("estadoEdit").value;


        if (task.nombre == "" || task.detalle == ""){

            alert("campos vacios, ingrese algo");
            return
        }

        if (task.estado === "Completo") {
            taskCompleted.push(task);
            refreshTable();
            document.getElementById("editFormulario").style.display = "none";
        }

        else {

        refreshTable();

    document.getElementById("editFormulario").style.display = "none";

        }

}

function cancelar() {
    document.getElementById("formulario").style.display = "none";
    document.getElementById("editFormulario").style.display = "none";
}


// recargar la tabla

function refreshTable() {

    var tabla = document.getElementById("tabla");
    var tablahist = document.getElementById("tablaHist");

    tabla.innerHTML = "";



    taskArray.forEach((task,index) => {


        //mover completo a historial

            if (task.estado === "Completo") {
        
            var row = document.createElement("tr");
            var col0 = document.createElement("td");
            var col1 = document.createElement("td");
            var col2 = document.createElement("td");
            var col3 = document.createElement("td");

            row.appendChild(col0);
            row.appendChild(col1);
            row.appendChild(col2);
            row.appendChild(col3);

            col0.innerHTML = task.nombre;
            col1.innerHTML = task.elect;
            col2.innerHTML = task.detalle;
            col3.innerHTML = fecha.getHours()+ ":" + fecha.getMinutes() + " " + fecha.getDate() + "/" + (fecha.getMonth() + 1) + "/" + fecha.getFullYear();

            tablahist.appendChild(row);

    }

            //crear elementos

            var row = document.createElement("tr");
            var col0 = document.createElement("td");
            var col1 = document.createElement("td");
            var col2 = document.createElement("td");
            var col3 = document.createElement("td");
            var col4 = document.createElement("td");
            var btn = document.createElement("BUTTON");
            var btn2 = document.createElement("BUTTON");

            //agregar hijo a la fila

            row.appendChild(col0);
            row.appendChild(col1);
            row.appendChild(col2);
            row.appendChild(col3);
            row.appendChild(col4);
            row.appendChild(btn);
            row.appendChild(btn2);

            //cambiar DOM de las columnas

            col0.innerHTML = index + 1;
            col1.innerHTML = task.nombre;
            col2.innerHTML = task.elect;
            col3.innerHTML = task.detalle;
            col4.innerHTML = task.estado;

            if (task.estado === "Incompleto") {
                col4.style.color = "#d42b2b";
            }
            if (task.estado === "En progreso") {
                col4.style.color = "#ce9f03";
                
            } 
            if (task.estado === "Completo") {
                col4.style.color = "#16a711";
            }
            btn.innerText = "editar";
            btn2.innerText = "borrar";

            //agregar funcion a botones

            btn.addEventListener('click', () => {
                currentEdit = index;
                mostrarFormEdit();
            });
            btn2.addEventListener('click', () => {
                taskArray.splice(index, 1);
                row.remove();
            });
            tabla.appendChild(row);
        });

}
