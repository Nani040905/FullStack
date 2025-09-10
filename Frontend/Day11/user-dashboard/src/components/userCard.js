import React from "react";
 import './userCard.css';

 const UserCard = ({user}) => {
     return (
        <div className="user-card">
            <div className="user-header">
                <h3>{user.name}</h3>
                <span className="username">@{user.username}</span>
            </div>
            <div className="user-contact">
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Phone:</strong> {user.phone}</p>
                <p><strong>Website:</strong>{user.website}</p>
            </div>
            <div className="user-address">
                <h4><strong>Address</strong></h4>
                <p>{user.address.street}, {user.address.suite}</p>
                <p>{user.address.city}, {user.address.zipcode}</p>
            </div>
            <div className="user-company">
                <h4><strong>Company</strong></h4>
                <p>{user.company.name}</p>
                <p>{user.company.catchPhrase}</p>
                <p>{user.company.bs}</p>
            </div>
        </div>
     )
 }

 export default UserCard;
