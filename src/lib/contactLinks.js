import { contact } from '../data/portfolio';

export const whatsappLink = (message) =>
  `https://wa.me/${contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject) =>
  subject ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}` : `mailto:${contact.email}`;

/** The free first call. Change the length here and it changes on every page. */
export const freeCall = {
  minutes: 20,
  message:
    'Hello, I would like to book the free 20-minute call. My business is: \nWhat I need help with: \nGood days and times for me (with my city): ',
};
