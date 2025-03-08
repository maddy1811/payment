import React, { useState } from "react";
import axios from "axios";
import { Heading } from "../components/Heading";
import { Inputbox } from "../components/Inputbox";
import { Button } from "../components/Button";
import { useSearchParams } from "react-router-dom";

export function SendMoney(){
    const [amount,setAmount] = useState(0);

    const [searchParams] = useSearchParams();
    const id = searchParams.get("id");
    const name = searchParams.get("name");
    console.log(id + "  " + name );
    console.log(localStorage.getItem("token"));

    return <div className="flex items-center justify-center min-h-screen bg-gray-100">
    <div className="bg-white shadow-lg p-6 rounded-xl text-center">
        <Heading heading={"Send Money"}/>
        <div className="p-6"></div>
        <div className="flex justify-between">
        <div className="flex">
        <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
            <div className="flex flex-col justify-center h-full text-xl">
                {name[0].toUpperCase()}
            </div>
        </div>
        <div className="flex flex-col justify-center h-full ml-4">
            {name}
        </div>
        </div>
        </div>
        <div className="p-2"></div>
        <div className="flex justify-between">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
        htmlFor="amount">
            Amount (in Rs)
        </label>
        </div>
        <Inputbox onValueChange={(e) => {setAmount(Number(e.target.value))}} type="number" placeholder={"Enter amount"}/>
        <Button label={"Transfer"} onClick={async () => {
            console.log("Sending transfer request:", { toacc: id, amount });

            try {
                const response = await axios.post("http://localhost:3000/api/v1/account/transfer", 
                    {toacc: id,amount}, 
                    { headers: { Authorization: "Bearer " + localStorage.getItem("token")}
                });

            console.log("Transfer success:", response.data);
            alert("Transfer successful!");

            } catch (e) {
                console.error("Transfer error:", e);
                alert(e.response?.data?.message || "Transfer failed.");
            }
        }} />

    </div>
    </div>
}