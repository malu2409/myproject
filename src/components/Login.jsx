import React,{useEffect, useState} from 'react';
import './Login.css';
// import axios from "axios";
import {useNavigate} from "react-router-dom";  
import { FaUser } from "react-icons/fa"; 
import { IoEye, IoEyeOff  } from "react-icons/io5";
// import bgImage from "../components/Assets/background.jpeg";

const Login = () => {
  const [username, setUsername]=useState("");
  const[password, setPassword]=useState("");
  const[showPassword, setShowPassword]=useState(false);
  const navigate=useNavigate();

  useEffect(()=>{
    if
    (localStorage.getItem("token")){
      navigate("/Home");
    }
  }, [navigate]);
  // const validataPassword=(password)=>{
  //   const regex=/^(?=.[A-Z])(?=.[a-z])(?=.\d)(?=.[!@#$%^&*()_+\-={}[\]|:;"'<>,.?/~`]).{10}$/;
  //   return regex.test(password);
  
  // }
 
  const handleLogin=(e)=>{
    e.preventDefault();
    if (!username || !password){
      alert("please enter username & password");
      return;
    }
    const regex=/^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-={}[\]|:;"'<>,.?/~`]).{10}$/;
    
  
    if(!regex.test(password)){
      alert("Password must contain:/n-1 Capital letter\n- 1 small letter\n- 1 number\n- 1 Special character\n- Exactly 10 characters long");
      return;
    }

      function generateToken(length){
        let result='';
        const characters='ABCDEFCHIJKLMNOPQRSTUVWXYZ012345678-_';
        const charactersLength=characters.length;
        for(let i=0; i<length; i++){
          result +=
          characters.charAt(Math.floor(Math.random()*charactersLength));
        }
        return result;
      }
      const token=generateToken(200);
      localStorage.setItem("token", token);
      localStorage.setItem("username",username);
      alert(`Welcome ${username}` )

      navigate("/Home");
    
    };
  
  

  return (
    <div className="login-page-bg">
    <div className="wrapper">
     {/* <form action=""> */}
      
      <h1>Login</h1>
       
        <form onSubmit={handleLogin}>
        <div className="input-box">
          <input type="text" placeholder="username"  value={username ||""} onChange={(e)=> setUsername(e.target.value)} required/>
          <FaUser  className="icons"/>
          </div>
          <div className="input-box">
          <input type={showPassword ? "text":"password"} placeholder="password" value={password ||""} onChange={(e)=> setPassword(e.target.value)} required/>
          
          <span className="icons"
          onClick={()=>setShowPassword(!showPassword)}>{showPassword ? <IoEye /> : <IoEyeOff />}</span>
          </div>
        <div className="remember-forgot">
          <label> <input type="checkbox" />Remember me</label>
          <a  href="#"> Forgotpassword</a>
         </div>

          <div className="login-btn-container">
          <button type=" submit">Login</button>
          </div>
          </form>
          <div className="register-link">
            <p>Don't have an account? <a href="#">Register </a></p>
          </div>

        
         {/* </form> */}
    </div>
    </div>
  )
}

export default Login; 