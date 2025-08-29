import { Comment } from '../types/Comment';

export const commentsByProduct: Record<string, Comment[]> = {
  '1': [
    {
      id: 'c1',
      author: 'João Silva',
      rating: 5,
      comment: 'Excelente smartphone! A câmera é incrível e a bateria dura o dia todo. Recomendo muito!',
      date: '2024-01-15',
      verified: true
    },
    {
      id: 'c2',
      author: 'Maria Santos',
      rating: 4,
      comment: 'Muito bom produto, apenas achei o preço um pouco alto. Mas a qualidade compensa.',
      date: '2024-01-10',
      verified: true
    },
    {
      id: 'c3',
      author: 'Pedro Costa',
      rating: 5,
      comment: 'Melhor smartphone que já tive! Performance excelente e design premium.',
      date: '2024-01-08',
      verified: false
    }
  ],
  '2': [
    {
      id: 'c4',
      author: 'Ana Oliveira',
      rating: 5,
      comment: 'Notebook perfeito para trabalho. Muito rápido e a tela é linda!',
      date: '2024-01-12',
      verified: true
    },
    {
      id: 'c5',
      author: 'Carlos Lima',
      rating: 4,
      comment: 'Ótimo custo-benefício. Recomendo para quem precisa de performance.',
      date: '2024-01-05',
      verified: true
    }
  ],
  '3': [
    {
      id: 'c6',
      author: 'Lucia Ferreira',
      rating: 5,
      comment: 'Som incrível! O cancelamento de ruído funciona perfeitamente.',
      date: '2024-01-14',
      verified: true
    },
    {
      id: 'c7',
      author: 'Roberto Alves',
      rating: 5,
      comment: 'Melhor fone que já comprei. Conforto e qualidade sonora excepcionais.',
      date: '2024-01-09',
      verified: true
    },
    {
      id: 'c8',
      author: 'Fernanda Rocha',
      rating: 4,
      comment: 'Muito bom, apenas gostaria que a bateria durasse um pouco mais.',
      date: '2024-01-03',
      verified: false
    }
  ]
};