import { faker } from '@faker-js/faker';
import fs from 'fs/promises';
import { readContacts } from '../utils/readContacts.js';
import { PATH_DB } from '../constants/contacts.js';
import { writeContacts } from '../utils/writeContacts.js';
import { createFakeContact } from '../utils/createFakeContact.js';

export const addOneContact = async () => {
  const newContact = await createFakeContact();
  const data = await readContacts();
  data.push(newContact);
  await writeContacts(data);
};

addOneContact();
