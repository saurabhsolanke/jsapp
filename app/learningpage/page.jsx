import React from 'react';

export default function LearningPage() {
  const columns = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
  ];

  const  data  =   [
    {  id :   1,  name :   'John',  email :   'John@example.com'   },
    {  id :   2,  name :   'Jonathan',  email :   'jonathan@example.com'   },
    ];

  return (
    <div>
      <table>
        <thead>
            {columns.map((items) => (
            <tr key={items.id}>
                <th>{items.label}</th>
            </tr>
            ))}
        </thead>
        <tbody>
            {data.map((items) => (
            <tr key={items.id}>
                <td >{items.name} </td>
                <td >{items.email} </td>
            </tr>
            ))}
        </tbody>
    </table>
    </div>
  );
}
