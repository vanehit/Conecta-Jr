import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Pages/Home";
import Consejos from "./Pages/Consejos";
import ConectaEnCorto from "./Pages/ConectaEnCorto"
import Contacto from "./Pages/Contacto";
import Login from "./Pages/Login/Login";
import Signup from "./Pages/Signup/Signup";
import MainLayout from "./layouts/MainLayout";
import AuthLayout from "./layouts/AuthLayout";
import Roadmap from "./Pages/Roadmap";
import Lab from "./Pages/Lab";
import LabChallenge from "./Pages/LabChallenge";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Layout principal */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/consejos" element={<Consejos />} />
          <Route path="/conecta-en-corto" element={<ConectaEnCorto />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/lab" element={<Lab />} />
          <Route path="/lab/desafio/:slug" element={<LabChallenge />} />
        </Route>

        {/* Layout auth (sin navbar) */}
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
