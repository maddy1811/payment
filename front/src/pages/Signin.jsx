import React from "react";
import { useState } from "react";
import axios from "axios";
import { Heading } from "../components/Heading";
import { Subheadng } from "../components/Subheading";
import { Inputbox } from "../components/Inputbox";
import { Button } from "../components/Button";
import { BottomComponent } from "../components/BottomComponent";
import { useNavigate } from "react-router-dom";

export function Signin() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(""); // Store error message
    const navigate = useNavigate();

    const handleSignin = async () => {
        try {
            const response = await axios.post("http://localhost:3000/api/v1/user/signin", {
                username,
                password
            });
            localStorage.setItem("token",response.data.token);
            console.log("Login successful:", response.data);
            setError(""); // Clear previous errors
            navigate("/signedin");

        } catch (e) {
            if (e.response) {
                setError(e.response.data.message || "Login failed. Please try again.");
            } else {
                setError("Network error, please check your connection.");
            }
        }
    };

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="bg-white shadow-lg p-6 rounded-xl text-center">
                <Heading heading={"SignIn"} />
                <Subheadng subheading={""} />

                <Inputbox onValueChange={(e) => setUsername(e.target.value)} label={"E-mail"} placeholder={"email"} />
                <Inputbox onValueChange={(e) => setPassword(e.target.value)} label={"Password"} placeholder={"password"} />

                {error && <div className="text-red-500 mt-2">{error}</div>} {/* Show error message */}

                <Button label={"sign in"} onClick={handleSignin} />
                
                <BottomComponent label={"Don't have an account?"} buttontext={"Signup"} changeto={"/signup"} />
            </div>
        </div>
    );
}
