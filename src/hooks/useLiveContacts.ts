import { useState, useEffect } from 'react';

const useLiveContacts = (initialData, intervalDuration = 5000) => {
    const [contacts, setContacts] = useState(initialData);

    useEffect(() => {
        // Start the interval
        const intervalId = setInterval(() => {
            setContacts((currentContacts) => {
                return currentContacts.map((contact) => ({
                    ...contact,
                    // Randomly flip status: 50% chance true, 50% chance false
                    isOnline: Math.random() < 0.5,
                }));
            });
        }, intervalDuration);

        // Cleanup on unmount
        return () => clearInterval(intervalId);
    }, [intervalDuration]);

    // Return the data so the component can use it
    return contacts;
};

export default useLiveContacts;