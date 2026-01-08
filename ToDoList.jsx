import {useState} from "react";
 
function ToDoList(){

    const[tasks,setTasks] = useState(["Wake Up","Take Bath","Have a Breakfast"]);
    const[newTask,setNewTask] = useState("");

    function handleInputChage(event){
        setNewTask(event.target.value); //to enter a new Task
    }

    function addTask(){
        setTasks(t => [...t,newTask]);
        setNewTask("");
    }

    function deleteTask(index){
        const updateTask = tasks.filter((_,i) => i!==index);
        setTasks(updateTask);
    }

    function moveTaskUp(index){
        if(index > 0){
            const updateTasks = [...tasks];
            [updateTasks[index],updateTasks[index-1]] = [updateTasks[index-1],updateTasks[index]];
            setTasks(updateTasks);
        }
    }

    function moveTaskDown(index){
        if(index < tasks.length-1){
            const updateTasks = [...tasks];
            [updateTasks[index],updateTasks[index+1]] = [updateTasks[index+1],updateTasks[index]];
            setTasks(updateTasks)
        }
    }

    return(
    <div className="to-do-list">
        <h1>To Do List</h1>
        <div>
            <input type="text" placeholder="Enter a Task..." value={newTask} onChange={handleInputChage}></input>
            <button className="add-button" onClick={addTask}>Add Task</button>
        </div>
        <ol>
            {tasks.map((task,index) => <li Key={index}>
                <span className="text">{task}</span>
                <button className="delete-button" onClick={() => deleteTask(index)}>Delete</button>
                <button className="move-button" onClick={() => moveTaskUp(index)}>👆</button>
                <button className="move-button" onClick={() => moveTaskDown(index)}>👇</button>
            </li>)}

        </ol>
    </div>
    );
    // <span> is used to group text or elements for styling or scripting purposes.
    // <span> is inline → fits inside a line without breaking flow rather than 
    // <div> is block-level → takes the full width and breaks the line
    // It's very useful when you want to apply CSS styles to a part of the text or content without affecting layout
}

export default ToDoList;