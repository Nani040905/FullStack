import React from "react";
import './App.css';
import { useState ,useEffect} from "react";
import UserList from "./components/userList";
import AddUserForm from "./components/AddUserForm";


function App(){
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    phone: '',
    website: ''
  });
            
  function onSubmit() {
    createUser();
  }
  const onInputChange=(e)=>{
    const {name, value} = e.target;
    setFormData(prevData =>({
      ...prevData,
      [name]: value
    }));
  }
  const onCancel=()=>{
    setShowAddForm(false);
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

  const createUser= async ()=>{
    try{
      const response = await fetch('https://jsonplaceholder.typicode.com/users',{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body: JSON.stringify({
          ...formData,
          id: Date.now(),
          address:{
            street:'Demo Street',
            suite: 'Demo Suite',
            city:'Demo City',
            zipcode:'123456'
          },
          company:{
            name:'Demo Company',
            catchPhrase:'Demo CatchPhrase',
          }
        })
      });
      if(!response.ok){
      console.error("Error creating" );
    }
    } catch{

    }
    
  }

  const [showAddForm, setShowAddForm] = useState(false);
  

  return (
    <div className="App">
      <header className="app-header">
        <h1>User Dashboard</h1>
        <button className="add-user-btn" onClick={()=>setShowAddForm(true)}>Add User</button>
      </header>
      {
        loading &&(
          <div className="loading-container">
            <div className="loading-spinner">
              <p>Loading users...</p>
            </div>
          </div>
        )
      }
      <UserList users={users} />
      {
        setShowAddForm && (
          <AddUserForm 
            onInputChange={onInputChange}
            formData={formData}
            onSubmit={onSubmit}
            onCancel={onCancel}
          />
        )
      }
    </div>
  );
}

export default App;