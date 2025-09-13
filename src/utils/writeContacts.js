import { PATH_DB } from '../constants/contacts.js';

export const writeContacts = async (updatedContacts) => {
  const fs = await import('fs/promises');
  await fs.writeFile(PATH_DB, JSON.stringify(updatedContacts, null, 2));
};
