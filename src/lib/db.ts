import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface SignBridgeDB extends DBSchema {
  contacts: {
    key: string;
    value: {
      id: string;
      name: string;
      phone: string;
      priority: 'high' | 'medium' | 'low';
      allowTracking: boolean;
    };
  };
  settings: {
    key: string;
    value: {
      id: string;
      darkMode: boolean;
      voiceSpeed: number;
      offlineMode: boolean;
      emergencyShake: boolean;
    };
  };
  history: {
    key: string;
    value: {
      id: string;
      text: string;
      timestamp: number;
    };
  };
}

let dbPromise: Promise<IDBPDatabase<SignBridgeDB>> | null = null;

export async function initDB() {
  if (!dbPromise) {
    dbPromise = openDB<SignBridgeDB>('signbridge-db', 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('contacts')) {
          db.createObjectStore('contacts', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('history')) {
          db.createObjectStore('history', { keyPath: 'id' });
        }
      },
    });
  }
  return dbPromise;
}

export async function getContacts() {
  const db = await initDB();
  return db.getAll('contacts');
}

export async function addContact(contact: SignBridgeDB['contacts']['value']) {
  const db = await initDB();
  return db.put('contacts', contact);
}

export async function deleteContact(id: string) {
  const db = await initDB();
  return db.delete('contacts', id);
}

export async function getSettings() {
  const db = await initDB();
  const settings = await db.get('settings', 'user-settings');
  if (!settings) {
    const defaultSettings = {
      id: 'user-settings',
      darkMode: false,
      voiceSpeed: 1,
      offlineMode: false,
      emergencyShake: true,
    };
    await db.put('settings', defaultSettings);
    return defaultSettings;
  }
  return settings;
}

export async function updateSettings(settings: Partial<SignBridgeDB['settings']['value']>) {
  const db = await initDB();
  const current = await getSettings();
  return db.put('settings', { ...current, ...settings });
}

export async function addHistory(text: string) {
  const db = await initDB();
  return db.put('history', {
    id: Date.now().toString(),
    text,
    timestamp: Date.now(),
  });
}

export async function getHistory() {
  const db = await initDB();
  return db.getAll('history');
}
