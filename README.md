# Gestor de Tareas CLI Simple en Node.js
*Este es un proyecto de aprendizaje, no se espera algo particularmente bueno.*

## Cómo instalarlo
*Requisito: tener instalado Node.js.*

- Descarga el archivo desde GitHub o clona el repositorio:
  ```bash
  git clone https://github.com/BlikePd/Task-Tracker.git
  ```
- Extráelo (si lo descargaste como ZIP).
- Ábrelo en VS Code o en tu IDE de preferencia.

## Comandos

- **Añadir una tarea** (`add "Descripción"`):
  ```bash
  node index.js add "Hacer tarea"
  ```

- **Actualizar una tarea** (`update <id> "Nueva descripción"`):
  ```bash
  node index.js update 1 "Pasear al perro"
  ```

- **Eliminar una tarea** (`delete <id>`):
  ```bash
  node index.js delete 1
  ```

- **Marcar como completada** (`mark-done <id>`):
  ```bash
  node index.js mark-done 1
  ```

- **Marcar como pendiente** (`mark-todo <id>`):
  ```bash
  node index.js mark-todo 1
  ```

- **Marcar en progreso** (`mark-in-progress <id>`):
  ```bash
  node index.js mark-in-progress 1
  ```

- **Listar todas las tareas** (`list`):
  ```bash
  node index.js list
  ```

- **Listar por estado** (`list <estado>`):
  ```bash
  node index.js list done
  node index.js list todo
  node index.js list in-progress
  ```

### ¡Gracias por leer hasta aquí! Cualquier feedback házmelo llegar.