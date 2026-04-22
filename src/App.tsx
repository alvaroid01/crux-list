import { BrowserRouter, Routes, Route, NavLink } from 'react-router';
import './App.css';
import BoulderList from './features/boulder-list';
import Home from './features/home';
import RouteList from './features/route-list';

function App() {
    return (
        <BrowserRouter>
            <NavBar />
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='boulders' element={<BoulderList />} />
                <Route path='routes' element={<RouteList />} />
            </Routes>
        </BrowserRouter>
    );
}

export const NavBar = () => {
    return (
        <>
            <div>
                <NavLink to={'routes'}>Routes</NavLink>
                <NavLink to={'boulders'}>Boulder</NavLink>
            </div>
        </>
    );
};
export default App;
