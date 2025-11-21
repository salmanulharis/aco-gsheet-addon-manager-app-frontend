const BASE_URL = 'http://localhost:3000/api';

export const api = {
    // User APIs
    login: (email, password) => fetch(`${BASE_URL}/users/login`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    }),
    addUser: (user) => fetch(`${BASE_URL}/users/add`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(user)
    }),

    // Dashboard APIs
    addWebsite: (website) => fetch(`${BASE_URL}/dashboard/add-website`, { 
      method: 'POST', 
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(website)
    }),
    getWebsites: (userId) => fetch(`${BASE_URL}/dashboard/websites/${userId}`),
    deleteWebsite: (websiteId) => fetch(`${BASE_URL}/dashboard/delete-website/${websiteId}`, { 
      method: 'DELETE' 
    }),

};