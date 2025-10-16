import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'

//Import pages
import CommentList from './views/CommentList.tsx'
import AddComment from './views/AddComment.tsx'
import EditCommentForm from './views/EditComment.tsx'
// import FavoriteComment from './views/FavoriteComment.tsx'

const App = () => (
  <Router>
    <Routes>
      <Route path='/' element={<CommentList/>}/>
      <Route path='/add' element={<AddComment/>}/>
      <Route path='/edit/:i' element={<EditCommentForm/>}/>
      {/* <Route path='/favorites' element={<FavoriteComment/>}/> */}
    </Routes>
  </Router>
) 

export default App