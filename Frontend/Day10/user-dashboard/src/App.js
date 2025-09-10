import React from "react";
import './App.css';
import { useState ,useEffect} from "react";
import UserList from "./components/userList";
import AddUserForm from "./components/AddUserForm";


function App(){
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const onSubmit=()=>{

  }

  useEffect(()=>{
    const fetchUsers = async ()=>{
      try{
        setLoading(true);
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const usedata = await response.json();
        setUsers(usedata);
      }catch(error){
        console.error("Error fetching user data:", error);
      }finally{
        setLoading(false);
      }
    }
    fetchUsers();
  },[]);
  return (
    <div className="App">
      <h1>User Management Dashboard</h1>
      {loading ?  (
        <p>Loading users...</p>
      ) : (
        <UserList users={users} />
      )}
      <AddUserForm onSubmit={onSubmit()} />
    </div>
  );
}

export default App;