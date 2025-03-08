import React from "react";
export function Inputbox({label,placeholder,onValueChange}){
    return <>
        <div className="text-sm font-medium text-left py-2">{label}</div>
        <input onChange={onValueChange} placeholder={placeholder} className="w-full px-2 py-1 border rounded border-slate-200" ></input>
    </>
}