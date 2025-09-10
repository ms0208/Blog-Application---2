import React from 'react'
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
const Header = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const username = localStorage.getItem("username");

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        alert("Logout Succesfully");
        navigate('/login');
    };
    return (
        <div>
            <nav className='navbar navbar-expand-lg navbar-light bg-primary'>
                <Link className='navbar-brand text-white mx-3' to='/'>
                    Blog With Manav
                </Link>
                <button
                    className='navbar-toggler'
                    type='button'
                    data-toggle='#navbarSupportedContent'
                    data-target='navbarSupportedContent'
                    aria-control='navbarSupportedContent'
                    aria-expanded='false'
                    aria-label='Toggle navigation'
                >
                    <span className='navbar-toggler-icon'></span>
                </button>

                <div className='collapse navbar-collapse' id='navbarSupportedContent'>
                    <ul className='navbar-nav mr-auto text-white'>
                        <li className='nav-item active'>
                            <Link className='nav-link text-white' to='/'>
                                Home
                            </Link>
                        </li>
                        <li className='nav-item'>
                            <Link className='nav-link text-white' to='/addblog'>
                                Add Blog
                            </Link>
                        </li>
                        <li className='nav-item'>
                            <Link className='nav-link text-white' to='/addcategory'>
                                Add Category
                            </Link>
                        </li>
                    </ul>
                    <div className='div-inline mx-auto my-2 my-lg-0'>
                        {
                            token && token !== null ? (
                                <>
                                    <button className='btn btn-primary'>Welcome: {username}</button>

                                    <button onClick={handleLogout} className='btn btn-primary'>Logout</button>
                                </>
                            ) : (
                                <>
                                    <Link to={'/login'}>
                                        <button className='btn btn-primmary'>Login</button>
                                    </Link>
                                    <Link to={'/register'}>
                                        <button className='btn btn-primmary'>Register</button>
                                    </Link>
                                </>)}
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Header
