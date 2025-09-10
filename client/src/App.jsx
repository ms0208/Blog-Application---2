import './App.css';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Home from './pages/Home.jsx';
import Header from './components/Header.jsx';
import AddBlog from './pages/AddBlog.jsx';
import AddCategory from './pages/AddCategory.jsx';
import SingleBlog from './pages/SingleBlog.jsx';
import Privateroute from './services/ProtectedRoutes.jsx';
function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path='/login' element={<Login />} />
        <Route path='/register' element={<Register />} />
        {/** Protected Routes */}
        <Route path='/' element={<Privateroute />}>
          <Route path='/addblog' element={<AddBlog />} />
          <Route path='/addcategory' element={<AddCategory />} />
          <Route path='/' element={<Home />} />
          <Route path='/blog/:id' element={<SingleBlog />} />
        </Route>
      </Routes>
    </Router>
  );
}
export default App;

