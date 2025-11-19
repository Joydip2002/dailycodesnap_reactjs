import './App.css'
import Header from './components/Header'

const App=()=>{
    return(
        <>
            <Header/>
            <div className='main-container'>
                <h2>Welcome To Dailycodesnap</h2>
                <button className='btn btn-success'>Subscribe</button>
            </div>
        </>
    )
}
export default App