import React, {useState} from 'react';

function TaskForm({addTask}) {
    const[input, setinput] = useState("");

    const handleSubmit = (e) =>{
        e.preventDefault();
        addTask(input);
        setinput("");
};

return(
    <form className='task-form' onSubmit={handleSubmit}>
        <input
         type="text"
         placeholder="Enter a task..."
         value={input}
         onChange={(e) => setinput(e.target.value)}
        />
        <button type="submit">Add Task</button>
    </form>
);

};

export default TaskForm;