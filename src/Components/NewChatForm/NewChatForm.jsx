import React, { useState } from 'react';
import { useContext } from 'react';
import { ContactsContext } from '../../Context/ContactsContext';

const NewChatForm = () => {
    const { addNewContact } = useContext(ContactsContext);
    const [name, setName] = useState('');
    const [phone, setPhone] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name && phone) {
            addNewContact(name, phone, `${name.replace(' ', '')}@example.com`);
            setName('');
            setPhone('');
            setIsOpen(false);
        }
    };

    return (
        <div className="p-4 border-b border-gray-200 bg-gray-50">
            {!isOpen ? (
                <button 
                    onClick={() => setIsOpen(true)}
                    className="w-full bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                    Nuevo Chat
                </button>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-3 bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <h3 className="font-semibold text-gray-700">Agregar contacto</h3>
                    <input 
                        type="text" 
                        placeholder="Nombre" 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <input 
                        type="text" 
                        placeholder="Número de teléfono" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <div className="flex gap-2">
                        <button 
                            type="button" 
                            onClick={() => setIsOpen(false)}
                            className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-md transition-colors"
                        >
                            Cancelar
                        </button>
                        <button 
                            type="submit" 
                            className="flex-1 bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-md transition-colors"
                        >
                            Agregar
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
};

export default NewChatForm;
