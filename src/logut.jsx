
import { Link, useNavigate } from "react-router-dom";
import { TOKEN_STORAGE_KEY, USER_DETAILS_STORAGE_KEY } from "./auth.js";

export default function Logout() {

  const navigate = useNavigate();

  const handleLogout = () => {


    localStorage.removeItem(TOKEN_STORAGE_KEY);
    localStorage.removeItem(USER_DETAILS_STORAGE_KEY);
    navigate("/login", { replace: true });

  };

  return (
    <main className="logout-page">
      <section className="logout-card" aria-labelledby="logout-title">
        <span className="logout-icon" aria-hidden="true">↗</span>
        <p className="logout-eyebrow">THE JOURNAL</p>
        <h1 id="logout-title">Logout</h1>
        <p className="logout-message">Are you sure you want to log out of your account?</p>
        <div className="logout-actions">
          <button className="logout-confirm" onClick={handleLogout}>Log out</button>
          <Link className="logout-cancel" to="/blogs">Stay logged in</Link>
        </div>
      </section>
    </main>
  );
}
