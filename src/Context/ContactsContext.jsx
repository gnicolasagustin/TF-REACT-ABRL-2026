import { createContext, useState, useEffect } from "react";

const ContactsContext = createContext()

const getCharacterResponse = (name, messageCount) => {
    const lowerName = name.toLowerCase();
    if (lowerName.includes("mandalorian") || lowerName.includes("din djarin")) {
        const quotes = ["This is the way.", "Puedo llevarte en frío o en caliente.", "Tenemos un trabajo que hacer."];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("grogu") || lowerName.includes("child")) {
        const quotes = ["*Hace ruiditos tiernos*", "*Te mira y usa la Fuerza*", "*Se come una rana espacial*"];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("vader") || lowerName.includes("anakin")) {
        const quotes = ["Encuentro tu falta de fe perturbadora.", "No conoces el poder del Lado Oscuro.", "Yo soy tu padre."];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("yoda")) {
        const quotes = ["Hazlo o no lo hagas. Pero no lo intentes.", "Paciencia debes tener, mi joven padawan.", "Mucho que aprender todavía tienes."];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("luke")) {
        const quotes = ["La Fuerza es intensa en mi familia.", "Yo soy un Jedi, como mi padre antes que yo.", "Nadie se va del todo."];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("r2") || lowerName.includes("bb")) {
        const quotes = ["*Beep boop beep*", "*Silbido electrónico*", "*Bliip bliip*"];
        return quotes[messageCount % quotes.length];
    }
    if (lowerName.includes("chewbacca")) {
        const quotes = ["GWAAAAAARRRR!", "Uuuuuuuuur ahhhhhrrrrr uhrrr", "Rraarrgghh!"];
        return quotes[messageCount % quotes.length];
    }
    
    // Frases por defecto
    const defaults = [
        "Que la Fuerza te acompañe.", 
        "Tengo un mal presentimiento sobre esto...", 
        "¡Es una trampa!", 
        "En mi experiencia, no existe la suerte.",
        "Disculpa, estoy en medio de una batalla intergaláctica."
    ];
    return defaults[messageCount % defaults.length];
}

const ContactsContextProvider = ({ children }) => {
    const [contacts_state, setContactState] = useState([])
    const [all_characters, setAllCharacters] = useState([])

    useEffect(() => {
        fetch("https://akabab.github.io/starwars-api/api/all.json")
            .then(res => res.json())
            .then(data => {
                setAllCharacters(data)
                const initialContacts = data.slice(0, 6).map((character, index) => ({
                    id: character.id,
                    name: character.name,
                    profile_img: character.image,
                    status: ["online", "offline", "online", "offline", "online", "offline"][index],
                    last_time_contacted: new Date(),
                    messages: []
                }))
                setContactState(initialContacts)
            })
    }, [])

    function startChatWith(characterId) {
        if (!contacts_state.find(c => c.id === characterId)) {
            const char = all_characters.find(c => c.id === characterId);
            if (char) {
                const newContact = {
                    id: char.id,
                    name: char.name,
                    profile_img: char.image,
                    status: "online",
                    last_time_contacted: new Date(),
                    messages: []
                };
                setContactState(curr => [newContact, ...curr]);
            }
        }
    }

    function addNewContact(name, nro_tel, email) {
        const new_contact = {
            id: contacts_state.length + 1,
            name,
            nro_tel,
            email,
            profile_img: `https://i.pravatar.cc/150?img=${contacts_state.length + 3}`,
            status: "online",
            last_time_contacted: new Date(),
            messages: []
        }
        setContactState((current_state) => [...current_state, new_contact])
    }

    function deleteContactById(contact_id) {
        setContactState(
            (current_state) => current_state.filter((contact) => contact.id !== contact_id)
        )
    }

    function sendMessage(contact_id, messageText) {
        // 1. Agregar mensaje del usuario
        const userMessage = {
            id: Date.now(),
            message: messageText,
            date: new Date(),
            send_by_me: true
        };

        setContactState(current_state => 
            current_state.map(contact => {
                if (contact.id === contact_id) {
                    return { ...contact, messages: [...contact.messages, userMessage] };
                }
                return contact;
            })
        );

        // 2. Auto-respuesta después de 1.5s basada en el personaje
        setTimeout(() => {
            setContactState(current_state => 
                current_state.map(contact => {
                    if (contact.id === contact_id) {
                        const botText = getCharacterResponse(contact.name, contact.messages.length);
                        const botMessage = {
                            id: Date.now() + 1,
                            message: botText,
                            date: new Date(),
                            send_by_me: false
                        };
                        return { ...contact, messages: [...contact.messages, botMessage] };
                    }
                    return contact;
                })
            );
        }, 1500);
    }

    const provider_value = {
        contacts_state,
        all_characters,
        addNewContact,
        deleteContactById,
        sendMessage,
        startChatWith
    }

    return (
        <ContactsContext.Provider value={provider_value}>
            {children}
        </ContactsContext.Provider>
    )
}

export {ContactsContextProvider, ContactsContext}