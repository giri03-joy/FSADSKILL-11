import React, { useEffect, useState } from 'react'
import axios from 'axios'

export default function FakePostList() {
  const [posts, setPosts] = useState([])
  const [filter, setFilter] = useState('')

  const fetchData = () => {
    axios.get('https://dummyjson.com/posts')
      .then(res => setPosts(res.data.posts))
  }

  useEffect(() => { fetchData() }, [])

  const filtered = filter
    ? posts.filter(p => p.userId == filter)
    : posts

  return (
    <div className="container">
      <h2>Fake Posts</h2>

      <select onChange={e => setFilter(e.target.value)}>
        <option value="">All Users</option>
        {[...new Set(posts.map(p => p.userId))].map(id => (
          <option key={id} value={id}>User {id}</option>
        ))}
      </select>

      <button onClick={fetchData}>Refresh</button>

      {filtered.map(p => (
        <div key={p.id} className="card">
          <p><b>{p.title}</b></p>
          <p>{p.body}</p>
        </div>
      ))}
    </div>
  )
}
