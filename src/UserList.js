import { useState, useEffect } from 'react';  

function UserList() {    
    const [users,   setUsers]   = useState([]);   
     const [loading, setLoading] = useState(true);    
     const [error,   setError]   = useState(null);   
    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/users')
            .then(response => response.json())
            .then(data => {
                setUsers(data);
                setLoading(false);
            })
            .catch(error => {
                setError(error);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading users...</p>;
    if (error) return <p>Failed to load users.</p>;

    return (
        <ul>
            {users.map(user => (
                <li key={user.id}>{user.name}</li>
            ))}
        </ul>
    );
}


export default UserList;