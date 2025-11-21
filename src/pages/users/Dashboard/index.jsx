import React, { use, useState } from 'react'
import './style.css'
import { api } from '../../../services/api';

const Dashboard = () => {
  const [websites, setWebsites] = useState([])
  const [urlInput, setUrlInput] = useState('')

  const handleAddWebsite = async (e) => {
    e.preventDefault()
    const newWebsite = { id: Date.now(), website: urlInput, visitCount: 0 }
    
    // Call API to add website
    const res = await api.addWebsite({ website_url: urlInput, userId: 1 }) // Assuming userId is 1 for demo;

    if (res.ok) {
      setWebsites([...websites, newWebsite])
      setUrlInput('')
    } else {
      console.error("Failed to add website");
    }
    
  }

  const handleDelete = (id) => {
    api.deleteWebsite(id)
    setWebsites(websites.filter(site => site.id !== id))
  }

  const fetchWebsites = async () => {
    const res = await api.getWebsites(1) // Assuming userId is 1 for demo
    if (res.ok) {
      const data = await res.json()
      setWebsites(data)
    }
  }

  React.useEffect(() => {
    fetchWebsites()
  }, [])

  return (
    <div className="dashboard-container">
      {/* Add Website Section */}
      <div className="add-website-section">
        <h2>Add Website URL</h2>
        <form onSubmit={handleAddWebsite}>
          <div className="input-group">
            <input
              type="url"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="Enter website URL (e.g., https://example.com)"
              required
            />
            <button type="submit" className="btn-add">Add Website</button>
          </div>
        </form>
      </div>

      {/* Websites List Section */}
      <div className="websites-list-section">
        <h2>Your Websites</h2>
        {websites.length === 0 ? (
          <p className="no-data">No websites added yet</p>
        ) : (
          <table className="websites-table">
            <thead>
              <tr>
                <th>Website URL</th>
                <th>Visits</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {websites.map(site => (
                <tr key={site.id}>
                  <td className="url-cell">{site.website}</td>
                  <td className="visits-cell">{site.visitCount.toLocaleString()}</td>
                  <td className="action-cell">
                    <button 
                      className="btn-delete"
                      onClick={() => handleDelete(site.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  )
}

export default Dashboard