import { useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { randomUUID } from 'expo-crypto';
import { mockContacts } from '../data';
import type { Contact, NewContact } from '../types';

const STORAGE_KEY = 'community_contacts';

type StoredData = {
  contacts: Contact[];
  lastUpdated: string;
};

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const stored = JSON.parse(raw) as StoredData;
          setContacts(stored.contacts);
          setLastUpdated(stored.lastUpdated);
        } else {
          const timestamp = new Date().toLocaleString('da-DK');
          setContacts(mockContacts);
          setLastUpdated(timestamp);
          await AsyncStorage.setItem(
            STORAGE_KEY,
            JSON.stringify({ contacts: mockContacts, lastUpdated: timestamp })
          );
        }
      } finally {
        setIsLoading(false);
      }
    }
    load();
  }, []);

  async function addContact(newContact: NewContact) {
    const contact: Contact = { ...newContact, id: randomUUID() };
    const timestamp = new Date().toLocaleString('da-DK');

    const updated = [...contacts, contact];
    setContacts(updated);
    setLastUpdated(timestamp);

    await AsyncStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ contacts: updated, lastUpdated: timestamp })
    );
  }

  return { contacts, addContact, lastUpdated, isLoading };
}
