import React from "react";
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import { Signin } from "./pages/Signin";
import { Signup } from "./pages/Signup";
import { Signedin } from "./pages/Signedin";
import { SendMoney } from "./pages/SendMoney";

function App() {
  return (
   <BrowserRouter>
    <Routes>
    <Route path="" element={<Signup/>} />
      <Route path="/signup" element={<Signup/>} />
      <Route path="/signin" element={<Signin/>} />
      <Route path="/signedin" element={<Signedin/>} />
      <Route path="/sendmoney" element={<SendMoney user={"Irfan"}/>}/>
    </Routes>
   </BrowserRouter>
  );
}

export default App;
