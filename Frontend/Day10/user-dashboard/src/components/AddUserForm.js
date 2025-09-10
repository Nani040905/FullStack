import React from "react";
import './AddUserForm.css';

const AddUserForm =({onSubmit})=>{

    const handleSubmit =(e)=>{
        e.preventDefault();
        onSubmit();
    }
    const [formData, setFormData]=React.useState({
        name:'',
        email:'',
        phone:'',
        website:'',
        username:'',

    });
    const handleInputChange=(event)=>{
    const {name, value} = event.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value
    }))};
    return(
        <div className="add-user-overlay">
            <div className="add-user-form">
                <h3>Add User</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor='name'>Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={handleInputChange}
                    />
                    <label htmlFor='username'>Username</label>
                    <input
                        type="text"
                        name="username"
                        id="username"
                        value={formData.username}
                        onChange={handleInputChange}
                    />
                    <label htmlFor="email">Email</label>
                    <input 
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={handleInputChange}
                    />
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                    />
                    <label htmlFor="website">Website</label>
                    <input
                        type="url"
                        name="website"
                        id="website"
                        value={formData.website}
                        onChange={handleInputChange}
                    />
                    <button type="submit">Add User</button>
                </form>
            </div>
        </div>
    )
}

export default AddUserForm;