import Home from "./components/Home";
import Header from "./components/Header";
import Services from "./components/Services";
import { BrowserRouter as Router,Route,Routes } from 'react-router-dom';
import Portfolio from "./components/Porfolio";
import About from "./components/About";
function App () {
    return (
        <Router>
            <Header/>
           <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/services" element={<Services/>}/>
            <Route path="/porfolio" element={<Portfolio/>}/>
            <Route path="/about" element={<About/>}/>
           </Routes>
        </Router>
    )
}
export default App;
