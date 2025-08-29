import { Product } from '../types/Product';

export const products: Product[] = [
  {
    id: '1',
    name: 'Smartphone Premium X1',
    price: 899,
    originalPrice: 1199,
    description: 'Um smartphone revolucionário com tecnologia de ponta, câmera profissional de 108MP e bateria de longa duração.',
    images: [
      'https://images.pexels.com/photos/404280/pexels-photo-404280.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/47261/pexels-photo-47261.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Eletrônicos',
    inStock: true,
    rating: 4.8,
    reviews: 324,
    features: [
      'Tela OLED 6.7" 120Hz',
      'Câmera tripla 108MP',
      'Bateria 5000mAh',
      'Carregamento rápido 65W',
      '256GB armazenamento'
    ]
  },
  {
    id: '2',
    name: 'Notebook Ultra Pro',
    price: 1599,
    originalPrice: 1899,
    description: 'Notebook profissional com processador Intel i7, 16GB RAM e SSD 512GB. Ideal para trabalho e criação de conteúdo.',
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/812264/pexels-photo-812264.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Computadores',
    inStock: true,
    rating: 4.6,
    reviews: 156,
    features: [
      'Intel Core i7 12ª geração',
      '16GB RAM DDR4',
      'SSD 512GB NVMe',
      'Tela 15.6" Full HD',
      'Placa de vídeo dedicada'
    ]
  },
  {
    id: '3',
    name: 'Fones Wireless Elite',
    price: 299,
    originalPrice: 399,
    description: 'Fones de ouvido bluetooth com cancelamento de ruído ativo e qualidade de áudio excepcional.',
    images: [
      'https://images.pexels.com/photos/3394650/pexels-photo-3394650.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1649771/pexels-photo-1649771.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Áudio',
    inStock: true,
    rating: 4.9,
    reviews: 892,
    features: [
      'Cancelamento de ruído ativo',
      'Bateria 30h de duração',
      'Bluetooth 5.3',
      'Carregamento rápido USB-C',
      'Driver 40mm premium'
    ]
  },
  {
    id: '4',
    name: 'Smart Watch Series 7',
    price: 449,
    description: 'Relógio inteligente com monitoramento de saúde, GPS e conectividade 4G.',
    images: [
      'https://images.pexels.com/photos/1038909/pexels-photo-1038909.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/393047/pexels-photo-393047.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Wearables',
    inStock: false,
    rating: 4.7,
    reviews: 445,
    features: [
      'Monitor cardíaco 24/7',
      'GPS integrado',
      'Resistente à água 50m',
      'Tela AMOLED 1.9"',
      'Bateria 48h'
    ]
  },
  {
    id: '5',
    name: 'Camera Digital Pro',
    price: 2199,
    description: 'Câmera profissional mirrorless com sensor full frame e qualidade 4K.',
    images: [
      'https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/51383/photo-camera-subject-photographer-51383.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Fotografia',
    inStock: true,
    rating: 4.9,
    reviews: 78,
    features: [
      'Sensor full frame 24MP',
      'Gravação 4K 60fps',
      'Estabilização de 5 eixos',
      'ISO até 25.600',
      'Tela touchscreen 3.2"'
    ]
  },
  {
    id: '6',
    name: 'Tablet Pro 12"',
    price: 799,
    originalPrice: 999,
    description: 'Tablet profissional com tela de 12 polegadas, ideal para criatividade e produtividade.',
    images: [
      'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/5077047/pexels-photo-5077047.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    category: 'Tablets',
    inStock: true,
    rating: 4.5,
    reviews: 267,
    features: [
      'Tela Retina 12" 2K',
      'Processador A15 Bionic',
      '128GB armazenamento',
      'Suporte à caneta stylus',
      'Câmera dupla 12MP'
    ]
  }
];