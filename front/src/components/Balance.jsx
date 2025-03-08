import React from "react";

export function Balance({amount}){
    return <div className="flex">
        <div className="font-bold text-lg ">your balance :</div>
        <div className="font-semibold text-lg ml-4">Rs{amount}</div>
    </div>
}