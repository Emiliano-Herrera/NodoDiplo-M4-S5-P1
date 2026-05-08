import { Routes, Route } from "react-router-dom";
import Navbar from "../components/Navbar";
import Home from "../components/pages/Home";
import ItemList from "../components/pages/ItemList";
import ItemDetail from "../components/pages/ItemDetail";
import ItemCreate from "../components/pages/ItemCreate";
import ItemEdit from "../components/pages/ItemEdit";
import NotFound from "../components/pages/NotFound";

const AppRouter = () => (
  <>
    <Navbar />
    <main>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/items" element={<ItemList />} />
        <Route path="/items/create" element={<ItemCreate />} />
        <Route path="/items/:id" element={<ItemDetail />} />
        <Route path="/items/:id/edit" element={<ItemEdit />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </main>
  </>
);

export default AppRouter;
