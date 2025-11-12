import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import './Login.css'
function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();  
    
    const handleSubmit = (event) => {
        event.preventDefault();
        
        const correctPassword = "12345";
        
        if (password === correctPassword) {
            localStorage.setItem('userEmail', email);
            console.log(" Login Successful!");
            alert("Login Successful!");
            navigate('/home');  
        } else {
            console.log(" Wrong Password!");
            alert("Invalid email or password");
        }
    };
    
    return (
        <div className='loginbox'>
            <div className='heading'>
                <h1>Personal-Task-Manager</h1>
            </div>
            <h1>Sign in </h1>
            <form className='loginform'>
                <label> 
                    Email 
                    <input 
                        type='email' 
                        placeholder='username@gmail.com' 
                        value={email} 
                        onChange={(event) => setEmail(event.target.value)}
                        required
                    />
                </label>
                <label>
                    Password
                    <input 
                        type="password" 
                        placeholder='Enter your password' 
                        value={password} 
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </label>
                <button type='submit' onClick={handleSubmit}>Login</button>
            </form>
        </div>
    );
}

export default Login;