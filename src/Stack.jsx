import React from 'react';
import Screen from './context/pages/Screen';
import Logout from './context/pages/logout';
import { RouterProvider } from 'react-router-dom'
 const Stack=()=>{
    return(
        <RouterProvider>
        <Route path="/" element={<Screen/>} />
        
        <Route  path="/" element={<Logout/>}/>
        </RouterProvider>
    )
}

export default Stack;