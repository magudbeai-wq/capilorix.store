// Capilorix editorial identity.
// Honest byline: Capilorix is a small independent editorial site, not a
// laboratory and not a team of doctors. We compare published ingredients,
// listed prices and merchant offers so readers can decide for themselves.

export const authors = [
  {
    id: 'capilorix-editorial-team',
    name: 'Capilorix Editorial Team',
    title: 'Independent Beauty Research Editors',
    bio: 'The Capilorix Editorial Team researches beauty and haircare products by comparing published ingredient lists, product features, listed prices and merchant terms. We are editors and shoppers, not doctors, dermatologists or a testing laboratory, and our guides are desk research — not medical advice and not hands-on lab testing. Always check the merchant page for the current price and read recent buyer reviews before ordering.',
    qualifications: [
      'Ingredient and feature comparison',
      'Listed-price and merchant-offer research',
      'Affiliate links disclosed on every guide'
    ],
    avatar: '/pinterest-avatar.jpg',
    social: { pinterest: 'https://www.pinterest.com/capilorix/' }
  }
];

export function getAuthorById(id) {
  return authors.find(a => a.id === id) || authors[0];
}
