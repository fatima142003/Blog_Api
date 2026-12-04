import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { getAuthToken } from "./auth.js";
import { EndPoints_API } from "./api.js";


export default function DeleteBlog() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchBlog = async () => {
      try {
        const response = await axios.get(EndPoints_API.BLOGS.GET_ALL, {
          signal: controller.signal,
        });

        const posts = Array.isArray(response.data?.data)
          ? response.data.data
          : [];

        const post = posts.find((item) => item?._id === id);

        if (!post) {
          throw new Error("Blog not found.");
        }

        setBlog(post);
      } catch (err) {
        if (!controller.signal.aborted) {
          console.error(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchBlog();

    return () => controller.abort();
  }, [id]);

  const handleDelete = async () => {
    setDeleting(true);

    try {
      const token = getAuthToken();
      if (!token) throw new Error("Please log in before deleting a blog.");

      await axios.patch(`${EndPoints_API.BLOGS.UPDATE}/${id}`,{isDeleted:true}, {

        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      navigate("/blogs", {
        state: {
          message: "DELETE request successful.",
        },
      });
    } catch (err) {
      console.error(err);
      setDeleting(false);
    }
  };

  return (
    <main className="delete-blog-page">
      <section className="delete-blog-card">
        <p className="delete-blog-eyebrow">DELETE REQUEST</p>

        <h1>Delete Blog</h1>

        {loading ? (
          <p>Loading blog...</p>
        ) : !blog ? (
          <p>Blog not found.</p>
        ) : (
          <>
            <p>Are you sure you want to delete this blog?</p>

            <div className="delete-blog-preview">
              <h2>{blog.title}</h2>
              {blog.category && <span>{blog.category}</span>}
              <p>{blog.description}</p>
            </div>

            <p className="delete-blog-warning">This cannot be undone.</p>

            <div className="delete-blog-actions">
              <button
                className="delete-blog-confirm"
                type="button"
                onClick={handleDelete}
                disabled={deleting}
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>

              <button
                className="delete-blog-cancel"
                type="button"
                onClick={() => navigate("/blogs")}
                disabled={deleting}
              >
                Cancel
              </button>
            </div>
          </>
        )}

        <p>
          <Link to="/blogs">Back to Blogs</Link>
        </p>
      </section>
    </main>
  );
}
