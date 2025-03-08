import React, { useEffect } from "react";
import { useState } from "react";
import { User } from "./User";
import axios from 'axios';

export function Userscomp(){
    const [users,setUsers] = useState([]);
    const [search,setSearch] = useState("");

    useEffect(() => {
        axios.get(`http://localhost:3000/api/v1/user/bulk?filter=${search}`)
        .then(response => {setUsers(response.data.user)})
    },[search])
    return <>
        <div className="font-bold text-lg mt-6">Users</div>
        <div className="my-2">
            <input className="w-full px-2 py-1 border rounded border-slate-200"
                placeholder="search users.." 
                value={search}
                onChange={(e) => {setSearch(e.target.value)}}

            ></input>
        </div>
        <div>
            {users.map((response) => <User user={response}/>)}
        </div>
    </>
}