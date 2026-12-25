

import './App';
import Game from './pages/Game'
import Home from './pages/Home';
import Host from './pages/Host';
import Podium from './pages/Podium';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
    return (
        <BrowserRouter>
        <Routes>
            <Route path='/game/:pin' element={<Game/>}/>
            <Route path='/game/host/:pin' element={<Host/>}/>
            <Route path='/' element={<Home/>}/>
            <Route path='/game/:pin/podium' element={<Podium/>}/>
        </Routes>
        </BrowserRouter>
        
    );
}
export default App;

