import { Navigate, Route, Routes } from "react-router-dom";
import { useAppContext } from "./context/AppContext.jsx";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home.jsx";
import Auth from "./pages/Auth.jsx";
import Create from "./pages/Create.jsx";
import Plans from "./pages/Plans.jsx";

function ProtectedRoute({ children }) {
  const { token } = useAppContext();
  return token ? children : <Navigate to="/login" replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Auth />} />
        <Route path="plans" element={<Plans />} />
        <Route path="create" element={<ProtectedRoute><Create /></ProtectedRoute>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
