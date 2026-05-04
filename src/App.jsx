import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [jokes, setJokes] = useState([])

  async function fetchJokes(params) {
    const url = "https://api.freeapi.app/api/v1/public/randomjokes"
    const options = {method: 'GET', headers: {accept: 'application/json'}};

    try {
      const response = await fetch(url, options);
      const result = await response.json();

      setJokes(result.data.data)
    }
    catch (error) {
      console.error(error);
    }
  } 

  return (
    <div className="App">
      {/* Background Decorative Blobs */}
      <div className="blob-1"></div>
      <div className="blob-2"></div>

      <main className="main-content">
        <section className="hero-section">
          <div className="hero-text">
            <h1>Need a <span className="highlight">Laugh?</span></h1>
            <p>Fetch some of the funniest jokes from our public API instantly.</p>
            <button className="fetch-btn" onClick={fetchJokes}>
              ✨ Get New Jokes
            </button>
          </div>
        </section>

        <div className="jokes-container">
          {jokes.length > 0 ? (
            jokes.map((joke) => (
              <div key={joke.id} className="joke-card">
                <div className="quote-icon">"</div>
                <p>{joke.content}</p>
              </div>
            ))
          ) : (
            <p className="placeholder-text">No jokes loaded yet. Click the button above!</p>
          )}
        </div>
      </main>
    </div>
  )
}

export default App