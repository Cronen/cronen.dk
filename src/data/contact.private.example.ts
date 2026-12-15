// Copy this file to contact.private.ts and fill in your own details.
// contact.private.ts is git-ignored and only used by `npm run dev`, so the
// details show up when you print the CV locally but never in a production build.
// Any field from ContactInfo can go here; fields in cv.ts override these.
import type { ContactInfo } from './cv'

export default {
  email: 'name@example.com',
  phone: '12 34 56 78',
  address: 'Street 1, 1234 City',
  birthdate: '2000-01-31',
} satisfies ContactInfo
