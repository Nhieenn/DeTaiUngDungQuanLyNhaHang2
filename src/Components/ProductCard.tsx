import React from 'react';
import { useCartStore } from '../Store/cartStore';

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  description?: string;
  image?: string;
  badge?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ id, name, price, description, image, badge }) => {
  const addItem = useCartStore(state => state.addItem);

  const handleAdd = () => {
    addItem({ id, name, price });
  };

  return (
    <div 
      onClick={handleAdd}
      className="bg-white p-5 rounded-[28px] shadow-sm border border-text-main/5 flex gap-5 cursor-pointer active:scale-95 hover:shadow-md transition-all group"
    >
      <div className="w-28 h-28 flex-shrink-0 rounded-2xl overflow-hidden bg-neutral-bg">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        ) : (
          <div className="w-full h-full bg-primary-light flex items-center justify-center text-primary-dark font-bold">
            {name[0]}
          </div>
        )}
      </div>
      
      <div className="flex flex-col flex-1 py-1">
        <div className="flex flex-wrap gap-1.5 mb-1.5">
          {badge && (
            <span className="bg-[#E0F2F1] text-primary-dark text-[9px] font-extrabold px-2 py-1 rounded-full uppercase tracking-wider">
              {badge}
            </span>
          )}
        </div>
        
        <h3 className="text-[17px] font-extrabold font-display leading-tight text-text-main group-hover:text-primary-dark transition-colors">{name}</h3>
        <p className="text-[12px] text-text-muted mt-1 font-medium leading-tight line-clamp-2 italic opacity-80">{description}</p>
        
        <div className="mt-auto pt-2">
          <span className="text-[16px] font-extrabold text-primary-mint">${price.toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
