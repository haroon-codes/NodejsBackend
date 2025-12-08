"use client";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const createUser = async (userData: any) => {
  const response = await axios.post(
    "http://localhost:3001/api/users",
    userData
  );
  return response.data;
};

export default function Add() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");

  const Mutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      alert("user Created successfully");
      setName("");
      setEmail("");
      setAge("");
    },
    onError: (error) => {
      alert("Failed to create user");
      console.log(error);
    },
  });

  const handleSubmit = (e: any) => {
    e.preventDefault();
    Mutation.mutate({ name, email, age });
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
