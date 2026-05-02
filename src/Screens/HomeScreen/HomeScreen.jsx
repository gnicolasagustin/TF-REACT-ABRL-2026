import React, { useContext } from 'react'
import { ContactsContext } from '../../Context/ContactsContext'
import ContactList from '../../Components/ContactList/ContactList'

const HomeScreen = () => {
    const {contacts_state} = useContext(ContactsContext)

  return (
    <div className="flex w-full h-full">

        <div className="w-full md:w-1/3 border-r border-gray-200 h-full flex flex-col bg-white">
            <ContactList/>
        </div>
        

        <div className="hidden md:flex md:w-2/3 h-full items-center justify-center bg-gray-50">
            <div className="text-center text-gray-500">
                <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                </div>
                <h2 className="text-xl font-medium">WhatsApp Web Clone</h2>
                <p className="mt-2 text-sm">Envía y recibe mensajes sin mantener tu teléfono conectado.</p>
                <p className="text-sm">Selecciona un chat para comenzar a enviar mensajes.</p>
            </div>
        </div>
    </div>
  )
}

export default HomeScreen