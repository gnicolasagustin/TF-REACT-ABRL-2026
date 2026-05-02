import React, { useState, useEffect, useRef, useContext } from 'react';
import { ContactsContext } from '../../Context/ContactsContext';

const ChatWindow = ({ contact }) => {
    const { sendMessage } = useContext(ContactsContext);
    const [inputValue, setInputValue] = useState('');
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [contact.messages]);

    const handleSend = (e) => {
        e.preventDefault();
        if (inputValue.trim()) {
            sendMessage(contact.id, inputValue.trim());
            setInputValue('');
        }
    };

    return (
        <div className="flex flex-col h-full bg-[#efeae2]">

            <div className="p-3 bg-gray-100 flex items-center justify-between border-b border-gray-200">
                <div className="flex items-center gap-3">
                    <img src={contact.profile_img} alt={contact.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                        <h2 className="text-md font-medium text-gray-900">{contact.name}</h2>
                        <p className="text-xs text-gray-500">
                            {contact.status === 'online' ? 'En línea' : 'Desconectado'}
                        </p>
                    </div>
                </div>
            </div>


            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {contact.messages.map((msg) => (
                    <div 
                        key={msg.id} 
                        className={`flex ${msg.send_by_me ? 'justify-end' : 'justify-start'}`}
                    >
                        <div 
                            className={`max-w-[75%] px-4 py-2 rounded-lg shadow-sm relative ${
                                msg.send_by_me 
                                ? 'bg-[#d9fdd3] rounded-tr-none' 
                                : 'bg-white rounded-tl-none'
                            }`}
                        >
                            <p className="text-sm text-gray-800 break-words">{msg.message}</p>
                            <span className="text-[10px] text-gray-500 mt-1 block text-right">
                                {new Date(msg.date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>
                ))}
                <div ref={messagesEndRef} />
            </div>


            <div className="p-3 bg-gray-100 border-t border-gray-200">
                <form onSubmit={handleSend} className="flex items-center gap-2">
                    <input 
                        type="text" 
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Escribe un mensaje" 
                        className="flex-1 py-2 px-4 rounded-full border-none focus:outline-none focus:ring-2 focus:ring-blue-400 text-sm"
                    />
                    <button 
                        type="submit" 
                        disabled={!inputValue.trim()}
                        className="bg-blue-500 hover:bg-blue-600 disabled:bg-blue-300 text-white p-2 rounded-full transition-colors flex items-center justify-center w-10 h-10"
                    >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ChatWindow;
