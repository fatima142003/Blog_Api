
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";
import { EndPoints_API } from "./api.js";
export default function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { state } = useLocation();

  // GET API
  useEffect(() => {
    const controller = new AbortController();

    async function loadBlogs() {
      try {
        const response = await axios.get(EndPoints_API.BLOGS.GET_ALL, {
          signal: controller.signal
        });

        const posts = response.data?.data;

        setBlogs(
          Array.isArray(posts)
            ? posts.filter((post) => post && typeof post === "object")
            : []
        );
      } catch (requestError) {
        if (!controller.signal.aborted && !axios.isCancel(requestError)) {
          setError(requestError.response?.data?.message || requestError.message || "Could not load blogs.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadBlogs();

    return () => controller.abort();
  }, []);

  if (loading) {
    return (
      <main className="container">
        <p>Loading blogs...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="container blogs-page">
        <p className="blog-action-error" role="alert">Error loading blogs: {error}</p>
      </main>
    );
  }

  return (
    <main className="container blogs-page">

      {state?.message && (
        <p role="status">{state.message}</p>
      )}

      <div className="blogs-heading">
        <div>
          <p className="blogs-eyebrow">THE JOURNAL</p>
          <h1>Blogs</h1>
        </div>
      </div>

      {blogs.length === 0 ? (
        <p className="empty-blogs">No blogs found.</p>
      ) : (
        <div className="blog-grid">

          {blogs.map((blog) => (
            <article className="blog-card" key={blog._id}>

              {blog.image && (
                <img
                  className="blog-card-image"
                  src={blog.image}
                  alt={blog.title || "Blog"}
                />
              )}

              <div className="blog-card-content">

                {blog.category && (
                  <p className="blog-category">
                    {blog.category}
                  </p>
                )}

                <>
                  <h2>{blog.title || "Untitled post"}</h2>

                  <p className="blog-description">{blog.description}</p>

                  {blog.author?.fullName && (
                    <p className="blog-author">By {blog.author.fullName}</p>
                  )}

                  <div className="blog-card-actions">
                    <Link className="blog-button blog-button-primary" to={`/put-blog/${blog._id}`}>
                      Edit
                    </Link>
                    <Link className="blog-button blog-button-danger" to={`/delete/${blog._id}`}>
                      Delete
                    </Link>
                  </div>
                </>

              </div>
            </article>
          ))}

        </div>
      )}

    </main>
  );
}
