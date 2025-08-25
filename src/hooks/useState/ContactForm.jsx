import "./index.css";
import { useState } from "react";

export const ContactForm = () =>{
  const[username , setUsername] = useState();
  const[email, setEmail] = useState();
  const[message, setMessage] = useState("");

  const handleFormSubmit = (event) =>{
    event.preventDefault();
    const contactData={
      username,
      email,
      message,
    };

    console.log(contactData);
  }


  


  return(
    <>
    <div className="container">
      <div className="card">
        <h1>Contact Form</h1>
        <form onSubmit = {handleFormSubmit}>
          <label htmlFor="username">Username</label>
          <input type="text" name="username" required autoComplete="off" value={username} onChange={(event) => setUsername(event.target.value)} />

          <label htmlFor="email">Email</label>
          <input type="text" name="email" required autoComplete="off" value={email} onChange={(event) => setEmail(event.target.value)} />

          <label htmlFor="message">Message</label>
          <textarea type="password" name="message" required autoComplete="off" rows="6" value={message} onChange={(event) => setMessage(event.target.value)}  />


            <button type="submit" >Send Message</button>
        </form>

        
      </div>
    </div>
    </>
  )
}