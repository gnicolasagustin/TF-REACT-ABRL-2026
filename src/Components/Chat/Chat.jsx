import { useContext, useState } from "react";
import { ContactsContext } from "../../Context/ContactsContext";
import { ContactDetailContext } from "../../Context/ContactDetailContext";

const Chat = () => {
    const { contacts_state, setContactState } = useContext(ContactsContext);
    const { contact_selected } = useContext(ContactDetailContext);

    const [input, setInput] = useState("");

    if (!contact_selected) return null;

    const enviarMensaje = () => {
        if (!input.trim()) return;

        // ✅ actualizar usando función (clave para evitar estado viejo)
        setContactState((prev) =>
            prev.map((contact) =>
                contact.id === contact_selected.id
                    ? {
                        ...contact,
                        messages: [
                            ...contact.messages,
                            {
                                id: Date.now(),
                                message: input,
                                date: new Date(),
                                send_by_me: true,
                            },
                        ],
                    }
                    : contact
            )
        );

        setInput("");

        // 🤖 respuesta automática
        setTimeout(() => {
            setContactState((prev) =>
                prev.map((contact) =>
                    contact.id === contact_selected.id
                        ? {
                            ...contact,
                            messages: [
                                ...contact.messages,
                                {
                                    id: Date.now(),
                                    message: "Respuesta automática",
                                    date: new Date(),
                                    send_by_me: false,
                                },
                            ],
                        }
                        : contact
                )
            );
        }, 1000);
    };

    return (
        <div className="h-screen flex flex-col">

            {/* HEADER */}
            <div className="p-4 border-b flex items-center gap-3">
                <img
                    src={contact_selected.profile_img}
                    className="w-10 h-10 rounded-full"
                />
                <div>
                    <h2 className="font-bold">{contact_selected.name}</h2>
                    <span className="text-sm text-gray-500">Online</span>
                </div>
            </div>

            {/* MENSAJES */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 bg-gray-50">
                {contact_selected.messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={`max-w-xs p-3 rounded-lg ${msg.send_by_me
                                ? "bg-green-300 self-end"
                                : "bg-white self-start"
                            }`}
                    >
                        {msg.message}
                    </div>
                ))}
            </div>

            {/* INPUT */}
            <div className="p-4 border-t flex gap-2">
                <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Escribí un mensaje..."
                    className="flex-1 border rounded px-3 py-2"
                />
                <button
                    onClick={enviarMensaje}
                    className="bg-green-500 text-white px-4 py-2 rounded"
                >
                    Enviar
                </button>
            </div>

        </div>
    );
};

export default Chat;