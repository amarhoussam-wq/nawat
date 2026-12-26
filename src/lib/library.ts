import { getCollection } from 'astro:content';
import type { Locale } from './types';

export async function getBooks() {
  const books = await getCollection('books');
  return books.sort((a, b) => a.data.order - b.data.order);
}

export const libraryText: Record<Locale, Record<string, string>> = {
  ar: {
    subtitle: 'مكتبة نواة',
    title: 'كتب مجانية لتتعلم الذكاء الاصطناعي',
    intro: 'أربعة كتب من إعداد منصة نواة: اقرأها على الموقع أو نزّلها بصيغة PDF.',
    read: 'اقرأ الكتاب',
    download: 'تنزيل PDF',
    all: 'تصفح المكتبة',
    back: 'العودة إلى المكتبة',
    contents: 'محتويات الكتاب',
    note: '',
  },
  fr: {
    subtitle: 'Bibliothèque NAWAT',
    title: 'Des livres gratuits sur l’intelligence artificielle',
    intro: 'Quatre livres préparés par NAWAT, à lire en ligne ou à télécharger en PDF.',
    read: 'Lire',
    download: 'Télécharger le PDF',
    all: 'Voir la bibliothèque',
    back: 'Retour à la bibliothèque',
    contents: 'Sommaire',
    note: 'Les livres sont rédigés en arabe.',
  },
  en: {
    subtitle: 'NAWAT Library',
    title: 'Free books on artificial intelligence',
    intro: 'Four books prepared by NAWAT. Read them online or download the PDF.',
    read: 'Read',
    download: 'Download PDF',
    all: 'Browse the library',
    back: 'Back to the library',
    contents: 'Contents',
    note: 'The books are written in Arabic.',
  },
};
