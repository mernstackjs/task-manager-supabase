import { Link, Navigate, Route, Routes, useNavigate } from "react-router";
import Auth from "./pages/auth";
import TasksPage from "./pages/Tasks";
import { useApp } from "./context/app_context";
import { supabase } from "./lib/supabase";

export default function App() {
  const { user } = useApp();
  const navigate = useNavigate();
  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="p-5">
      {user && (
        <div className=" flex justify-between items-center p-1 ">
          <span>Login by: {user?.email}</span>
          <button
            onClick={handleLogout}
            className="bg-red-950 text-white p-2 rounded-md"
          >
            Logout
          </button>
        </div>
      )}
      <header className="flex justify-between items-center p-2">
        {user && (
          <button
            className="border p-2 rounded-md"
            onClick={() => navigate(-1)}
          >
            Back ONe
          </button>
        )}
        <nav className="flex space-x-2">
          {!user && <Link to="/auth">Get-Start</Link>}
          {user && <Link to={"/"}>Tasks</Link>}
        </nav>
      </header>

      <Routes>
        <Route path="/auth" element={!user ? <Auth /> : <Navigate to="/" />} />
        <Route
          path="/"
          element={user ? <TasksPage /> : <Navigate to="/auth" />}
        />

        <Route
          path="*"
          element={
            <div className="flex flex-col space-y-4 justify-center items-center min-h-screen">
              <h1 className="text-4xl font-extrabold">Not Found</h1>
              <button
                className="underline text-2xl hover:text-red-700 cursor-pointer"
                onClick={() => navigate(-1)}
              >
                Back ONe
              </button>
            </div>
          }
        />
      </Routes>
    </div>
  );
}
