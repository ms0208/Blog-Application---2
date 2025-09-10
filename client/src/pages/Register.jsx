import { useState } from 'react';
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
const Register = () => {
  const navigate = useNavigate();
  const[Input,setInput] = useState({
    username: "",
    email: "",
    password: "",  
  })

  const handleSubmit = async(e) =>{
    e.preventDefault();
    try {
      await axios.post("http://localhost:9000/api/user/register", Input);
      alert("register succesfull");
      navigate('/login');
    } catch (error) {
      alert("register failed");
    }
  }
  return (
    <div>
      <div className='container shadow'>
        <h2 className='text-center my-3'>Sign Up Here</h2>
        <div className='col-md-12 my-3 d-flex items-center justify-content-center'>
          <div className='row'>
            <form onSubmit={handleSubmit}>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Name
                </label>
                <input
                  type='text'
                  name='username'
                  value={Input.username}
                  onChange={(e)=>
                    setInput({...Input, [e.target.name]: e.target.value})
                  }
                  className='form-control'
                  id='formGroupExampleInput'
                  placeholder='Enter Name'
                />
              </div>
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
                  Sign Up
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register
