import { useState } from "react";

const TasksList = () => {
    const [tasks, setTasks] = useState([]);
    const [input, setInput] = useState("");

    const addTask = () => {
        setTasks([...tasks, input]);
        setInput("");
    };

    return(
        <>
        <input value={input} onChange={e => setInput(e.target.value)} />
        <button onClick={addTask}>Add Task</button>
        <ul>
            {tasks.map((task, index) => <li key={index}>{task}</li>)}
             {/* this line will render the list of tasks 
             .map means that we are iterating over the tasks array
             why we use index? because we need a unique key for each element in the list */}

        </ul>
        </>
    );
}
export default TasksList;
