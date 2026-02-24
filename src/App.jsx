import React from 'react';
import { CounterProvider } from './context/counterContext/counterProvider';
import { AuthProvider } from './context/authContext/authProvider';
import Stack from './context/pages/Screen';
const App=()=>{
  return(
   <CounterProvider>
    <AuthProvider>
      <Stack/>
    </AuthProvider>
   </CounterProvider>
  )
}
export default App;