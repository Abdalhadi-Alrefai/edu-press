"use client"
import React, { useState } from "react";
import PasswordInput from "../elements/PasswordInput/PasswordInput";
import Button from "../elements/Button/Button";
import { useDispatch } from "react-redux";
import { register } from "@/redux/slices/authSlice";



const Register = () => {
  const [email, setEmail] = useState("")
  const [username, setUserName] = useState("")
  const [password, setPassword] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = (e: React.FormEvent)=> {
    e.preventDefault();
    dispatch(register({email, username, password}))
  }
  
  return (
    <div className="Register w-1/2 p-7 max-md:w-full">
      <h1 className="text-3xl font-semibold font-exo text-black mb-7">
        Register
      </h1>
      <form action="" method="post" onSubmit={handleSubmit}>
        <div className="w-full flex-col flex gap-5">
          <div className="input">
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-12 rounded-lg border border-grey px-4 outline-none"
              placeholder="Email*"
            />
          </div>
          <div className="input">
            <input
              type="text"
              value={username}
              onChange={(e) => setUserName(e.target.value)}
              className="w-full h-12 rounded-lg border border-grey px-4 outline-none"
              placeholder="Username*"
            />
          </div>
          <PasswordInput placeholder={"Password*"} value={password} onChange={(value) => setPassword(value)}/>
          <PasswordInput placeholder={"Confirm Password*"} value={password} onChange={(value) => setPassword(value)}/>
        </div>
        <Button buttonText={"Register"} className={"w-full mt-5"} />
      </form>
    </div>
  );
};

export default Register;
