import {createContext, useEffect,useState} from "react";
import {API_URL} from "../config";

export const AuthContext = createContext();

export function AuthProvider({children}){
    const [user,setUser] = useState(null);
    const [loading,setLoading] = useState(true);

    useEffect(() =>{
        const token = localStorage.getItem("token");

        if(!token) {
            console.log("token not found");
            setLoading(false);
            return;
        }

        fetch(`${API_URL}/auth/me`,{
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res =>{
            if (!res.ok) throw new Error("Invalid token");
            return res.json();
        })
        .then(data =>{
            setUser(data);
        })
        .catch(() =>{
            localStorage.removeItem("token");
            setUser(null);
        })
        .finally(()=> setLoading(false));

    }, []);
    return (
    <AuthContext.Provider value={{user,setUser,loading}}>
        {children}
    </AuthContext.Provider>
    );
}