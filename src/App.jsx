import { BrowserRouter, Routes, Route } from "react-router-dom";
import List from "./component/List";
import Creat from "./component/Creat";
import Edit from "./component/Edit";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<List />} />
                <Route path="/create" element={<Creat />} />
                <Route path="/edit/:id" element={<Edit />} />
            </Routes>
        </BrowserRouter>
    );
}