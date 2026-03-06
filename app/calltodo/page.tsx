"use client"
import { useEffect, useState } from "react"

// Todo Component
const Todo = () => {
    const [todos, setTodos] = useState<any[]>([])
    const url = "https://jsonplaceholder.typicode.com/todos"

    useEffect(() => {
        const fetchTodo = async () => {
            const res = await fetch(url)
            const data = await res.json()
            console.log(data)
            setTodos(data)
        }
        fetchTodo()
    }, [])

    return (
        <>
            <h2>Todo</h2>
            <ul>
                {todos.slice(0,10).map((todo)=>(
                    <li key={todo.id}>{todo.title}</li>
                ))}
            </ul>
        </>
    )
}


// User Component
const User = () => {
    const [users, setUsers] = useState<any[]>([])
    const url ="https://jsonplaceholder.typicode.com/users";

    useEffect(()=>{
        const fetchUser = async() =>{
            const res = await fetch(url);
            const data = await res.json()
            console.log(data)
            setUsers(data);
        };
        fetchUser();
    },[]);

    return (
        <>
        <h2>User</h2>
        <ul>
           {users.map((user)=>(
              <li key={user.id}>{user.name}</li>
           ))}
        </ul>
        </>
    )
}

const UserPage = () => {
  return (
    <>
        <User />
        <Todo />
    </>
  )
}

export default UserPage