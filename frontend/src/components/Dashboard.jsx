import React from 'react';
import {useState, useEffect} from 'react';
import '../index.css';
import Taskform from './taskform';
import Tasklist from './tasklist';
import {API_URL} from "../config";

export default function Dashboard() {

    const [tasks, setTasks] = useState([]); 
    const [user,setUser] = useState([]);

  useEffect(()=>{
    const loadtasks = async () =>{

      const res = await fetch(`${API_URL}/tasks`,{
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
        }
      });
      const data = await res.json();
      console.log("STATUS:", res.status);
      console.log("DATA:", data);
      setTasks(data.tasks);
      setUser(data.username);
    };
    loadtasks();
  }, []);

  const addTask = async (title)=>{
    const res = await fetch(`${API_URL}/tasks`,{

      method: "POST",
      headers: {"Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      body: JSON.stringify({title})
    });
    const newtask = await res.json();
    setTasks([newtask, ...tasks]);
  }

  const toggleTask = async (id) =>{
     const res = await fetch(`${API_URL}/tasks/${id}/toggle`,{
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
      method : "PUT"
     });

     const updated = await res.json();

     setTasks(tasks.map(task =>
        task.id === id ? updated : task
      ));
  };
  
  const deleteTask = async (id) => {
     await fetch(`${API_URL}/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`
      },
         method : "DELETE"
     });
     setTasks(tasks.filter(task => task.id !== id));
  };

    const completed = tasks.filter(t => t.completed).length;
    const total = tasks.length;
    const pending = total-completed;

    return (
        <div className='Container'>

       <h1>{user} Task tracker</h1>
      <Taskform addTask={addTask}/>
      <Tasklist tasks={tasks} toggleTask={toggleTask} deleteTask={deleteTask}/>

        <div style={{
            marginTop: '30px',
            padding: '20px',
            borderTop: '1px solid #ddd'
        }}>
            <h3>Task Overview</h3>
            <p> Total Tasks: {total}</p>
            <p>Completed: {completed}</p>
            <p> pending: {pending}</p>
        </div>
        </div>
    );
};
