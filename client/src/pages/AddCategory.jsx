import React, { useState } from 'react'
import {useNavigate} from 'react-router-dom';
import axios from 'axios';
const AddCategory = () => {
  const navigate = useNavigate();
  const [Input, setInput] = useState({
    title: "",
  });
  const handleCategory = async(e) =>{
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:9000/api/add/categories",Input,
        {
          headers: {
            Authorization:`Bearer ${localStorage.getItem("token")}`,
          }
        }
      );
      alert("Category is specified");
      navigate('/');
    } catch(error) {
      alert("Category is not specified");
    }
  }
  return (
    <div>
      <div className='container shadow'>
        <h2 className='text-center my-3'>Add a New Category  Here</h2>
        <div className='col-md-12 my-3 d-flex items-center justify-content-center'>
          <div className='row'>
            <form onSubmit={handleCategory}>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Title
                </label>
                <input
                  type='text'
                  name='title'
                  value={Input.title}
                  onChange={(e) => setInput({ ...Input, [e.target.name]: e.target.value })}
                  className='form-control'
                  id='formGroupExampleInput'
                  placeholder='Enter Title'
                />
              </div>
              <div className='mb-3'>
                <button type='submit' className='btn btn-primary btn-block'>
                  Add Category
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddCategory
