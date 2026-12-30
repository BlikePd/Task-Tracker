# Gestor de Tareas CLI  Simple en Node
    *Este es un proyecto de aprendizaje, no se espera algo particularmente bueno*

## Como Instalarlo

    -Descargar el archivo desde github
    -Extraerlo
    -Abrirlo en VS o IDE de preferencia

## Comandos
    - add "Descrpcion de la tarea" **Añade una tarea con esa descripcion**
        -node index.js add "Hacer Tarea"
    - update "Nueva descripcion" **Modifica una tarea existente con una nueva descripcion**
        -node index.js update 1 "Pasear al perro"
    - delete (Id de tarea) **Elimina una tarea existente por medio de su ID**
        -node index.js delete 1
    - mark-done (Id de tarea) **Marca una tarea como done por medio de su ID**
        -node index.js mark-done 1
    - mark-todo (Id de tarea) **Marca una tarea como todo por medio de su ID**
        --node index.js mark-todo 1
    - mark-in-progress (Id de tarea) **Marca una tarea como in-progress por medio de su ID**
        -node index.js mark-in-progress 1
    - list **Lista todas las tareas sin filtrar**
        -node index.js list
    - list-done **Lista las tareas filtrando por el status**
        -node index.js list done
    - list-todo **Lista las tareas filtrando por el status**
        -node index.js list todo
    - list-in-progress **Lista las tareas filtrando por el status**
        -node index.js in-progresss

### Gracias por leer hasta aqui, cualquier feedback hazmelo llegar!
