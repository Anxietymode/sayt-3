import React, { useMemo } from 'react';
import './Blog.css';
import img9 from "../../assets/09495a725475cde338d52dc24240b6a3494d6c7b.jpg"
import img10 from "../../assets/aec4ca991bb52d9017421ae014b31e503a4dc142.jpg"
function Blog() {
  const posts = useMemo(() => [
    { tag: 'DESIGN', title: 'CREATING A WORKPLACE THAT INSPIRES ALL OF US', date: 'Aug 17, 2026', img: img9 },
    { tag: 'TIPS', title: 'DESIGNING FOR THE FUTURE WITH WEBFLOW', date: 'Aug 17, 2026', img: img10 }
  ], []);

  return (
    <section className="blog">
      <div className="container">
        <h2 className="section-title text-center">FROM BLOG</h2>
        <div className="blog-grid">
          {posts.map((post, index) => (
            <div className="blog-card" key={index}>
              <div className="blog-img">
                <img src={post.img} alt={post.title} />
              </div>
              <div className="blog-content">
                <span className="blog-tag">{post.tag}</span>
                <h3 className="blog-title">{post.title}</h3>
                <span className="blog-date">{post.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Blog;