import "./index.css";
import { useState } from "react";



export const RegistrationFormReact = () =>{
 
  const[user , setUser] = useState({
    firstName : "",
    lastName : "",
    email : "",
    password: "",
    phoneNumber: "",

  })
   const handleInputChange = (e) => {
    const { name, value } = e.target;
     setUser((prev) => ({ ...prev, [name]: value}));
   };


 const handleFormSubmit = (event) =>{
  event.preventDefault();

 }

 const handleSubmitButton = (e) => {
   e.preventDefault(); 
  alert(`${user.firstName} {user.lastName} your account has been created`);

 setUser({
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      phoneNumber: "",
    });
 
  
 }


  return(
    <>
    <form onSubmit={handleFormSubmit}>
      <div className="container">
        <h1>Sign Up</h1>
        <p>Please fill in this form to create an account</p>

        <label htmlFor="firstName">
          <b>First Name</b>
        </label>
        <input type="text" name="firstName" placeholder="Enter firstName" required value={user.firstName} onChange={handleInputChange} />

        <label htmlFor="lastName">
          <b>Last Name</b>
          </label>
          <input type="text" name="lastName" placeholder="Enter lastName" required  value={user.lastName} onChange={handleInputChange} />

          <label htmlFor="email">
            <b>Email</b>
          </label>
          <input type="text" name="email" placeholder="Enter Email required " required value={user.email} onChange={handleInputChange} />

          <label htmlFor="password">
            <b>Password</b>
          </label>
          <input type="password" name="password" placeholder="Enter Password" required  value={user.password} onChange={handleInputChange} />

          <label htmlFor="phone">
            <b>Phone Number</b>
          </label>
          <input type="phone" name="phoneNumber" placeholder="8796452311" required value={user.phoneNumber} onChange={handleInputChange} />

          <p>By creating an account you agree to our <a href="#" style={{color:"dodgerblue"}}>Terms & Privacy</a></p>

          <div className="clearFix">
            <button type="submit" className="btn" onClick={handleSubmitButton}>
              Sign Up
            </button>
          </div>
      </div>
    </form>

    <section className="summary" style={{textAlign:"center" , marginTop:"40px"}}>
      <p>Hello, my name is <span>{user.firstName} {user.lastName}</span>. My email address is <span>{user.email}</span> and my phone number is <span>{user.phoneNumber}</span>.</p>
    </section>
    </>
  )
}