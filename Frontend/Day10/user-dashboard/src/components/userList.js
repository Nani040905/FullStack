import React from "react";
import './userList.css';
import UserCard from "./userCard";

const UserList = ({users}) => {
    return (
        <div className="user-list">
            <h2>Our Amazing Users ({users.length})</h2>
            <div className="user-grid">
                {users.map(user =>(
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </div>
    );
}

export default UserList;
