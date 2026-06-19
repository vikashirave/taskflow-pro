import { BrowserRouter, Routes, Route } from "react-router-dom";

function DashboardPage() {
  return <h1>Dashboard Page</h1>;
}

function LoginPage() {
  return <h1>Login Page</h1>;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}