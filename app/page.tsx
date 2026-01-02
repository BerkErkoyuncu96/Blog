import BlogCard from "../components/blogcard";
import styles from "./style.module.css";

interface BlogCardProps {
  post: {
    id: number;
    title: string;
    content: string;
  };
}
async function getPosts() {
  const res = await fetch("https://dummyjson.com/posts?limit=10");
  return await res.json();
}

export default async function Home() {
  const { posts } = await getPosts();
  console.log(posts);

  return (
    <div className={styles.blogsContainer}>
      {posts.map((post) => (
        <BlogCard key={post.id} post={post} {...post} />
      ))}
    </div>
  );
}
