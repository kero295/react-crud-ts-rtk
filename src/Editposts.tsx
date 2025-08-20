import { useParams } from "react-router-dom";
import type { post } from "./redux/postsSlice";
import { useState, useEffect } from "react";

interface Props {
  posts: post[];
  handleEdit: (id: number, title: string, body: string) => void;
}

const Editposts = ({ posts, handleEdit }: Props) => {
  const { id } = useParams<{ id: string }>();
  const post = posts.find((p) => p.id.toString() === id);

  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");

  useEffect(() => {
    if (post) {
      setEditTitle(post.title);
      setEditBody(post.body);
    }
  }, [post]);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (id) handleEdit(Number(id), editTitle, editBody);
  };

  if (!post) return <p className="text-center mt-8">Post not found</p>;

  return (
    <main className="max-w-2xl mx-auto mt-10 p-4">
      <h2 className="text-2xl font-bold mb-4">Edit Post</h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <input
          type="text"
          value={editTitle}
          onChange={(e) => setEditTitle(e.target.value)}
          className="border p-2 rounded"
        />
        <textarea
          value={editBody}
          onChange={(e) => setEditBody(e.target.value)}
          className="border p-2 rounded h-32"
        ></textarea>
        <button type="submit" className="bg-green-500 text-white py-2 px-4 rounded">
          Save Changes
        </button>
      </form>
    </main>
  );
};

export default Editposts;
