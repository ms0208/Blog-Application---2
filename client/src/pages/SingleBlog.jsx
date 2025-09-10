import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom'
import axios from 'axios';
const SingleBlog = () => {
    const { id } = useParams();
    const [Blog, setBlog] = useState({});
    useEffect(() => {
        const fetchBlog = async () => {
            const res = await axios.get(`http://localhost:9000/api/get/blog/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("token")}`,
                    },

                }
            );

            setBlog(res.data);
        };
        fetchBlog();
    }, [id]);
    const navigate = useNavigate();
    return (
        <div>
            <div className='container shadow my-3'>
                <div className='col-md-12 d-flex items-center justify-content-center bg-light'>
                    <div className='row'>
                        <h1 className='my-3'>{Blog.title}</h1>
                        <img
                            src={`http://localhost:9000/${Blog.thumbnail}`}
                            className='img img-responsive img-rounded my-3'
                            alt=""
                        />
                        <p className='my-3'>{Blog.description}</p>
                    </div>
                </div>
                <button onClick={() => navigate("/")} className='btn btn-primary'>
                    Back to Post
                </button>
            </div>
        </div>
    )
}

export default SingleBlog;
