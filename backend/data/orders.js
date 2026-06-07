// Commandes d'exemple — PauseManger (démo).
// Historique pré-rempli, rattaché aux comptes pré-écrits (backend/data/users.js).
// Sert d'état initial à la vue « Mes commandes » du frontend, qui fusionne ces
// commandes seed avec celles créées pendant la session (stockées en localStorage).
//
// Forme d'un article = un article de panier (voir CartContext) :
//   { uid, name, price, emoji, restaurantName, image, quantity }
// uid = `${restaurantId}-${itemId}`.

module.exports = [
  {
    id: 'PM-100412',
    userEmail: 'client@demo.fr',
    items: [
      { uid: '1-1', name: 'Maki California', price: 8.99, emoji: '🍣', restaurantName: 'Sushi Master', quantity: 2, image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=400&q=80' },
      { uid: '1-2', name: 'Sashimi Saumon', price: 12.99, emoji: '🍣', restaurantName: 'Sushi Master', quantity: 1, image: 'https://images.unsplash.com/photo-1607301405390-d831c242f59b?auto=format&fit=crop&w=400&q=80' },
    ],
    subtotal: 30.97,
    deliveryFee: 0,
    total: 30.97,
    address: '12 Rue de la Paix, 75002 Paris',
    status: 'Livrée',
    createdAt: '2026-05-28T19:32:00.000Z',
  },
  {
    id: 'PM-100598',
    userEmail: 'client@demo.fr',
    items: [
      { uid: '3-1', name: 'Classic Burger', price: 8.99, emoji: '🍔', restaurantName: 'Burger House', quantity: 1, image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80' },
      { uid: '3-3', name: 'Bacon Burger', price: 10.99, emoji: '🍔', restaurantName: 'Burger House', quantity: 1, image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80' },
    ],
    subtotal: 19.98,
    deliveryFee: 2.5,
    total: 22.48,
    address: '12 Rue de la Paix, 75002 Paris',
    status: 'En route',
    createdAt: '2026-06-06T12:08:00.000Z',
  },
  {
    id: 'PM-100473',
    userEmail: 'thomas@demo.fr',
    items: [
      { uid: '2-1', name: 'Margherita', price: 9.99, emoji: '🍕', restaurantName: 'Pizza Roma', quantity: 1, image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=400&q=80' },
      { uid: '2-2', name: 'Quattro Formaggi', price: 12.99, emoji: '🍕', restaurantName: 'Pizza Roma', quantity: 1, image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&q=80' },
      { uid: '2-3', name: 'Diavola', price: 11.99, emoji: '🍕', restaurantName: 'Pizza Roma', quantity: 1, image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80' },
    ],
    subtotal: 34.97,
    deliveryFee: 0,
    total: 34.97,
    address: '8 Avenue des Champs, 75008 Paris',
    status: 'Livrée',
    createdAt: '2026-06-02T20:15:00.000Z',
  },
];
