import { contact } from '../data/portfolio';

export const whatsappLink = (message) =>
  `https://wa.me/${contact.whatsapp.replace('+', '')}?text=${encodeURIComponent(message)}`;

export const mailLink = (subject) =>
  subject ? `mailto:${contact.email}?subject=${encodeURIComponent(subject)}` : `mailto:${contact.email}`;
