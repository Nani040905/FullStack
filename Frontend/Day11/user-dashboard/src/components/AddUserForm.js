import React from "react";
import './AddUserForm.css';

const AddUserForm =({formData, onInputChange, onSubmit , onCancel})=>{

    const handleSubmit =(e)=>{
        e.preventDefault();
        onSubmit();
    }
    return(
        <div className="add-user-overlay">
            <div className="add-user-form">
                <h3>Add User</h3>
                <form onSubmit={handleSubmit}>
                    <label htmlFor='name'>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        id="name"
                        value={formData.name}
                        onChange={onInputChange}
                        required
                    />
                    <label htmlFor='username'>Username</label>
                    <input
                        type="text"
                        name="username"
                        id="username"
                        value={formData.username}
                        onChange={onInputChange}
                        required
                    />
                    <label htmlFor="email">Email</label>
                    <input 
                        type="email"
                        name="email"
                        id="email"
                        value={formData.email}
                        onChange={onInputChange}
                        required
                    />
                    <label htmlFor="phone">Phone</label>
                    <input
                        type="tel"
                        name="phone"
                        id="phone"
                        value={formData.phone}
                        onChange={onInputChange}
                        required
                    />
                    <label htmlFor="website">Website</label>
                    <input
                        type="url"
                        name="website"
                        id="website"
                        value={formData.website}
                        onChange={onInputChange}
                        required
                    />
                    <div className="form-buttons">
                        <button type="submit" className="submit-button">Add User</button>
                        <button type="button" className="cancel-button" onClick={onCancel}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default AddUserForm;