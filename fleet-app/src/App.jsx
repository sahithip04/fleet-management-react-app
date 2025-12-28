import { Routes, Route, Navigate} from "react-router-dom";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import { useState } from "react";

function App(){
  const [isAuth, setIsAuth]= useState(false);

  return (
    <Routes>
      <Route path="/" element={<Navigate to = "/login" />} />
      <Route path="/login" element={< Login setIsAuth={setIsAuth}  />} />
      <Route path="/admin" element={isAuth ? <Admin /> : <Navigate to ="/login" />}
      />

    </Routes>
  );
}

export default App;