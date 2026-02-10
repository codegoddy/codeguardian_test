import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, type PanInfo } from 'framer-motion';
import { AddItemModal } from './AddItemModal';
import type { PantryItem, FoodCategory } from '../types';
import { Search, Plus } from 'lucide-react';
import { format, differenceInDays } from 'date-fns';

interface InventoryProps {
  items: PantryItem[];
  onAddItem: (item: Omit<PantryItem, 'id' | 'dateAdded'>) => void;
  onRemoveItem: (id: string) => void;
  onConsumeItem: (id: string, quantity: number) => void;
}

const categories: { value: FoodCategory | 'all'; label: string; color: string }[] = [
  { value: 'all', label: 'All Items', color: '#6b7280' },
  { value: 'produce', label: 'Produce', color: '#22c55e' },
  { value: 'dairy', label: 'Dairy', color: '#3b82f6' },
  { value: 'meat', label: 'Meat', color: '#ef4444' },
  { value: 'seafood', label: 'Seafood', color: '#06b6d4' },
  { value: 'grains', label: 'Grains', color: '#f59e0b' },
  { value: 'canned', label: 'Canned', color: '#6b7280' },
  { value: 'frozen', label: 'Frozen', color: '#0ea5e9' },
  { value: 'bakery', label: 'Bakery', color: '#d97706' },
  { value: 'condiments', label: 'Condiments', color: '#8b5cf6' },
  { value: 'beverages', label: 'Beverages', color: '#ec4899' },
  { value: 'snacks', label: 'Snacks', color: '#f97316' },
  { value: 'other', label: 'Other', color: '#9ca3af' },
];

function getItemStatus(date: Date) {
  const days = differenceInDays(date, new Date());
  if (days < 0) return { label: 'DEPARTED', color: 'red' };
  if (days <= 3) return { label: 'CRITICAL', color: 'red' };
  return { label: 'OPTIMAL', color: 'gold' };
}

interface InventoryCardProps {
  item: PantryItem;
  handleDragEnd: (itemId: string, info: PanInfo) => void;
}

function InventoryCard({ item, handleDragEnd }: InventoryCardProps) {
  const daysLeft = differenceInDays(item.expirationDate, new Date());
  const progress = Math.max(0, Math.min(100, (daysLeft / 14) * 100));

  // Technical Drag Physics - Now calling at top level of component
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-10, 10]);
  const opacityConsume = useTransform(x, [20, 100], [0, 1]);
  const opacityDiscard = useTransform(x, [-100, -20], [1, 0]);



  return (
    <motion.div
      layout
      className="relative group"
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
    >
      <motion.div
        layout
        style={{ x, rotate }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={1}
        dragTransition={{ bounceStiffness: 600, bounceDamping: 35 }}
        onDragEnd={(_, info) => handleDragEnd(item.id, info)}
        whileDrag={{
          scale: 1.03,
          zIndex: 50,
          transition: { type: "spring", stiffness: 300, damping: 20 }
        }}
        whileTap={{ cursor: 'grabbing' }}
        className="relative z-10 premium-card p-10 rounded-sm cursor-grab active:cursor-grabbing will-change-transform"
      >
        <div className="flex justify-between items-start mb-16">
          <div className="space-y-1">
            <span className="block text-[8px] font-medium text-white/20 tracking-[0.4em] uppercase font-mono">
              STATUS // {daysLeft} DAYS
            </span>
            <div className="w-8 h-px bg-white/5 opacity-50" />
          </div>
          <span className="text-[8px] font-medium text-white/40 tracking-[0.2em] font-mono">
            {item.quantity} {item.unit}
          </span>
        </div>

        <h3 className="text-2xl font-light text-white text-serif mb-12 leading-tight pr-4">
          {item.name}
        </h3>

        <div className="space-y-4">
          <div className="flex justify-between items-end text-[7px] font-bold text-white/20 tracking-[0.3em] uppercase">
            <span>Zenith Date</span>
            <span className="text-white/40">{format(item.expirationDate, 'MMM dd, yyyy')}</span>
          </div>
          <div className="h-[1px] w-full bg-white/[0.04] overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="h-full bg-gold/30"
            />
          </div>
        </div>

        <div className="absolute top-10 right-10 flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="w-1 h-1 rounded-full bg-gold/40" />
        </div>
      </motion.div>

      <div className="absolute inset-0 flex items-center justify-between px-10 pointer-events-none transition-opacity">
        <motion.span
          style={{ opacity: opacityConsume }}
          className="text-[8px] font-bold tracking-[0.6em] text-gold/30 uppercase"
        >
          Consumme
        </motion.span>
        <motion.span
          style={{ opacity: opacityDiscard }}
          className="text-[8px] font-bold tracking-[0.6em] text-red-900/40 uppercase"
        >
          Discard
        </motion.span>
      </div>
    </motion.div>
  );
}

export function Inventory({ items, onAddItem, onRemoveItem, onConsumeItem }: InventoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FoodCategory | 'all'>('all');
  const [showAddModal, setShowAddModal] = useState(false);

  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [items, searchQuery, selectedCategory]);

  const expiringItems = useMemo(() => {
    return items.filter((item) => {
      const status = getItemStatus(item.expirationDate);
      return status.label !== 'OPTIMAL';
    });
  }, [items]);

  const handleDragEnd = (itemId: string, info: PanInfo) => {
    const threshold = 80; // Lowered threshold for better sensitivity
    if (info.offset.x > threshold) {
      onConsumeItem(itemId, 1);
    } else if (info.offset.x < -threshold) {
      onRemoveItem(itemId);
    }
  };

  return (
    <div className="h-full flex flex-col bg-transparent relative overflow-hidden">
      {/* Editorial Header */}
      <div className="p-10 border-b border-white/[0.02] space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-xl">
            <h2 className="text-5xl font-light text-white tracking-tight text-serif italic">
              The Lardier <span className="text-gold/60 not-italic font-bold ml-2">.01</span>
            </h2>
            <div className="flex items-center gap-4 mt-6 text-[10px] font-medium text-white/30 tracking-[0.3em] uppercase">
              <span className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-gold" />
                {items.length} Units Catalogue
              </span>
              <div className="w-px h-3 bg-white/10" />
              <span className="flex items-center gap-2">
                <div className={`w-1 h-1 rounded-full ${expiringItems.length > 0 ? 'bg-sage' : 'bg-white/10'}`} />
                {expiringItems.length} approaching zenith
              </span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-4">
            <motion.button
              whileHover={{ x: 5 }}
              onClick={() => setShowAddModal(true)}
              className="group flex items-center gap-4 text-[10px] font-bold text-white/60 hover:text-white tracking-[0.4em] uppercase transition-colors"
            >
              <span>Entry Registration</span>
              <div className="p-3 rounded-full border border-white/10 group-hover:border-gold/40 transition-colors">
                <Plus size={12} className="group-hover:text-gold" />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Minimalist Navigation */}
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="relative flex-1">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 text-white/10" size={14} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH NOMENCLATURE..."
              className="w-full pl-8 py-2 bg-transparent text-[10px] font-bold text-white tracking-[0.3em] uppercase placeholder-white/10 focus:outline-none"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setSelectedCategory(cat.value)}
                className={`text-[9px] font-bold tracking-[0.3em] uppercase whitespace-nowrap px-4 py-2 transition-all ${selectedCategory === cat.value ? 'text-gold' : 'text-white/20 hover:text-white/40'
                  }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid of Minimal Registry Cards */}
      <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
        {filteredItems.length === 0 ? (
          <div className="h-full flex items-center justify-center py-40">
            <p className="text-[10px] font-bold tracking-[0.5em] text-white/10 uppercase italic">Empty Repository</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-12">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <InventoryCard
                  key={item.id}
                  item={item}
                  handleDragEnd={handleDragEnd}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AddItemModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={onAddItem}
      />
    </div>
  );
}

