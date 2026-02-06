import { useEffect, useState } from "react";
import axios from "axios"

const Feed = () => {
  const [posts, setPosts] = useState([
    
  ]);

  useEffect(() => {
    axios.get("http://localhost:3000/posts")
    .then((res) => {
      setPosts(res.data.posts)
    })
  }, [])

  return (
    <section className="">
      {posts.length > 0 ? (
        posts.map((post) => (
          <div className="feed-section" key={post._id}>
            <img src={post.image} alt={post.caption} />
            <p>{post.caption}</p>
          </div>
        ))
      ) : (
        <p>Loding...</p>
      )}
    </section>
  );
};

export default Feed;
