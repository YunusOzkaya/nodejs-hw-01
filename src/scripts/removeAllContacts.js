import { readContacts } from '../utils/readContacts.js';
import { writeContacts } from '../utils/writeContacts.js';

export const removeAllContacts = async () => {
  let data = await readContacts();
  data = [];
  await writeContacts(data);
};

removeAllContacts();
