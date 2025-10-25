import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

function Login({onClose}) {
    const { login } = useAuth();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

   const handleLogin = e => {
    e.preventDefault();
    try {
      login({ email, password });
      alert("Login successful");
      onClose();
    } catch (err) {
      alert(err.message);
    }
  };

    

    return (
        <form onSubmit={handleLogin} className='space-y-5'>
            <h2 className='text-2xl font-bold text-center text-indigo-600'>Login</h2>
            <input
                type='email'
                placeholder='Email'
                className='w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none'
                onChange={(e) => setEmail(e.target.value)}
                value={email} 
                required
                />

            <input
                type='password'
                placeholder='Password'
                className='w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-indigo-500 outline-none'
                onChange={(e) => setPassword(e.target.value)}
                value={password} 
                required 
                />
            
            <button
            type='submit'
            className='w-full py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-400 transition'>Login</button>
        </form>
    )
}

export default Login
