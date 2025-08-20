import Nav from "./Nav"
import { Outlet } from "react-router-dom"
import { useState } from "react";
import type { post } from "./redux/postsSlice";

interface LayoutProps {
  posts: post[];
}

const Layout = ({ posts }: LayoutProps) => {

  const year  = new Date();

    const [searchTerm, setSearchTerm] = useState("");

  const filteredPosts = posts.filter((post) =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col text-gray-800 bg-gray-100">

      <header className="bg-blue-600 text-white py-4 px-6  font-bold shadow text-4xl">My Blog</header>

      <Nav searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <main className="flex-grow px-6 py-4">
        <Outlet context={{ filteredPosts }} />
      </main>

      <footer className="bg-blue-600 text-white py-3 px-6 text-xl text-center">
        &copy; {year.getFullYear()} All rights reserved.
      </footer>

    </div>
  )
}

export default Layout
