import { useEffect } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "./redux/store";
import { fetchPosts, addPostToApi, deletePostFromApi, udatePostFromApi } from "./redux/postsSlice";
import Layout from "./Layout"
import Home from "./Home"
import Posts from "./Posts"
import About from "./About"
import Editposts from "./Editposts";
import Postpage from "./Postpage";



function App() {
 
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  const { posts, loading, error } = useSelector((state: RootState) => state.posts);

  //Fetching posts: 

  useEffect(() => {
    dispatch(fetchPosts())
  }, [dispatch]);

 const handleSubmit = (title: string, body: string) => {
    const newPost = {title, body};
    dispatch(addPostToApi(newPost));
    navigate("/");
 }

 const handleDelete = (id: number) => {
  dispatch(deletePostFromApi(id));
  navigate("/");
 }

 const handleEdit = (id: number, title: string, body: string) => {
  const editedPost = {id , title, body};
  dispatch(udatePostFromApi(editedPost));
  navigate("/");
 };

  return (
   <Routes>
    <Route path="/" element={<Layout posts={posts} />}>
      <Route 
        index
        element={<Home  loading={loading} error={error}/>}
      />    
      <Route 
        path="posts"
        element={<Posts handleSubmit={handleSubmit} />}
      />    
      <Route
          path="posts/:id"
          element={<Postpage posts={posts} handleDelete={handleDelete} />}
      />
      <Route
          path="edit/:id"
          element={<Editposts posts={posts} handleEdit={handleEdit} />}
      />
      <Route 
        path="about"
        element={<About />}
      />    
    </Route>
   </Routes>
  )
}

export default App
