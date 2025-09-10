import React, { useState, useEffect } from 'react'
import axios from 'axios';
import { useNavigate } from 'react-router';
const AddBlog = () => {
  const navigate = useNavigate();
  const [Input, setInput] = useState({
    title: "",
    description: "",
    category: "",
  });
  const [File,setFile] = useState([]);
  const [Category, setCategory] = useState([]);

  useEffect(() => {
    const fetchAllCategory = async () =>{
      const res = await axios.get("http://localhost:9000/api/get/categories",
        {
          headers: {
            Authorization:`Bearer ${localStorage.getItem("token")}`,
          },
        }
      );
      setCategory(res.data);
    };
    fetchAllCategory();
  }, []);
  // create form data
  const formdata = new FormData();
  formdata.append("title",Input.title);
  formdata.append("category",Input.category);
  formdata.append("description",Input.description);
  formdata.append("thumbnail",File);
  const handleSubmit = async (e) =>{
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:9000/api/add/blog",
      formdata,
      {
        headers: {
          Authorization:`Bearer ${localStorage.getItem("token")}`,
        }
      }
    );
    alert("Blog is Upload Successfully")
    navigate('/');
    }catch(error) {
      alert("Blog is not Upload")
    }
  }
  return (
    <div>
      <div className='container shadow'>
        <h2 className='text-center my-3'>Add a Blog Here</h2>
        <div className='col-md-12 my-3 d-flex items-center justify-content-center'>
          <div className='row'>
            <form onSubmit={handleSubmit}>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Title
                </label>
                <input
                  type='text'
                  name='title'
                  value={Input.title}
                  onChange={(e)=>
                    setInput({...Input, [e.target.name]: e.target.value})}
                  className='form-control'
                  id='formGroupExampleInput'
                  placeholder='Enter Title'
                />
              </div>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Category
                </label>
                <select
                 className='form-control'
                 name='category'
                 onChange={(e)=>
                  setInput({...Input, [e.target.name]: e.target.value})
                 }
                >
                  <option disabled>Select Category</option>
                  {Category && Category.map((item) => {
                    return <option value={item._id}>{item.title}</option>
                  })}
                </select>
              </div>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Description
                </label>
                <textarea
                  name='description'
                  placeholder='Blog Description'
                  value={Input.description}
                  onChange={(e)=>
                    setInput({...Input, [e.target.name]: e.target.value})}
                  className='form-control'
                ></textarea>
              </div>
              <div className='mb-3'>
                <label htmlFor='formGroupExampleInput' className='form-label'>
                  Thumbnail
                </label>
                <input
                  name='description'
                  type='file'
                  onChange={(e)=> setFile(e.target.files[0])}
                  className='form-control'
                  id='formGroupExampleInput'
                  placeholder='Select Thumbnail'
                ></input>
              </div>
              <div className='mb-3'>
                <button type='sumbit' className='btn btn-primary btn-block'>
                  Add Blog
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AddBlog
