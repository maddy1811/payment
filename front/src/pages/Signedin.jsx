import React from "react";
import { Appbar } from "../components/Appbar";
import { Balance } from "../components/Balance";
import { Userscomp } from "../components/Userscomp";

export function Signedin(){
    return <>
        <Appbar />
        <Balance amount={10000}/>
        <Userscomp />
    </>
}