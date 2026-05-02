import { useState } from 'react'
import { Route, Routes } from 'react-router'
import HomeScreen from './Screens/HomeScreen/HomeScreen'
import ContactDetailScreen from './Screens/ContactDetailScreen/ContactDetailScreen'
import { ContactsContextProvider } from './Context/ContactsContext'
import { ContactDetailContext, ContactDetailContextProvider } from './Context/ContactDetailContext'

function App() {
  return (
    <div className="h-screen w-full bg-gray-100 flex items-center justify-center">
      <div className="w-full h-full max-w-7xl md:h-[95vh] md:border md:border-gray-300 md:rounded-lg shadow-xl overflow-hidden flex bg-white">
        <ContactsContextProvider>
          <Routes>
            <Route path='/' element={<HomeScreen />} />
            <Route element={<ContactDetailContextProvider />} >
              <Route path='/contact/:contact_id' element={<ContactDetailScreen />} />
            </Route>
          </Routes>
        </ContactsContextProvider>
      </div>
    </div>
  )
}

export default App
