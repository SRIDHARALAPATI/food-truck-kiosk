export const SEED_MENU = [
  { id: 'cat-chaat', name: 'Chaat & Street', items: [
    { id: 'pani-puri', name: 'Pani Puri (Golgappa)', desc: 'Crisp puri, spiced water, potato, chutneys', price: 7.0, img: 'https://images.unsplash.com/photo-1668236545701-3ee9bdb9f6b7?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'], size: ['Regular','Large (+$2)'] }, addons: [{ id:'extra-sev', name:'Extra Sev', price:0.5}, { id:'extra-chutney', name:'Extra Chutney', price:0.5}], available:true },
    { id: 'samosa-chaat', name: 'Samosa Chaat', desc: 'Crushed samosa, chana, yogurt, chutneys', price: 9.0, img: 'https://images.unsplash.com/photo-1625944526235-8ab2b0c2afe1?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'] }, addons: [{ id:'pomegranate', name:'Pomegranate', price:0.75 }], available:true },
  ]},
  { id: 'cat-curries', name: 'Curries', items: [
    { id: 'butter-chicken', name: 'Butter Chicken', desc: 'Tomato-butter sauce, cream, kasoori methi', price: 12.0, img: 'https://images.unsplash.com/photo-1625944526235-1d37fda8c9f5?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'], size: ['Regular','Large (+$2)'] }, addons: [{ id:'naan', name:'Garlic Naan', price:2.5 },{ id:'raita', name:'Raita', price:1.5 }], available:true },
    { id: 'paneer-tikka-masala', name: 'Paneer Tikka Masala', desc: 'Paneer in spiced tomato onion gravy', price: 10.5, img: 'https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'], size: ['Regular','Large (+$2)'] }, addons: [{ id:'naan-plain', name:'Plain Naan', price:2.0 },{ id:'papad', name:'Papad', price:1.0 }], available:true },
  ]},
  { id: 'cat-biryani', name: 'Biryani & Rice', items: [
    { id: 'chicken-biryani', name: 'Chicken Biryani', desc: 'Hyderabadi style basmati, saffron, spices', price: 12.5, img: 'https://images.unsplash.com/photo-1604908554027-9129d3a5a9f1?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'], size: ['Regular','Large (+$3)'] }, addons: [{ id:'egg', name:'Boiled Egg', price:1.0 },{ id:'extra-rai', name:'Extra Raita', price:1.0 }], available:true },
    { id: 'veg-pulao', name: 'Veg Pulao', desc: 'Fragrant basmati with mixed vegetables', price: 9.0, img: 'https://images.unsplash.com/photo-1625944526235-0e1fbd6b7b45?q=80&w=800&auto=format&fit=crop', options: { size: ['Regular','Large (+$2)'] }, addons: [{ id:'salad', name:'Onion Salad', price:0.75 }], available:true },
  ]},
  { id: 'cat-tandoor', name: 'Tandoor & Kebabs', items: [
    { id: 'chicken-tikka', name: 'Chicken Tikka', desc: 'Yogurt-spiced chicken, charred in tandoor', price: 11.0, img: 'https://images.unsplash.com/photo-1601050690119-6c1bdf238d2a?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'] }, addons: [{ id:'mint-chutney', name:'Mint Chutney', price:0.5 }], available:true },
    { id: 'paneer-tikka', name: 'Paneer Tikka', desc: 'Marinated cottage cheese, peppers, onions', price: 10.0, img: 'https://images.unsplash.com/photo-1604908176195-8b3e5f3cf191?q=80&w=800&auto=format&fit=crop', options: { spice: ['Mild','Medium','Hot'] }, addons: [{ id:'lemon-wedge', name:'Extra Lemon', price:0.25 }], available:true },
  ]},
  { id: 'cat-tiffin', name: 'South Indian Tiffin', items: [
    { id: 'masala-dosa', name: 'Masala Dosa', desc: 'Crispy dosa, spiced potato, chutneys, sambar', price: 9.0, img: 'https://images.unsplash.com/photo-1625944526201-3dfc7ddc2a21?q=80&w=800&auto=format&fit=crop', options: { ghee: ['No Ghee','Extra Ghee (+$1)'] }, addons: [{ id:'extra-sambar', name:'Extra Sambar', price:1.0 }], available:true },
    { id: 'idli-sambar', name: 'Idli Sambar', desc: 'Steamed rice cakes with sambar & chutney', price: 7.0, img: 'https://images.unsplash.com/photo-1662299407385-3b0b2b9b008b?q=80&w=800&auto=format&fit=crop', options: {}, addons: [{ id:'gunpowder', name:'Podi & Ghee', price:1.0 }], available:true },
  ]},
  { id: 'cat-breads', name: 'Breads & Sides', items: [
    { id: 'garlic-naan', name: 'Garlic Naan', desc: 'Tandoor-baked flatbread with garlic & butter', price: 2.5, img: 'https://images.unsplash.com/photo-1625944526201-06a0f3af98f4?q=80&w=800&auto=format&fit=crop', options: {}, addons: [], available:true },
    { id: 'aloo-paratha', name: 'Aloo Paratha', desc: 'Stuffed flatbread with spiced potato', price: 3.5, img: 'https://images.unsplash.com/photo-1605478032363-c0d7b97a1c32?q=80&w=800&auto=format&fit=crop', options: { butter: ['No Butter','Butter (+$0.5)'] }, addons: [{ id:'curd', name:'Curd', price:0.75 }], available:true },
  ]},
  { id: 'cat-beverages', name: 'Beverages & Lassi', items: [
    { id: 'mango-lassi', name: 'Mango Lassi', desc: 'Sweet mango yogurt smoothie', price: 4.5, img: 'https://images.unsplash.com/photo-1627662057412-0b4e5d2d0d86?q=80&w=800&auto=format&fit=crop', options: {}, addons: [], available:true },
    { id: 'masala-chai', name: 'Masala Chai', desc: 'Spiced Indian milk tea', price: 3.0, img: 'https://images.unsplash.com/photo-1532634896-26909d0d4b6a?q=80&w=800&auto=format&fit=crop', options: { size: ['Small','Large (+$0.5)'] }, addons: [], available:true },
  ]},
];
