import { BrowserRouter, Link, Navigate, Route, Routes, useLocation ,NavLink} from "react-router-dom";

import Blogs from "./Blogs.jsx";
import AddBlog from "./add.jsx";
import Login from "./login.jsx";
import Register from "./register.jsx";
import PutBlog from "./PutBlog.jsx";
import DeleteBlog from "./Delete.jsx";
import Logout from "./logut.jsx";
import { getAuthToken } from "./auth.js";
import "./App.css";

function RequireAuth({ children }) {
  return getAuthToken() ? children : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const signedIn = Boolean(getAuthToken());
  const location = useLocation();

  return <>
      <header className="site-header">
      

        <nav aria-label="Main navigation">
          {signedIn ? <>
            <NavLink to="/blogs">Blogs</NavLink>
         

            <NavLink to="/add-blog">Add Blog</NavLink>
            <NavLink to="/logout">Logout</NavLink>
          </> : <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>}
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Navigate to={signedIn ? "/blogs" : "/login"} replace />} />
        <Route path="/login" element={signedIn ? <Navigate to="/blogs" replace /> : <Login />} />
        <Route path="/logout" element={<RequireAuth><Logout /></RequireAuth>} />
        <Route path="/register" element={signedIn ? <Navigate to="/blogs" replace /> : <Register />} />
        <Route path="/blogs" element={<RequireAuth><Blogs key={location.key} /></RequireAuth>} />
        <Route path="/put-blog/:id" element={<RequireAuth><PutBlog /></RequireAuth>} />
        <Route path="/delete/:id" element={<RequireAuth><DeleteBlog /></RequireAuth>} />
        <Route path="/add-blog" element={<RequireAuth><AddBlog /></RequireAuth>} />
        <Route path="*" element={<Navigate to={signedIn ? "/blogs" : "/login"} replace />} />
      </Routes>
    </>;
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
