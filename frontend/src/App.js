import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./components/Login";
import Register from "./components/Register";
import Profile from "./components/Profile";
import EditProfile from "./components/EditProfile";
import UsersList from "./components/UsersList";
import Sidebar from "./components/Sidebar";
import PrivateRoute from "./components/PrivateRoute";
import ProductTable from "./components/ProductTable";
import AddProductForm from "./components/AddProductForm";
import ModifierProduit from "./pages/EditProduct";
import ReclamationForm from "./pages/ReclamationForm";
import MesReclamations from "./pages/MesReclamations";
import ToutesReclamations from "./pages/ToutesReclamations";
import LeadList from "./components/LeadList";
import AddLeadForm from "./components/AddLeadForm";
import StatistiquesLeads from "./components/StatistiquesLeads";
import "./assets/css/style.css";
import { useState } from 'react';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  return (
    <Router>
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <div
        style={{
          marginLeft: isSidebarOpen ? '240px' : '60px',
          transition: 'margin 0.3s ease',
          padding: '20px',
        }}
      >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* ✅ Routes protégées */}
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
        <Route
          path="/edit-profile/:id"
          element={
            <PrivateRoute>
              <EditProfile />
            </PrivateRoute>
          }
        />
        <Route
          path="/users-list"
          element={
            <PrivateRoute>
              <UsersList />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits"
          element={
            <PrivateRoute>
              <ProductTable />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits/ajouter"
          element={
            <PrivateRoute>
              <AddProductForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits/modifier/:id"
          element={
            <PrivateRoute>
              <ModifierProduit />
            </PrivateRoute>
          }
        />
        <Route
          path="/produits/reclamer/:id"
          element={
            <PrivateRoute>
              <ReclamationForm />
            </PrivateRoute>
          }
        />
        <Route
          path="/reclamations"
          element={
            <PrivateRoute>
              <MesReclamations />
            </PrivateRoute>
          }
        />
        <Route
          path="/reclamations/toutes"
          element={
            <PrivateRoute>
              <ToutesReclamations />
            </PrivateRoute>
          }
        />
        <Route path="/leads" element={<LeadList />} />
        <Route path="/leads/add" element={<AddLeadForm />} />
        <Route
          path="/leads/statistiques"
          element={
            <PrivateRoute>
              <StatistiquesLeads />
            </PrivateRoute>
          }
        />
      </Routes>
      </div>
    </Router>
  );
}

export default App;
