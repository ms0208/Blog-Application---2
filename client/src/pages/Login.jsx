import React, {useState} from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';
const Login = () => {
  const navigate = useNavigate();
  const [Input, setInput] = useState({
    email: "",
    password: "",
  });
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res =  await axios.post("http://localhost:9000/api/user/login",Input);
      alert("Login is successfully");
      localStorage.setItem("token",res.data.token);
      localStorage.setItem("username", res.data.name);
      navigate('/');
    } catch(error) {
      alert("Login is not successfully")
    }
  }
  return (
    <div>
        <div className='container shadow'>
        <h2 className='text-center my-3'>Login Here</h2>
        <div className='col-md-12 my-3 d-flex items-center justify-content-center'>
          <div className='row'>
            <form onSubmit={handleLogin}>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Email
                </label>
                <input
                  type='text'
                  name='email'
                  value={Input.email}
                  onChange={(e)=> 
                    setInput({...Input, [e.target.name]: e.target.value})
                  }
                  className='form-control'
                   id='formGroupExampleInput'
                  placeholder='Enter Email'
                />
              </div>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Password
                </label>
                <input
                  type='password'
                  name='password'
                  value={Input.password}
                  onChange={(e)=> 
                    setInput({...Input, [e.target.name]: e.target.value})
                  }
                  className='form-control'
                  placeholder='Enter Password'
                />
              </div>
              <div className='mb-3'>
                <button type='submit' className='btn btn-primary btn-block'>
                  Login 
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login
