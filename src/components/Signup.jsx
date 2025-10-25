import React, { useState } from 'react'
import { useAuth } from "../context/AuthContext";


function Signup({onClose}) {
    const { signup } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");


   const handleSignup = e => {
    e.preventDefault();
    try {
      signup({ name, email, password });
      alert("Signup successful");
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };


    return (
        <form onSubmit={handleSignup} className='space-y-4'>
            <h2>Signup</h2>

            <input
                type='name'
                placeholder='Full Name'
                className='w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-600 outline-none '
                value={name}
                onChange={(e) => setName(e.target.value)} />

            <input
                type='email'
                placeholder='Email'
                className='w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-600 outline-none '
                value={email}
                onChange={(e) => setEmail(e.target.value)} />

            <input
                type='password'
                placeholder='Password'
                className='w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-600 outline-none '
                value={password}
                onChange={(e) => setPassword(e.target.value)} />

            <button
                type='submit'
                className='w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-400 transition'>Signup</button>
        </form>
    )
}

export default Signup
