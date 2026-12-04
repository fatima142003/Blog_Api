import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "./add.css";
import { getAuthToken } from "./auth.js";
import { EndPoints_API } from "./api.js";

export default function AddBlog() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", description: "", category: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");

    try {
      const token = getAuthToken();
      if (!token) throw new Error("Please log in before adding a blog.");

      await axios.post(EndPoints_API.BLOGS.ADD, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/blogs", { state: { message: "Blog added successfully." } });
    } catch (requestError) {
      setError(requestError.response?.data?.message || requestError.message || "Failed to add blog.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="add-blog-page">
      <section className="add-blog-card">
        <p className="add-blog-eyebrow">THE JOURNAL</p>
        <h1>Add New Blog</h1>
        <p className="add-blog-intro">Share a new story with your readers.</p>
        <form className="add-blog-form" onSubmit={handleSubmit}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          type="text"
          name="title"
          placeholder="Enter blog title"
          value={formData.title}
          onChange={handleChange}
          required
        />

        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          placeholder="Enter description"
          value={formData.description}
          onChange={handleChange}
          required
        />

        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          name="category"
          placeholder="Enter category"
          value={formData.category}
          onChange={handleChange}
          required
        />


        {error && <p className="add-blog-error" role="alert">{error}</p>}
        <button className="add-blog-submit" type="submit" disabled={loading}>
          {loading ? "Adding..." : "Add Blog"}
        </button>
      </form>
      </section>
    </main>
  );
}
