
import { useParams, Link } from "react-router-dom";
import { type blogType } from "../types/Types";

interface BlogPageDetailsProps {
  blogs: blogType[];
}

function BlogDetailsPage({ blogs }: BlogPageDetailsProps) {
  const { slug } = useParams();
  const blog = blogs.find((blog) => blog.slug === slug);

  if (!blog) return <h2>Post not found: {slug}</h2>;

  return (
    <main>
      <Link to="/blog">Back to blog</Link>
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>
    </main>
  );
}

export default BlogDetailsPage;