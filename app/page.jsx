"use client";
import { useEffect } from "react";
import Link from "next/link";
import { Button, message } from "antd";
export default function Home({ from }) {
  useEffect(() => {
    if (from === "/Pages/Dashboard.js") {
      message.success("you have back to Home");
    }
  }, [from]);
  return (
    <div className="home text-center mt-50">
      <h1 className="title text-3xl">welcome to student information</h1>
      <div className="button">
        <Link href="/Pages/Dashboard.js">
          <Button type="primary">Go to Dashboard</Button>
        </Link>
      </div>
    </div>
  );
}

