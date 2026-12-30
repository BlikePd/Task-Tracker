const { timeStamp } = require('node:console');
const fs = require('node:fs');
const { parse } = require('node:path');
const { todo } = require('node:test');

const command = process.argv[2];
const text = process.argv[3];
const  newDescription = process.argv[4];
const fileName = 'tasks.json';

let tasks = [];
if(!fs.existsSync(fileName))
    fs.writeFileSync(fileName,"[]");
    
tasks = JSON.parse(fs.readFileSync(fileName,'utf-8'));

if(command === "add")
{
    const task = {
        id: tasks.length +1,
        description: text,
        status: 'todo',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
    };
    console.log("Añdiendo tarea: "+text);
    tasks.push(task);
    fs.writeFileSync(fileName,JSON.stringify(tasks,null,2))
    console.log("Añdiendo tarea: "+text);
}
else if(command === "list")
{
    if(!text)
    {
        console.log("Lista de Tareas:");
        tasks.forEach(task => { 
        console.log(`${task.id}: ${task.description}: ${task.status}`);
    });
    }
    else
    {
        const filter = tasks.filter((t)=> t.status == text)
        filter.forEach(task => { 
        console.log(`${task.id}: ${task.description}:`);
    });
    }
}
else if (command === "update")
{
    const id = parseInt(text);
    const taskToUpdate = tasks.find((t) => t.id === id);
    if(!taskToUpdate)
        console.log("No se encontro la tarea a modificar");
    else
    {
        taskToUpdate.description=newDescription;
        taskToUpdate.updatedAt=new Date().toISOString();
        fs.writeFileSync(fileName,JSON.stringify(tasks,null,2))
        console.log("Tarea "+ id + " actualizada");
    }
}
else if (command === "delete")
{
    const id = parseInt(text);
    const updatedTasks = tasks.filter((t) => t.id !== id)
    if(updatedTasks.length === tasks.length)
        console.log("No se encontro la tarea a eliminar")
    else
    {
        fs.writeFileSync(fileName,JSON.stringify(updatedTasks,null,2))
        console.log("Tarea "+id+" Eliminada");
    }
}
else if (command === "mark-done")
{
    const id = parseInt(text);
    const taskToUpdate = tasks.find((t) => t.id === id);
    if(!taskToUpdate)
        console.log("No se encontro la tarea a modificar");
    else
    {
        taskToUpdate.status="done";
        taskToUpdate.updatedAt=new Date().toISOString();
        fs.writeFileSync(fileName,JSON.stringify(tasks,null,2))
        console.log("Tarea "+ id + " marcada como done");

    }
}
else if (command === "mark-in-progress")
{
    const id = parseInt(text);
    const taskToUpdate = tasks.find((t) => t.id === id);
    if(!taskToUpdate)
        console.log("No se encontro la tarea a modificar");
    else
    {
        taskToUpdate.status="in-progress";
        taskToUpdate.updatedAt=new Date().toISOString();
        fs.writeFileSync(fileName,JSON.stringify(tasks,null,2))
        console.log("Tarea "+ id + " marcada como in-progress");

    }
}
else
{
    console.log("Comando no Registrado");
}
    