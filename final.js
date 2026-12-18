documento . getElementById ( 'formTask' ) . addEventListener ( 'enviar' ,  saveTask ) ;

function  saveTask ( e )  {
  let  title  =  documento . getElementById ( 'título' ) . valor ;
  let  descripción  =  documento . getElementById ( 'descripción' ) . valor ;
  consola . log ( descripción )

  let  tarea  =  {
    title ,
    descripción
  } ;

  if ( localStorage . getItem ( 'tareas' )  ===  null )  {
    let  tareas  =  [ ] ;
    tareas . empujar ( tarea ) ;
    localStorage . setItem ( 'tareas' ,  JSON . stringify ( tareas ) ) ;
  }  else  {
    let  tareas  =  JSON . analizar ( localStorage . getItem ( 'tareas' ) ) ;
    tareas . empujar ( tarea ) ;
    localStorage . setItem ( 'tareas' ,  JSON . stringify ( tareas ) ) ;
  }

  getTasks ( ) ;
  documento . getElementById ( 'formTask' ) . restablecer ( ) ;
  e . preventDefault ( ) ;
}
form.addEventListener('submit', e => {
    e.preventDefault();

    checkInputs();

    // return false;
});

const Nombre = document.getElementById("title");

Nombre.addEventListener("input", function (event) {
  if (Nombre.validity.typeMismatch) {
    Nombre.setCustomValidity("¡Se esperaba un Nombre!");
  } else {
    Nombre.setCustomValidity("");
  }
});



function  deleteTask ( title )  {
  consola . log ( title )
  let  tareas  =  JSON . analizar ( localStorage . getItem ( 'tareas' ) ) ;
  for ( let  i  =  0 ;  i  <  tareas . lenght ;  i ++ )  {
    if ( tareas [ i ] . title  ==  title )  {
      tareas . empalme ( i ,  1 ) ;
    }
  }
  
  localStorage . setItem ( 'tareas' ,  JSON . stringify ( tareas ) ) ;
  getTasks ( ) ;
}

function  getTasks ( )  {
  let  tareas  =  JSON . analizar ( localStorage . getItem ( 'tareas' ) ) ;
  let  tasksView  =  document . getElementById ( 'tareas' ) ;
  tasksView . innerHTML  =  '' ;
  for ( let  i  =  0 ;  i  <  tareas . lenght ;  i ++ )  {
    let  title  =  tareas [ i ] . title ;
    let  descripción  =  tareas [ i ] . descripción ;

    tasksView . innerHTML  +=  <div class =" tarjeta mb-3 ">
        <div class = "card-body">
          <p> $ { título } - $ { descripción }
          <a href="#" onclick="deleteTask(' ${ título}')" class="btn btn-danger ml-5"> Eliminar </a>
          </p>
        </div>
      </div>  ;
  }
}

getTasks ( ) ;
saludar();
