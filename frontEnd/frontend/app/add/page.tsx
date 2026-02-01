"use client";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
import { userApi } from "@/lib/API";
import { userDataType } from "@/lib/API";
import { useAddUsers } from "@/hooks/useAddusers";

export default function Add() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [age, setAge] = useState("");

  const Mutation = useAddUsers();

  const handleSubmit = (e: any) => {
    e.preventDefault();
    Mutation.mutate({ name, email, password, age });
    setName("");
    setEmail("");
    setPassword("");
    setAge("");
  };
  return (
    <form onSubmit={handleSubmit} className="flex flex-col bg-amber-300">
      <input
        type="text"
        placeholder="Name"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="text"
        placeholder="password"
        required
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <input
        type="number"
        placeholder="Age"
        min="1"
        max="120"
        required
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <button type="submit">submit</button>
    </form>
  );
}
