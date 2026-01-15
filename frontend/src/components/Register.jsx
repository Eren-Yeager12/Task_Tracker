import { useContext, useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import { API_URL } from "../config";
import { AuthContext } from "../context/authContext";


export default function Register(){
    
    const {setUser} = useContext(AuthContext);
    const [form, setForm] = useState({
        username: "",
        email: "",
        password:""
    });

    const navigate = useNavigate();

    const handleSubmit = async ()=>{
        const res = await fetch(`${API_URL}/auth/register`,{
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form)
        });

        const data = await res.json();

        if(data.token){
            localStorage.setItem("token", data.token);
            setUser(form.username);
            navigate("/"); 
        }
    };

    return (
        <div>
          <input placeholder="Username" onChange={e => setForm({...form, username: e.target.value})}/>
          <input placeholder="Email" onChange={e => setForm({...form, email: e.target.value})}/>
          <input type="password" placeholder="Password" onChange={e => setForm({...form, password: e.target.value})}/>
          <button onClick={handleSubmit}>Register</button>
          <p>Already have an account? <Link to="/login">Login</Link></p>

        </div>
      );
}