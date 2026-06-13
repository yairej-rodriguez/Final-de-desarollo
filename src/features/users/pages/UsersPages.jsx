import {useEffect, useState} from "react";
import {getUsers} from "../services/usersServices.js";
import "./estilo.css";

export const UsersPages = () => {
    const [users, setUsers] = useState([]);
    const getData = async () => {
        const data = await getUsers();
        setUsers(data);
    }
    useEffect(() => {
        getData();
    }, []);
    return (
        <div className="contenedor">
            {users.map((user) => (
                <div key={user.id} className="card">
                    <h2>{user.name}</h2>
                    <img src={user.avatar} alt={user.name} />
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    )
}