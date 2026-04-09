import React from 'react'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  return (
    <div className="container">
      <h2>Dashboard</h2>
      <Link to="/local-users">Local Users</Link><br/>
      <Link to="/users-api">Users API</Link><br/>
      <Link to="/fake-posts">Fake API Posts</Link>
    </div>
  )
}
