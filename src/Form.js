 
 import { useState, useRef } from "react";
 function Form(){
 
 const [email, setEmail] = useState("");
    const pwd = useRef("");
    const [errors, setErrors] = useState({email: "", password: ""});
    const emailPattern = /^[a-zA-Z0-9.%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    function handleLogin(){
      if(email.trim() === ""){
        setErrors((prev) => ({...prev, email: "Email is required"}));
      }
      else if(!emailPattern.test(email)){
        setErrors((prev) => ({...prev, email: "Email is not valid"}));
      }
      else{
        setErrors((prev) => ({...prev, email: ""}));
      }
      if(pwd.current.value.trim() === ""){
        setErrors((prev) => ({...prev, password: "Password is required"}));
      }
      else if(pwd.current.value.trim().length < 6){
        setErrors((prev) => ({...prev, password: "Password must be at least 6 characters"}));
      }
      else{
        setErrors((prev) => ({...prev, password: ""}));
      }

    }
  
    return(
      <>
      <div className="border w-25 mt-5 m-auto p-3">
        <h2 className="text-primary text-center">Login</h2>
        <div className="mt-3">
        <label>Email</label>
        <input type="email" className="form-control mb-3" value={email} onChange={(e) => setEmail(e.target.value)}></input>
        {errors.email && <p className='text-danger'>{errors.email}</p>}
        <label>Password</label>
        <input type="password" className="form-control mb-3" ref={pwd}></input>
        {errors.password && <p className='text-danger'>{errors.password}</p>}
        </div>
        <div>
          <button className="btn btn-primary w-100" onClick={handleLogin}>
            Login</button>
        </div>
      </div>
      </>
    )
 }
 export default Form;