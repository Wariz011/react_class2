import { useState } from 'react'
import './App.css'

function Registerform() {
    let [Name, setName] = useState("");
    let [email, setemail] = useState("");
    let [password, setpassword] = useState("");
    let [confarmpassword, setconfarmPassword] = useState("");
    let [error, setError] = useState("");
    let [success, setSuccess] = useState("")
    function handlesubmit(event){
      event.preventDefault()
      if(Name === "" || email === "" || password === "" || confarmpassword === ""){
        setError("Empty (All fileds are required)");
        setTimeout(function(){
          setError("")
        }, 3000)
        return;
      }
      if(!email.includes("@" || ".")){
        setError("User should check Email cearfully");
        setTimeout(function(){
          setError("")
        }, 3000)
        return;
      }
      if(password.length > 6){
        setError("Incorrect password");
        setTimeout(function(){
          setError("")
        }, 3000)
        return;
      }
      if(password !== confarmpassword){
        setError("Password must be the same")
        setTimeout(function(){
          setError("")
        }, 3000)
        return;
      }
      setName("");
      setemail("");
      setpassword("");
      setconfarmPassword("");
      setSuccess("Registration successful");
      setTimeout(function(){
        setSuccess("")
      }, 3000)
      return;
    }
  return(
    <div className='form-container'>
      <div className='register_content_img'>
        <h2 className='form-heading'>Registration</h2>
      <form onSubmit={handlesubmit}>
        <div className="form-result">
          {
            error !== "" && (<div className="error">{error}</div>)
          }
          {
            success !== "" && (<div className="success">{success}</div>)
          }
        </div>
      <div className='name'>
        <input type="text" className='input' placeholder='User first name' value={Name} onChange={function(event){
          setName(event.target.value);
        }}/>
      </div>
      <div className="email">
        <input type="text" className='input' placeholder = 'User Email' value={email} onChange={function(event){
          setemail(event.target.value)
        }}/>
      </div>
      <div className="password">
        <input type="password" className='input' placeholder='User passcode' value={password} onChange={function(event){
          setpassword(event.target.value)
        }}/>
      </div>
      <div className="confarm-passcode">
        <input type="password" className='input' placeholder='Confarm passcode' value={confarmpassword} onChange={event => {
          setconfarmPassword(event.target.value)
        }}/>
      </div>
      <div className="click-button">
        <button type='submit' className='clickbutton'>Resgister</button>
      </div>
      </form>
      </div>
    </div>
  );
}

export default Registerform;
