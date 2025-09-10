import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
const Home = () => {
  const [Blogs, setBlogs] = useState([]);
  useEffect(() => {
    const fetchBlogs = async () => {
      const res = await axios.get("http://localhost:9000/api/get/allblogs", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      });
      setBlogs(res.data);
    };
    fetchBlogs();
  }, []);
  return (
    <div>
      <main className='my-5'>
        <div className='container shadow-lg'>
          <section className='text-center'>
            <h2 className='mb-5 my-3'>
              <strong>Latest posts</strong>
            </h2>
            <div className='row'>
              {Blogs && Blogs.length > 0 ?
                Blogs.map((item) => {
                  return (
                    <>
                      <div className='col-lg-4 col-md-12 mb-4'>
                        <div className='card'>
                          <div
                            className='bg-image hover-overlay ripple'
                            data-ndb-ripple-color='light'
                          >
                            <img src={`http://localhost:9000/${item.thumbnail}`} alt='Blog'
                              className='img-fluid' />
                            <a href='#'>
                              <div
                                className='mask'
                                style={{
                                  backgroundColor: "rgba(251,251,251,0.15)"
                                }}
                              >
                              </div>
                            </a>
                          </div>
                          <div className='card-body'>
                            <h5 className='card-title'>{item.title}</h5>
                            <p className='card-text'>{item.description}</p>
                            <Link to={`/blog/${item._id}`} className='btn btn-primary'>
                              Read More
                            </Link>
                          </div>
                        </div>
                      </div>
                    </>
                  )
                })
                : <h2>Loading...</h2>}
            </div>
          </section>
        </div>
      </main>

      <footer class='bg-primary text-lg-start'>
        <div
          className='text-center p-3 text-white'
          style={{ backgroundColor: "rgba(0,0,0,0.2" }}
        >
          @ 2025 Copyright :
          <a className='text-white mx-2' href='https://musical-semifreddo-049fb2.netlify.app/'>
            Blog With Manav
          </a>
        </div>
      </footer>
    </div>
  )
}

export default Home;
