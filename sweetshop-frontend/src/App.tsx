import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar";
import { ProtectedRoute, AdminRoute } from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import AdminPage from "./pages/AdminPage";
import SweetFormPage from "./pages/SweetFormPage";
import RestockPage from "./pages/RestockPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminPage />
            </AdminRoute>
          }
        >
          <Route
            path="sweets/new"
            element={
              <AdminRoute>
                <SweetFormPage mode="create" />
              </AdminRoute>
            }
          />
          <Route
            path="sweets/:id/edit"
            element={
              <AdminRoute>
                <SweetFormPage mode="edit" />
              </AdminRoute>
            }
          />
          <Route
            path="sweets/:id/restock"
            element={
              <AdminRoute>
                <RestockPage />
              </AdminRoute>
            }
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </div>
  );
}
