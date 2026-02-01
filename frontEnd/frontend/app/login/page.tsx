"use client";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useLogin } from "@/hooks/useLogin";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const mutation = useLogin();

  const handleSubmit = () => {
    mutation.mutate({ email, password });
    setEmail("");
    setPassword("");
  };

  return (
    <div className="flex flex-col bg-amber-200">
      <p className="text-center">welcome to log page</p>
      <input
        type="email"
        required
        value={email}
        placeholder="enter your email"
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        required
        value={password}
        placeholder="enter your password"
        onChange={(e) => setPassword(e.target.value)}
      />
      <input type="submit" onClick={handleSubmit} />
    </div>
  );
}
