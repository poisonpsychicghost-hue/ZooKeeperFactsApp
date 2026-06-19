import {  useState } from 'react'
import './App.css'
import  AnimalList  from './components/AnimalList'


function App() {

  const [liveQuery, setLiveQuery] = useState("cheetah");
  const [submittedQuery, setSubmittedQuery] = useState("cheetah");

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedQuery(liveQuery.trim());
  }


  return (
    <>
    <header className='app-head'>
      <h1 className="app-title">Zoo Keeper App</h1>
    </header>
    <main className="app-main">
      <div className="title-box">
        <h1 className="search-title">Open Animal Search</h1>
        <p>Partial Matches Accepted</p>
        <p>(e.g 'fox' for 'gray fox')</p>
      </div>
      <div className="search-box">
      <form onSubmit={handleSubmit}>
        <label htmlFor="animal-search">Search Animals: </label>
        <input
          id="animal-search"
          type="text"
          value={liveQuery}
          onChange={(e) => setLiveQuery(e.target.value)}
        />
        <button className="submit-button" type="submit">Search</button>
      </form>
      </div>
      <div>
        <AnimalList query={submittedQuery} />
      </div>

    </main>
    <footer className="app-foot">
      <p>Built By: Sirius</p>
    </footer>

    </>
  )
}

export default App
