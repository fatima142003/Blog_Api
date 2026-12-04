import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import "./putBlog.css";
import { getAuthToken } from "./auth.js";
import { EndPoints_API } from "./api.js";

export default function UpdateBlog() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({ title: "", description: "", category: "" });
  const [originalForm, setOriginalForm] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");


  useEffect(() => {
    const controller = new AbortController();

    const fetchBlog = async () => {
      try {
        const response = await axios.get(EndPoints_API.BLOGS.GET_ALL, { signal: controller.signal });
        const posts = Array.isArray(response.data?.data) ? response.data.data : [];
        const post = posts.find((item) => item?._id === id);

        if (!post) throw new Error("Blog not found.");

        const blogData = {
          title: post.title || "",
          description: post.description || "",
          category: post.category || "",
        };
        setForm(blogData);
        setOriginalForm(blogData);
      } catch (err) {
        if (!controller.signal.aborted) {
          setError(err.response?.data?.message || err.message || "Could not load this blog.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchBlog();
    return () => controller.abort();
  }, [id]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const updatedFields = Object.fromEntries(
        Object.entries(form).filter(([key, value]) => value !== originalForm[key])
      );

      if (Object.keys(updatedFields).length === 0) {
        setError("No changes detected.");
        return;
      }

      const token = getAuthToken();
      if (!token) throw new Error("Please log in before updating a blog.");

      await axios.patch(`${EndPoints_API.BLOGS.UPDATE}/${id}`, updatedFields, {
        headers: { Authorization: `Bearer ${token}` },
      });

      navigate("/blogs", { state: { message: "PATCH request successful." } });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not update this blog.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <main className="update-blog-page">
      <section className="update-blog-card">
        <p className="add-blog-eyebrow">PATCH REQUEST</p>
        <h1>Update Blog</h1>

        {loading ? (
          <p>Loading blog...</p>
        ) : error && !originalForm.title ? (
          <p className="add-blog-error" role="alert">{error}</p>
        ) : (
          <form className="add-blog-form" onSubmit={handleSubmit}>
            <label htmlFor="title">Title</label>
            <input id="title" name="title" value={form.title} onChange={handleChange} required />

            <label htmlFor="description">Description</label>
            <textarea id="description" name="description" value={form.description} onChange={handleChange} required />

            <label htmlFor="category">Category</label>
            <input id="category" name="category" value={form.category} onChange={handleChange} />

            {error && <p className="add-blog-error" role="alert">{error}</p>}

            <button className="add-blog-submit" type="submit" disabled={saving}>
              {saving ? "Updating..." : "Update with PATCH"}
            </button>
          </form>
        )}

        <p><Link to="/blogs">Back to Blogs</Link></p>
      </section>
    </main>
  );
}
