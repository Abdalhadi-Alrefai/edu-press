"use client";
import React, { FormEvent, useState } from "react";
import PasswordInput from "../elements/PasswordInput/PasswordInput";
import Button from "../elements/Button/Button";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { login } from "@/redux/slices/authSlice";
import Link from "next/link";

const Login = () => {
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { isAuthenticated, currentUser } = useSelector(
    (state: RootState) => state.auth
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    dispatch(login({ emailOrUsername, password }));
  };
  return (
    <div className="Login w-1/2 p-7 max-md:w-full">
      <h1 className="text-3xl font-semibold font-exo text-black mb-7">Login</h1>
      <form action="" method="post" onSubmit={handleSubmit}>
        <div className="w-full flex-col flex gap-5">
          <div className="input">
            <input
              type="text"
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              className="w-full h-12 rounded-lg border border-grey px-4 outline-none"
              placeholder="Email or username*"
              required
            />
          </div>
          <PasswordInput
            placeholder={"Password*"}
            value={password}
            onChange={(value) => setPassword(value)}
          />
        </div>
        <div className="remember flex gap-1 my-5 ">
          <input type="checkbox" name="rememberMe" id="remember" />
          <label htmlFor="remember">Remember me</label>
        </div>
        <Button buttonText={"Login"} className={"w-full mb-5"} />
        {isAuthenticated && (
          <p className="text-green-600">Welcome {currentUser?.username}<Link href="/courses"></Link></p>
          
        )}
        {!isAuthenticated && currentUser === null && (
          <p className="text-red-600">Invalid credentials</p>
        )}
        <a href="" className="text-lg text-black ">
          Lost your password?
        </a>
      </form>
    </div>
  );
};

export default Login;
