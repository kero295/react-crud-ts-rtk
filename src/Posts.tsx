
import { useState } from "react";

type Props = {
  handleSubmit: (title: string, body: string) => void;
};

const Posts = ({ handleSubmit }: Props) => {
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle || !postBody) return;
    handleSubmit(postTitle, postBody);
    setPostTitle("");
    setPostBody("");
  };

  return (
      <div>
        <form onSubmit={onSubmit} className="max-w-md mx-auto bg-white p-4 rounded-lg shadow-md space-y-4 mt-2">
            <div>
              <label htmlFor="addPostTitle" className="block text-gray-700 font-semibold mb-1">Add Post Title</label>
              <input
                type="text"
                id="addPostTitle"
                autoFocus
                required
                value={postTitle}
                onChange={(e) => setPostTitle(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>

            <div>
              <label htmlFor="addPostBody" className="block text-gray-700 font-semibold mb-1">Add Post Body</label>
              <textarea
                id="addPostBody"
                required
                value={postBody}
                onChange={(e) => setPostBody(e.target.value)}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400 resize-none h-28"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition duration-300 font-bold"
            >
              Submit
            </button>
         </form>

    </div>
  );
};

export default Posts;
