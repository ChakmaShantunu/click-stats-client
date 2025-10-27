
import './App.css'


function App() {

  const handleClick = (site) => {
    const baseUrl = import.meta.env.VITE_API_URL
    window.location.href = `${baseUrl}/click/${site}`
  }


  return (
    <>

      {/* <h1>simple click stats client</h1> */}
      <div className='space-x-4 flex justify-center items-center min-h-screen'>
        <button onClick={() => handleClick('amazon')} className='btn btn-outline'>Go to Amazon</button>
        <button onClick={() => handleClick('walmart')} className='btn btn-outline'>Go to Walmart</button>
      </div>

    </>
  )
}

export default App
