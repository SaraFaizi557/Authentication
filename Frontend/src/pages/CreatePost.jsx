import React from 'react'
import axios from "axios"
import { Navigate, useNavigate } from "react-router-dom"

const CreatePost = () => {
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    const formData = new FormData(e.target)

    axios.post("http://localhost:3000/create-post", formData)
    .then((res) => {
      navigate("/feed")
      cosnole.log(res)
    })
    .catch((err) => {
      console.log(err)
    })
  }

  return (
    <section className=''>
        <h1>Create Post</h1>
        <form onSubmit={handleSubmit} className='create-post-group'>
            <input type="file" name='image' accept='image/*' />
            <input type="text" placeholder='Enter caption' name='caption' required />
            <button type='submit'>Submit</button>
        </form>
    </section>
  )
}

export default CreatePost