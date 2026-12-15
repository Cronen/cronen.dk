/// <reference types="vite/client" />

// Resolves to src/data/contact.private.ts in dev, and to an empty object in
// production builds. See privateContact() in vite.config.ts.
declare module 'virtual:private-contact' {
  const contact: import('@/data/cv').ContactInfo
  export default contact
}
