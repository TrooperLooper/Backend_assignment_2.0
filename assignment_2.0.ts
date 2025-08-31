interface Contact {
  id: number;
  name: string;
  email?: string;
  phone?: number;
  tags?: string[];
}

const contacts: Contact[] = [
  {
    id: 1,
    name: "Anna",
    email: "anna™gmail.com",
    phone: 12345678,
    tags: ["friends", "family"],
  },
  {
    id: 2,
    name: "Hans",
    email: "hans@gmail.com",
    phone: 87654321,
    tags: ["closeFriends", "friends"],
  },
  {
    id: 3,
    name: "Lars",
    email: "lars@gmail.com",
    phone: 11223344,
    tags: ["clients"],
  },
];

function addContact(contact: Contact): void {
  contacts.push(contact);
  console.log(`Contact ${contact.name} added.`);
}

function listContacts(): void {
  contacts.forEach((c: Contact) => {
    console.log(c.name);
  });
}

function findByName(name: string) {
  return contacts.find((contact) => contact.name === name);
}

function removeById(id: number): boolean {
  const index = contacts.findIndex((contact) => contact.id === id);
  if (index !== -1) {
    contacts.splice(index, 1);
    console.log(`Contact with id ${id} removed.`);
    return true;
  }
  return false;
}
