import React, { useContext } from 'react'
import { ContactDetailContext } from '../../Context/ContactDetailContext'
import ContactList from '../../Components/ContactList/ContactList'
import ChatWindow from '../../Components/ChatWindow/ChatWindow'
import { Link } from 'react-router'

const ContactDetailScreen = () => {
    const { contact_selected } = useContext(ContactDetailContext)

    return (
        <div className="flex w-full h-full relative">

            <div className="hidden md:flex md:w-1/3 border-r border-gray-200 h-full flex-col bg-white">
                <ContactList />
            </div>


            <div className="w-full md:w-2/3 h-full flex flex-col bg-gray-50">

                <div className="md:hidden bg-gray-100 p-2 border-b border-gray-200 flex items-center">
                    <Link to="/" className="text-blue-500 flex items-center font-medium">
                        <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
                        Volver
                    </Link>
                </div>

                {
                    !contact_selected
                        ? <div className="flex-1 flex items-center justify-center h-full">
                            <h1 className="text-xl text-gray-500">El chat seleccionado no existe</h1>
                          </div>
                        : <ChatWindow contact={contact_selected} />
                }
            </div>
        </div>
    )
}

export default ContactDetailScreen