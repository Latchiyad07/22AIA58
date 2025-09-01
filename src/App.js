import React,{useState} from 'react';
import './App.css';
 function LoginPage({onLogin}) {
  return (
    <div className="login-page">
    <h2>Login Page</h2>
    <button onClick={onLogin}>Login</button>
  </div>
  );
 }
 function LandingPage() {
  const [url,setUrl]=useState("");
  const [shortUrl, setShortUrl]=useState('');

  const shortenUrl = () => {
    const uniquedId = Math.random().toString(36).substring(2, 8)
    setShortUrl(window.location.origin+'/'+uniquedId);
  };
  return (
    <div className="landing-page">
    <h2>URL Shortener</h2>
    <input
      type="text"
      placeholder="Enter URL"
      value={url}
      onChange={(e) => setUrl(e.target.value)}
    />
    <button onClick={shortenUrl}>Shorten URL</button>
    {shortUrl && (
      <p>
        Shortened URL: <a href={shortUrl}>{shortUrl}</a>
      </p>
  )}
  </div>
  );
}

function App() {
  const [loggedIn,setIsLoggedIn]=useState(false);

  return (
    <div className="App">
    {!loggedIn ? (
      <LoginPage onLogin={() => setIsLoggedIn(true)} />
    ) : (
      <LandingPage />     
    )}
    </div>
  )
}

export default App;
