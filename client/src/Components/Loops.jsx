import React from 'react'
function Loops() {
    const userData = [
        {
            name: "sahil",
            age: 20,
            email:"sahil@gmail.com",
            id:1221,
        },
         {
            name: "Pradeep",
            age: 22,
            email:"Pradeep@gmail.com",
            id:1441,
        },
         {
            name: "ankit",
            age: 24,
            email:"Ankit@gmail.com",
            id: 1661,
        },
         {
            name: "Rahul",
            age: 26,
            email:"Rahul@gmail.com",
            id:1881,
        },
    ]

    return (
        <div>
            <h1>Table With Map Function</h1>
            <table border={1}>
                <tr >
                     <th>name</th>
                        <th>age</th>
                        <th>Email</th> 
                        <th>id</th>
                    </tr>
                    <tbody>
                        {
                            userData.map((user)=>
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                 <td>{user.age}</td>
                                  <td>{user.email}</td>
                                   <td>{user.id}</td>
                            </tr>)
                        }
                    </tbody>
            </table>
               







            <h1>Dummy table</h1>
            <h1>table data</h1>
            <table border={1}>
                <thead>
                    <tr>
                        <th>name</th>
                        <th>age</th>
                        <th>Email</th>
                        <th>id</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Sahil</td>
                        <td>24</td>
                        <td>Sahil@gmail.com</td>
                        <td>1221</td>
                    </tr>
                    <tr>
                        <td>Pradeep</td>
                        <td>26</td>
                        <td>Pradeep@gmail.com</td>
                        <td>1661</td>
                    </tr>
                     <tr>
                        <td>Pradeep</td>
                        <td>26</td>
                        <td>Pradeep@gmail.com</td>
                        <td>1661</td>
                    </tr>
                </tbody>
            </table>
        </div>
    )

}

export default Loops;