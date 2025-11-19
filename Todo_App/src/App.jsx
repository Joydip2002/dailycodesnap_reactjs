import './App.css'
import Header from './components/Header'
// Props => way of passing data from a parent component to a child component.
const App=()=>{
    return(
        <>
            <Header title="Todo App"/>
            <div className='main-container'>
                <h2>Welcome To Dailycodesnap</h2>
                <button className='btn btn-success'>Subscribe</button>
            </div>
        </>
    )
}
export default App