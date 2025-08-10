import React from "react";
import UserCard from "../../components/UserCard/UserCard.jsx";

const users = [
  { name: "Алексей", age: 30, city: "Москва", active: true },
  { name: "Марина", age: 25, city: "СПб", active: false },
  { name: "Иван", age: 40, city: "Новосибирск", active: true },
];

export default function UserList() {
  return (
    <div className="user-list">
      {users.map((user, idx) => (
        <UserCard key={idx} user={user} />
      ))}
    </div>
  );
}
