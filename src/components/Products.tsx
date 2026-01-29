import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ShoppingCart, Heart, Eye } from 'lucide-react';
import { Product } from '../types';

const products: Product[] = [
  {
    id: 1,
    name: 'Nova Pro X Headphones',
    price: 299,
    originalPrice: 399,
    image: '🎧',
    category: 'Audio',
    rating: 4.9,
    reviews: 2847,
    badge: 'Best Seller',
    colors: ['#22d3ee', '#a855f7', '#f43f5e'],
  },
  {
    id: 2,
    name: 'TechWatch Ultra',
    price: 449,
    image: '⌚',
    category: 'Wearables',
    rating: 4.8,
    reviews: 1923,
    badge: 'New',
    colors: ['#1e293b', '#f5f5f4', '#f97316'],
  },
  {
    id: 3,
    name: 'ProTab Elite 12"',
    price: 899,
    originalPrice: 1099,
    image: '📱',
    category: 'Tablets',
    rating: 4.7,
    reviews: 3421,
    colors: ['#6366f1', '#ec4899', '#14b8a6'],
  },
  {
    id: 4,
    name: 'Gaming Mouse RGB',
    price: 79,
    image: '🖱️',
    category: 'Accessories',
    rating: 4.6,
    reviews: 5678,
    badge: 'Sale',
    colors: ['#000000', '#ffffff', '#22c55e'],
  },
  {
    id: 5,
    name: 'MechKey Pro 75%',
    price: 159,
    image: '⌨️',
    category: 'Accessories',
    rating: 4.8,
    reviews: 2156,
    colors: ['#1e293b', '#f5f5f4', '#3b82f6'],
  },
  {
    id: 6,
    name: 'PowerBank 20K',
    price: 49,
    originalPrice: 69,
    image: '🔋',
    category: 'Accessories',
    rating: 4.5,
    reviews: 8932,
    badge: 'Hot Deal',
    colors: ['#1e293b', '#22d3ee'],
  },
  {
    id: 7,
    name: 'VR Headset Pro',
    price: 599,
    image: '🥽',
    category: 'VR/AR',
    rating: 4.9,
    reviews: 1247,
    badge: 'New',
    colors: ['#1e293b', '#ffffff'],
  },
  {
    id: 8,
    name: 'Smart Speaker AI',
    price: 129,
    image: '🔊',
    category: 'Audio',
    rating: 4.7,
    reviews: 4521,
    colors: ['#6b7280', '#22d3ee', '#f43f5e'],
  },
];

const categories = ['All', 'Audio', 'Wearables', 'Tablets', 'Accessories', 'VR/AR'];

interface ProductsProps {
  onAddToCart: (product: Product) => void;
}

export function Products({ onAddToCart }: ProductsProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProduct, setHoveredProduct] = useState<number | null>(null);

  const filteredProducts = activeCategory === 'All' 
    ? products 
    : products.filter(p => p.category === activeCategory);

  return (
    <section id="products" className="py-20 sm:py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[150px]" />

      <div id='Tech' className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-2 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full text-cyan-400 text-sm font-medium mb-4"
          >
            Featured Products
          </motion.span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Trending <span className="bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Tech</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore our curated collection of premium tech products with cutting-edge features
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Products Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onMouseEnter={() => setHoveredProduct(product.id)}
                onMouseLeave={() => setHoveredProduct(null)}
                className="group relative"
              >
                <div 
                  className="relative bg-gradient-to-br from-slate-800/80 to-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden transition-all duration-500 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/20"
                  style={{
                    transform: hoveredProduct === product.id 
                      ? 'perspective(1000px) rotateY(5deg) rotateX(-5deg) scale(1.02)' 
                      : 'perspective(1000px) rotateY(0deg) rotateX(0deg)',
                    transition: 'transform 0.5s ease-out',
                  }}
                >
                  {/* Badge */}
                  {product.badge && (
                    <div className={`absolute top-4 left-4 z-10 px-3 py-1 rounded-full text-xs font-bold ${
                      product.badge === 'Sale' || product.badge === 'Hot Deal'
                        ? 'bg-gradient-to-r from-red-500 to-orange-500'
                        : product.badge === 'New'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : 'bg-gradient-to-r from-cyan-500 to-purple-500'
                    } text-white`}>
                      {product.badge}
                    </div>
                  )}

                  {/* Wishlist */}
                  <motion.button
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                    className="absolute top-4 right-4 z-10 p-2 bg-white/10 backdrop-blur rounded-full text-gray-400 hover:text-red-500 hover:bg-white/20 transition-all"
                  >
                    <Heart className="w-4 h-4" />
                  </motion.button>

                  {/* Product Image */}
                  <div className="relative h-48 flex items-center justify-center bg-gradient-to-br from-white/5 to-transparent p-4">
                    <motion.span
                      animate={hoveredProduct === product.id ? { 
                        y: [-5, 5, -5],
                        rotateY: [0, 10, 0, -10, 0],
                      } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="text-7xl filter drop-shadow-2xl"
                      style={{ textShadow: '0 20px 40px rgba(0,0,0,0.5)' }}
                    >
                      {product.image}
                    </motion.span>

                    {/* Quick Actions */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={hoveredProduct === product.id ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                      className="absolute bottom-4 left-4 right-4 flex gap-2"
                    >
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="flex-1 py-2 bg-white/10 backdrop-blur rounded-lg text-white text-sm flex items-center justify-center gap-2 hover:bg-white/20 transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                        Quick View
                      </motion.button>
                    </motion.div>
                  </div>

                  {/* Product Info */}
                  <div className="p-5">
                    <p className="text-xs text-cyan-400 font-medium mb-1">{product.category}</p>
                    <h3 className="text-lg font-semibold text-white mb-2 line-clamp-1">{product.name}</h3>
                    
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-3">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3.5 h-3.5 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-yellow-400'
                                : 'text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-500">({product.reviews.toLocaleString()})</span>
                    </div>

                    {/* Colors */}
                    {product.colors && (
                      <div className="flex gap-2 mb-4">
                        {product.colors.map((color, i) => (
                          <motion.div
                            key={i}
                            whileHover={{ scale: 1.2 }}
                            className="w-5 h-5 rounded-full border-2 border-white/20 cursor-pointer"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    )}

                    {/* Price & Add to Cart */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                          ${product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 line-through">
                            ${product.originalPrice}
                          </span>
                        )}
                      </div>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onAddToCart(product)}
                        className="p-2.5 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl text-white shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-shadow"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-white/5 backdrop-blur border border-white/20 rounded-full text-white font-medium hover:bg-white/10 transition-all"
          >
            View All Products
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
