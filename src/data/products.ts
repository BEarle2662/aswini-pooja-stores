import { PoojaItem } from '../types';

export const COMPLETE_POOJA_KIT: PoojaItem[] = [
  {
    id: 'pasupu',
    name: 'Pasupu (Turmeric)',
    quantity: '100g',
    price: 10,
    image: 'https://images.pexels.com/photos/4198019/pexels-photo-4198019.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'kumkum',
    name: 'Kumkum',
    quantity: '100g',
    price: 10,
    image: 'https://images.pexels.com/photos/5712180/pexels-photo-5712180.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'lemons',
    name: 'Fresh Lemons',
    quantity: '9 pieces',
    price: 50,
    image: 'https://images.pexels.com/photos/1414110/pexels-photo-1414110.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'garland',
    name: 'Fresh Flower Garland',
    quantity: '1 piece',
    price: 25,
    image: 'https://images.pexels.com/photos/1906821/pexels-photo-1906821.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'camphor',
    name: 'Pure Camphor',
    quantity: '50g',
    price: 15,
    image: 'https://images.pexels.com/photos/6249421/pexels-photo-6249421.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'gayathri-sticks',
    name: 'Gayathri Incense Sticks',
    quantity: '1 pack',
    price: 15,
    image: 'https://images.pexels.com/photos/6894370/pexels-photo-6894370.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'oil-deepam',
    name: 'Oil Deepam',
    quantity: '1 piece',
    price: 30,
    image: 'https://images.pexels.com/photos/6231913/pexels-photo-6231913.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'agarbathi',
    name: 'Premium Agarbathi',
    quantity: '1 pack',
    price: 20,
    image: 'https://images.pexels.com/photos/4198017/pexels-photo-4198017.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'flowers',
    name: 'Fresh Pooja Flowers',
    quantity: '1 bunch',
    price: 50,
    image: 'https://images.pexels.com/photos/1906824/pexels-photo-1906824.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'sweets',
    name: 'Traditional Sweets',
    quantity: '500g',
    price: 140,
    image: 'https://images.pexels.com/photos/3026804/pexels-photo-3026804.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'coconuts',
    name: 'Fresh Coconuts',
    quantity: '3 pieces',
    price: 80,
    image: 'https://images.pexels.com/photos/8844856/pexels-photo-8844856.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'bananas',
    name: 'Fresh Bananas',
    quantity: '1 dozen',
    price: 70,
    image: 'https://images.pexels.com/photos/2238309/pexels-photo-2238309.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export const ADD_ON_ITEMS: PoojaItem[] = [
  {
    id: 'sambirani',
    name: 'Sambirani Dhoop',
    quantity: '1 pack',
    price: 25,
    image: 'https://images.pexels.com/photos/6231914/pexels-photo-6231914.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'blouse-piece',
    name: 'Silk Blouse Piece',
    quantity: '1 piece',
    price: 200,
    image: 'https://images.pexels.com/photos/8090185/pexels-photo-8090185.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'jidi-pikkalu',
    name: 'Jidi Pikkalu + Lemon',
    quantity: '1 set',
    price: 35,
    image: 'https://images.pexels.com/photos/4198020/pexels-photo-4198020.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'durga-vehicle',
    name: 'Durga Vehicle Bond',
    quantity: '1 piece',
    price: 150,
    image: 'https://images.pexels.com/photos/8090139/pexels-photo-8090139.jpeg?auto=compress&cs=tinysrgb&w=300'
  },
  {
    id: 'yendimirchi',
    name: 'Yendimirchi (Red Chillies)',
    quantity: '100g',
    price: 30,
    image: 'https://images.pexels.com/photos/4198022/pexels-photo-4198022.jpeg?auto=compress&cs=tinysrgb&w=300'
  }
];

export const COMPLETE_KIT_TOTAL = COMPLETE_POOJA_KIT.reduce((sum, item) => sum + item.price, 0);