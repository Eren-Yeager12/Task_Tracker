import { useContext, useState } from "react";
import {Link, useNavigate} from "react-router-dom";
import { API_URL } from "../config";
import { AuthContext } from "../context/authContext";

export default function Login(){
    const {setUser} = useContext(AuthContext);
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const navigate = useNavigate();

    const handleLogin = async() =>{
        const res = await fetch(`${API_URL}/auth/login`,{
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify({email,password})
        });

        const data = await res.json();

        if(data.token){
            localStorage.setItem("token", data.token);
            setUser(data.user.username);
            navigate("/");
        }else{
            alert(data.message || "Login failed");
        }
  
    };
    return (
        <div>
          <input
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
    
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
    
          <button onClick={handleLogin}>Login</button>
          <p>Don’t have an account? <Link to="/register">Register</Link></p>

        </div>
      );

}