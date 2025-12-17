import React from 'react';
import { FoodCategory } from '../types';
import { Utensils, Coffee, IceCream, Pizza, Soup } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  selectedCategory: FoodCategory;
  onSelectCategory: (category: FoodCategory) => void;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  selectedCategory, 
  onSelectCategory,
  onClose
}) => {
  
  const getIcon = (cat: FoodCategory) => {
    switch (cat) {
      case FoodCategory.NOODLES: return <Utensils size={18} />;
      case FoodCategory.RICE: return <Soup size={18} />; // Soup icon acts as rice/meal generic
      case FoodCategory.DESSERT: return <IceCream size={18} />;
      case FoodCategory.BEVERAGE: return <Coffee size={18} />;
      case FoodCategory.SNACK: return <Pizza size={18} />;
      default: return <Utensils size={18} />;
    }
  };

  return (
    <>
      {/* Overlay for mobile */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-[1100] md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Panel */}
      <div 
        className={`
          fixed top-0 left-0 h-full w-64 bg-white shadow-xl z-[1200] transform transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        <div className="p-6 border-b">
          <h2 className="text-xl font-bold text-gray-800">Categories</h2>
          <p className="text-xs text-gray-500 mt-1">Filter restaurants by type</p>
        </div>
        
        <nav className="p-4 space-y-2">
          {Object.values(FoodCategory).map((category) => (
            <button
              key={category}
              onClick={() => onSelectCategory(category)}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all
                ${selectedCategory === category 
                  ? 'bg-orange-100 text-orange-700 shadow-sm' 
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'}
              `}
            >
              {getIcon(category)}
              {category}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t bg-gray-50">
           <p className="text-xs text-center text-gray-400">
             Tainan Foodie Map &copy; 2025
           </p>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
