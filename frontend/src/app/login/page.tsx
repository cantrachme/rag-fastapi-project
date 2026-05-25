"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginPage() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {

    try {

      const response = await api.post(
        "/login",
        {
          email,
          password
        }
      );

      localStorage.setItem(
        "token",
        response.data.access_token
      );

      alert("Login successful");

      router.push("/dashboard");

    } catch (error: any) {

      console.log(
        "Login error:",
        error.response
      );

      alert(
        JSON.stringify(
          error.response?.data
        )
      );

    }

  }

  return (

    <div className="h-screen flex justify-center items-center">

      <div className="w-96 border rounded p-6">

        <h1 className="text-2xl font-bold mb-4">
          Login
        </h1>

        <input
          type="text"
          placeholder="Email"
          className="w-full border p-2 mb-4"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-2 mb-4"
          value={password}
          onChange={(e) =>
            setPassword(e.target.value)
          }
        />

        <button
          onClick={handleLogin}
          className="w-full border p-2 rounded"
        >
          Login
        </button>

      </div>

    </div>

  );

}