import React from "react";
import { useState } from "react";
import { Heading } from "../components/Heading";
import { Subheadng } from "../components/Subheading";
import { Inputbox } from "../components/Inputbox";
import { Button } from "../components/Button";
import { BottomComponent } from "../components/BottomComponent";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export function Signup(){
  const[firstname,setFirstname] = useState("");
  const[lastname,setLastname] = useState("");
  const[username,setUsername] = useState("");
  const[password,setPassword] = useState("");
  const navigate = useNavigate();

  const handlesignup = async () => {
    try{
      const response = await axios.post("http://localhost:3000/api/v1/user/signup",{
        firstname,
        lastname,
        username,
        password
      })
      localStorage.setItem("token",response.data.token);
      console.log("Login successful:", response.data);
      navigate("/signedin");
    }catch(e){
      alert("sign up failed");
    }
  }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
          <div className="bg-white shadow-lg p-6 rounded-xl text-center">
            <Heading heading={"SignUp"}/>

            <Subheadng subheading={"If this project looks easy to you try making it yourself"}/>

            <Inputbox onValueChange={(e) => {setFirstname(e.target.value)}} 
              label={"First Name"} placeholder={"write first name"}/>

            <Inputbox onValueChange={(e) => {setLastname(e.target.value)}} 
              label={"Last Name"} placeholder={"write last name"}/>

            <Inputbox onValueChange={(e) => {setUsername(e.target.value)}}
              label={"E-mail"} placeholder={"email"}/>

            <Inputbox onValueChange={(e) => {setPassword(e.target.value)}}
              label={"Password"} placeholder={"password"}/>

            <Button label={"sign up"} 
              onClick={handlesignup}/>

            <BottomComponent label={"Already have an account?"} buttontext={"signin"} changeto={"/signin"}/>
          </div>
        </div>
      );
} 