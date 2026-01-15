import React from 'react';

const TaskList = (props) =>{
    if(props.tasks.length === 0){
        return <p style={{ textAlign:'center', color: '#777'}}>No tasks yet.Add one above</p>;
    }

    return(
        <ul style={{ listStyle:'none', padding:0}}>
            {props.tasks.map(task =>(
                <li key={task.id} style={{
                    display: 'flex',
                    justifyContent:'space-between',
                    alignItems:'center',
                    margin:'10px 0',
                    padding: '8px 12px',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    background: task.completed ? '#e6ffe6': '#fff'
                }}>
                    <div>
                        <input
                            type="checkbox"
                            checked={task.completed}
                            onChange ={()=> props.toggleTask(task.id)}                        
                        />
                        <span style={{
                            marginLeft: '10px',
                            textDecoration: task.completed ? 'line-through' : 'none'
                        }}>
                            {task.title}
                        </span>
                    </div>
                    <button onClick={()=> props.deleteTask(task.id)}>Delete</button>
                </li>
            )
            )}
        </ul>
    );
};

export default TaskList;