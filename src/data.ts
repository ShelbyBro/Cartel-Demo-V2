export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Basic' | 'Drop Shoulder';
  colors: string[];
  sizes: string[];
  image: string;
  hoverImage: string;
  description: string;
  isNew?: boolean;
  isPrinted?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Signature Crew Tee',
    price: 35,
    category: 'Basic',
    colors: ['#121212', '#FFFFFF', '#4A4A4A'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1554568218-0f1715e72254?auto=format&fit=crop&w=800&q=80',
    description: 'The foundation of every wardrobe. 200gsm premium cotton with a precision fit.',
    isNew: true
  },
  {
    id: '2',
    name: 'Urban Drop Shoulder',
    price: 45,
    category: 'Drop Shoulder',
    colors: ['#1C1C1C', '#F5F5F3'],
    sizes: ['M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1583744946564-b52ac1c389c8?auto=format&fit=crop&w=800&q=80',
    description: 'Relaxed silhouette for the modern street aesthetic. Heavyweight fabric.',
    isPrinted: true
  },
  {
    id: '3',
    name: 'Essential V-Neck',
    price: 32,
    category: 'Basic',
    colors: ['#FFFFFF', '#2E5BFF'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80',
    description: 'Clean lines and breathable comfort. Perfect for layering.',
  },
  {
    id: '4',
    name: 'Graphic Drop Shoulder',
    price: 50,
    category: 'Drop Shoulder',
    colors: ['#121212'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
    description: 'Limited edition print on our signature drop shoulder fit.',
    isPrinted: true,
    isNew: true
  },
  {
    id: '5',
    name: 'Midnight Pocket Tee',
    price: 38,
    category: 'Basic',
    colors: ['#121212', '#1C1C1C'],
    sizes: ['M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1618354691229-88d47f285158?auto=format&fit=crop&w=800&q=80',
    description: 'Subtle detail, maximum impact. Featuring a reinforced chest pocket.',
  },
  {
    id: '6',
    name: 'Cobalt Performance Tee',
    price: 42,
    category: 'Basic',
    colors: ['#2E5BFF'],
    sizes: ['S', 'M', 'L', 'XL'],
    image: 'https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=800&q=80',
    hoverImage: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80',
    description: 'Moisture-wicking tech meets premium aesthetic. Made to move.',
  }
];
