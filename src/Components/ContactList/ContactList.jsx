import React, { useContext, useState } from 'react'
import { ContactsContext } from '../../Context/ContactsContext'
import { Link, useParams } from 'react-router'

const ContactList = () => {
    const { contacts_state, all_characters, startChatWith } = useContext(ContactsContext)
    const { contact_id } = useParams()
    const [searchTerm, setSearchTerm] = useState('')

    const handleCharacterClick = (id) => {
        startChatWith(id)
        setSearchTerm('') // Limpiar búsqueda al seleccionar
    }

    // Lógica para mostrar la lista de chats o los resultados de búsqueda
    const isSearching = searchTerm.trim().length > 0;
    const listToRender = isSearching 
        ? all_characters.filter(c => c.name.toLowerCase().includes(searchTerm.toLowerCase()))
        : contacts_state;

    return (
        <div className="flex flex-col h-full bg-white">
            
            <div className="p-4 bg-gray-100 flex items-center justify-between border-b border-gray-200">
                <div className="w-10 h-10 bg-blue-500 rounded-full text-white flex items-center justify-center font-bold text-xl">
                    U
                </div>
                <h1 className="text-lg font-semibold text-gray-800">Mis Chats</h1>
                <div className="flex gap-4 text-gray-500">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" /></svg>
                </div>
            </div>

            {/* Buscador de Star Wars */}
            <div className="p-3 border-b border-gray-200 bg-gray-50">
                <div className="relative">
                    <input 
                        type="text" 
                        placeholder="Busca un personaje en Star Wars..." 
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                </div>
            </div>

            
            <div className="flex-1 overflow-y-auto">
                {listToRender.map((contact) => {
                    const isSelected = contact.id.toString() === contact_id;
                    const lastMessage = contact.messages && contact.messages.length > 0 
                                      ? contact.messages[contact.messages.length - 1].message 
                                      : (isSearching ? 'Toca para iniciar chat' : 'Sin mensajes');

                    // Al buscar de la API pura, la imagen viene en contact.image en vez de profile_img
                    const imageSource = contact.profile_img || contact.image;

                    return (
                        <Link 
                            to={`/contact/${contact.id}`} 
                            key={contact.id}
                            onClick={() => handleCharacterClick(contact.id)}
                        >
                            <div className={`flex items-center p-3 border-b border-gray-100 cursor-pointer transition-colors ${isSelected ? 'bg-gray-200' : 'hover:bg-gray-50'}`}>
                                <div className="relative">
                                    <img src={imageSource} alt={contact.name} className="w-12 h-12 rounded-full object-cover" />
                                    {contact.status === 'online' && (
                                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                                    )}
                                </div>
                                <div className="ml-4 flex-1 overflow-hidden">
                                    <div className="flex justify-between items-baseline">
                                        <h2 className="text-md font-medium text-gray-900 truncate">{contact.name}</h2>
                                        {contact.last_time_contacted && (
                                            <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                                                {new Date(contact.last_time_contacted).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                    <p className={`text-sm truncate mt-1 ${isSearching ? 'text-blue-500' : 'text-gray-500'}`}>
                                        {lastMessage}
                                    </p>
                                </div>
                            </div>
                        </Link>
                    )
                })}
                
                {isSearching && listToRender.length === 0 && (
                    <div className="p-4 text-center text-gray-500">
                        No se encontraron personajes con "{searchTerm}"
                    </div>
                )}
            </div>
        </div>
    )
}

export default ContactList