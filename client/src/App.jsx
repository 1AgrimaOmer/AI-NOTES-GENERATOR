import React ,{useEffect} from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import { getCurrentUser } from './services/api'
export const serverUrl = 'http://localhost:8000'
import { useDispatch,useSelector } from "react-redux";
import Notes from './pages/Notes'
import Pricing from './pages/Pricing'



function App() {
  const dispatch = useDispatch();
  useEffect(() => {
    getCurrentUser(dispatch);
  }, [dispatch])


const { userData, loading } = useSelector((state) => state.user);
console.log("userData:", userData);
console.log("loading:", loading);

if (loading) {
  return <div>Loading...</div>;
}

  return (
    <>
    <Routes>
      <Route path='/' element={userData ? <Home /> : <Navigate to='/auth' replace />} />
       <Route path='/auth' element={userData ? <Navigate to='/' replace /> : <Auth />} />
         <Route path='/history' element={userData ? <History/> : <Navigate to='/auth' replace />} />
           <Route path='/notes' element={userData ? <Notes /> : <Navigate to='/auth' replace />} />
             <Route path='/pricing' element={userData ? <Pricing /> : <Navigate to='/auth' replace />} />

    </Routes>
    </>
  )
}

export default App