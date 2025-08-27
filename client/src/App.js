
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/profile')
      .then(response => setProfile(response.data))
      .catch(error => console.error(error));
  }, []);

  return (
    <div className="container">
      <h1>My Personal Website</h1>
      {profile ? (
        <div className="profile">
          <h2>{profile.name}</h2>
          <p><strong>Role:</strong> {profile.role}</p>
          <p><strong>Bio:</strong> {profile.bio}</p>
          <p><strong>Location:</strong> {profile.location}</p>
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
      <ContactForm />
    </div>
  );
}

function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/contact', form);
    setSent(true);
  };

  return (
    <div>
      <h2>Contact Me</h2>
      {sent ? (
        <p>Thank you! Your message has been sent.</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Name" onChange={handleChange} required /><br />
          <input type="email" name="email" placeholder="Email" onChange={handleChange} required /><br />
          <textarea name="message" placeholder="Message" onChange={handleChange} required /><br />
          <button type="submit">Send</button>
        </form>
      )}
    </div>
  );
}

export default App;
