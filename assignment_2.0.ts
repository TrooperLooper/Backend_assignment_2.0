let running = true;

while (running) {
  const choice = prompt(`
    ContactBook Menu:
    1. Add Contact
    2. List Contact
    3. Find by name
    4. Remove by id
    5. Exit
    Enter your choice: `);

  switch (choice) {
    case "1":
      addContact();
      break;

    case "2":
      listContacts();
      break;

    case "3":
      findByName();
      break;

    case "4":
      removeById();
      break;

    case "5":
      running = false;
      alert("Thank you for using my phonebook!");
      break;

    default:
      console.log("Invalid choice.");
  }
}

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
    return true;
  }
  return false;
}
