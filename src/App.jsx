import React from 'react'
import './App.css'
import { getQuotes } from './quotes.js'

function App() {
  const [currentQuote, setCurrentQuote] = React.useState(() => getQuotes())
  
  function newQuote() {
    setCurrentQuote(() => getQuotes());
  }

  return (
    <main id="quote-box">
      <span id="text">
        <span>
          <i 
            className="fa-solid fa-quote-left unselectable"
            style={{color: 'rgb(57, 62, 70)'}}
          >
          </i> {currentQuote.quote}
        </span>
      </span>

      <span id="author">
        {currentQuote.author}
      </span>

      <div className="clickables">
        <a 
          id="tweet-quote"
          target="_blank"
          href="twitter.com/intent/tweet"
        >
          <i className="fa-brands fa-twitter"></i>
        </a>
        <button id="new-quote" onClick={newQuote}>New Quote</button>
      </div>
    </main>
  )
}

export default App
