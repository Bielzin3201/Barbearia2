import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/login";
import SignUp from "../pages/signup";

function Router() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/SignUp/:idUser" element={<SignUp />} />
            </Routes>  
        </BrowserRouter>

    );
}

export default Router;