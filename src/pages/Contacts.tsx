import React, { useEffect, useState } from 'react';
import { Button } from '@/src/components/ui/button';
import { Card, CardContent } from '@/src/components/ui/card';
import { UserPlus, Phone, MapPin, Trash2 } from 'lucide-react';
import { getContacts, addContact, deleteContact } from '@/src/lib/db';

interface Contact {
  id: string;
  name: string;
  phone: string;
  priority: 'high' | 'medium' | 'low';
  allowTracking: boolean;
}

export function Contacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newContact, setNewContact] = useState<Partial<Contact>>({ priority: 'medium', allowTracking: true });

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    const data = await getContacts();
    setContacts(data);
  };

  const handleAddContact = async () => {
    if (newContact.name && newContact.phone) {
      const contact: Contact = {
        id: Date.now().toString(),
        name: newContact.name,
        phone: newContact.phone,
        priority: newContact.priority as 'high' | 'medium' | 'low',
        allowTracking: newContact.allowTracking ?? true,
      };
      await addContact(contact);
      setIsAdding(false);
      setNewContact({ priority: 'medium', allowTracking: true });
      loadContacts();
    }
  };

  const handleDelete = async (id: string) => {
    await deleteContact(id);
    loadContacts();
  };

  return (
    <div className="flex flex-col h-full gap-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Trusted Contacts</h2>
        <Button onClick={() => setIsAdding(true)} size="sm">
          <UserPlus className="w-4 h-4 mr-2" />
          Add
        </Button>
      </div>

      {isAdding && (
        <Card className="border-primary">
          <CardContent className="p-4 space-y-4">
            <h3 className="font-semibold">New Contact</h3>
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Name"
                className="w-full p-2 rounded-md border bg-background"
                value={newContact.name || ''}
                onChange={(e) => setNewContact({ ...newContact, name: e.target.value })}
              />
              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full p-2 rounded-md border bg-background"
                value={newContact.phone || ''}
                onChange={(e) => setNewContact({ ...newContact, phone: e.target.value })}
              />
              <select
                className="w-full p-2 rounded-md border bg-background"
                value={newContact.priority}
                onChange={(e) => setNewContact({ ...newContact, priority: e.target.value as any })}
              >
                <option value="high">High Priority (Emergency)</option>
                <option value="medium">Medium Priority</option>
                <option value="low">Low Priority</option>
              </select>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="ghost" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button onClick={handleAddContact}>Save Contact</Button>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="space-y-3">
        {contacts.length === 0 && !isAdding ? (
          <div className="text-center p-8 text-muted-foreground">
            <p>No trusted contacts added yet.</p>
            <p className="text-sm mt-2">Add contacts to notify them in case of emergency.</p>
          </div>
        ) : (
          contacts.map((contact) => (
            <Card key={contact.id}>
              <CardContent className="p-4 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{contact.name}</h3>
                    {contact.priority === 'high' && (
                      <span className="px-2 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-medium dark:bg-red-900/30 dark:text-red-400">
                        High Priority
                      </span>
                    )}
                  </div>
                  <div className="flex items-center text-muted-foreground text-sm mt-1 gap-4">
                    <span className="flex items-center"><Phone className="w-3 h-3 mr-1"/> {contact.phone}</span>
                    {contact.allowTracking && (
                      <span className="flex items-center text-primary"><MapPin className="w-3 h-3 mr-1"/> Tracking Allowed</span>
                    )}
                  </div>
                </div>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive hover:bg-destructive/10" onClick={() => handleDelete(contact.id)}>
                  <Trash2 className="w-5 h-5" />
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
