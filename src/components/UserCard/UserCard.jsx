import React from "react";

export default function UserCard({ user }) {
  return (
    <div className={`user-card ${user.active ? "active" : "inactive"}`}>
      <h3>{user.name}</h3>
      <p>Возраст: {user.age}</p>
      <p>Город: {user.city}</p>
      {user.active && <p className="status">Активен</p>}
    </div>
  );
}
