import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Check, ShoppingCart } from 'lucide-react';
import type { ShoppingListItem, AisleCategory } from '../types';

interface ShoppingListProps {
  items: ShoppingListItem[];
  onAddItem: (item: Omit<ShoppingListItem, 'id' | 'dateAdded'>) => void;
  onToggleItem: (id: string) => void;
  onRemoveItem: (id: string) => void;
  onReorderItems: (items: ShoppingListItem[]) => void;
}

const aisles: { value: AisleCategory; label: string; color: string }[] = [
  { value: 'produce', label: 'Fresh Produce', color: '#059669' },
  { value: 'dairy', label: 'Dairy & Eggs', color: '#1d4ed8' },
  { value: 'meat-seafood', label: 'Proteins', color: '#b91c1c' },
  { value: 'bakery', label: 'Artisanal Bakery', color: '#92400e' },
  { value: 'frozen', label: 'Chilled & Frozen', color: '#0369a1' },
  { value: 'canned-goods', label: 'Larder Essentials', color: '#4b5563' },
  { value: 'dry-goods', label: 'Grains & Pasta', color: '#d97706' },
  { value: 'beverages', label: 'Cellar & Drinks', color: '#be185d' },
  { value: 'snacks', label: 'Provisions', color: '#ea580c' },
  { value: 'condiments-spices', label: 'Spices & Flavors', color: '#6d28d9' },
  { value: 'household', label: 'Utility', color: '#334155' },
  { value: 'other', label: 'Miscellaneous', color: '#64748b' },
];

function getAisleForItem(name: string): AisleCategory {
  const nameLower = name.toLowerCase();

  if (nameLower.match(/apple|banana|carrot|lettuce|tomato|onion|potato|broccoli|spinach|fruit|vegetable/)) return 'produce';
  if (nameLower.match(/milk|cheese|yogurt|butter|cream|egg/)) return 'dairy';
  if (nameLower.match(/chicken|beef|pork|turkey|meat|steak|burger/)) return 'meat-seafood';
  if (nameLower.match(/fish|salmon|shrimp|tuna|seafood/)) return 'meat-seafood';
  if (nameLower.match(/bread|bagel|muffin|croissant|roll/)) return 'bakery';
  if (nameLower.match(/frozen|ice cream|pizza|fries/)) return 'frozen';
  if (nameLower.match(/can|canned|soup|beans|corn/)) return 'canned-goods';
  if (nameLower.match(/pasta|rice|cereal|flour|sugar|grain|oat/)) return 'dry-goods';
  if (nameLower.match(/juice|soda|water|coffee|tea|drink|beverage/)) return 'beverages';
  if (nameLower.match(/chip|cookie|cracker|candy|snack|nut/)) return 'snacks';
  if (nameLower.match(/sauce|oil|vinegar|spice|seasoning|salt|pepper|ketchup|mustard/)) return 'condiments-spices';
  if (nameLower.match(/paper|soap|detergent|cleaner|toilet|tissue/)) return 'household';

  return 'other';
}

export function ShoppingList({ items, onAddItem, onToggleItem, onRemoveItem }: ShoppingListProps) {
  const [newItemName, setNewItemName] = useState('');
  const [newItemQuantity, setNewItemQuantity] = useState(1);
  const [newItemUnit, setNewItemUnit] = useState('pieces');
  const [showAddForm, setShowAddForm] = useState(false);

  const groupedItems = useMemo(() => {
    const groups: Record<AisleCategory, ShoppingListItem[]> = {
      produce: [], dairy: [], 'meat-seafood': [], bakery: [], frozen: [],
      'canned-goods': [], 'dry-goods': [], beverages: [], snacks: [],
      'condiments-spices': [], household: [], other: [],
    };

    items.forEach(item => {
      groups[item.aisle].push(item);
    });

    return groups;
  }, [items]);

  const checkedCount = items.filter(item => item.checked).length;
  const progress = items.length > 0 ? (checkedCount / items.length) * 100 : 0;

  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemName.trim()) return;

    onAddItem({
      name: newItemName.trim(),
      quantity: newItemQuantity,
      unit: newItemUnit,
      aisle: getAisleForItem(newItemName),
      checked: false,
    });

    setNewItemName('');
    setNewItemQuantity(1);
    setShowAddForm(false);
  };

  const clearChecked = () => {
    items.filter(item => item.checked).forEach(item => onRemoveItem(item.id));
  };

  return (
    <div className="h-full flex flex-col bg-transparent relative overflow-hidden">
      {/* Header Section */}
      <div className="p-8 border-b border-white/5 space-y-8 bg-void-950/40 backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="text-4xl font-bold text-white tracking-tight text-serif">Provision List</h2>
            <p className="text-gold/60 text-sm mt-3 font-medium tracking-wide">
              {checkedCount} of {items.length} essentials captured
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setShowAddForm(true)}
            className="flex items-center justify-center gap-2 px-6 py-3 bg-gold hover:bg-yellow-600 text-void-950 rounded-full font-bold shadow-2xl transition-all"
          >
            <Plus size={18} />
            <span>Add Provision</span>
          </motion.button>
        </div>

        <div className="relative h-px bg-white/5 overflow-hidden">
          <motion.div
            className="absolute inset-y-0 left-0 bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: "circOut" }}
          />
        </div>

        {checkedCount > 0 && (
          <button
            onClick={clearChecked}
            className="text-[10px] font-black uppercase tracking-[0.2em] text-gold/60 hover:text-gold transition-colors"
          >
            Purge acquired items
          </button>
        )}
      </div>

      {/* Add Provision Form */}
      <AnimatePresence>
        {showAddForm && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-white/5 overflow-hidden"
          >
            <form onSubmit={handleAddItem} className="p-10 bg-white/[0.02] space-y-8">
              <div className="flex flex-col lg:flex-row gap-6">
                <div className="flex-1 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-white/30 ml-4">Item Denomination</label>
                  <input
                    type="text"
                    value={newItemName}
                    onChange={(e) => setNewItemName(e.target.value)}
                    placeholder="Enter ingredient name..."
                    className="w-full px-6 py-4 bg-void-950 border border-white/10 rounded-2xl text-white placeholder-white/10 focus:outline-none focus:border-gold/30 transition-all font-medium text-lg"
                    autoFocus
                  />
                </div>
                <div className="flex gap-4">
                  <div className="w-24 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/30 text-center block">Qty</label>
                    <input
                      type="number"
                      min="0.1"
                      step="0.1"
                      value={newItemQuantity}
                      onChange={(e) => setNewItemQuantity(parseFloat(e.target.value))}
                      className="w-full px-4 py-4 bg-void-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-gold/30 transition-all text-center font-bold"
                    />
                  </div>
                  <div className="w-40 space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-white/30 text-center block">Unit</label>
                    <select
                      value={newItemUnit}
                      onChange={(e) => setNewItemUnit(e.target.value)}
                      className="w-full px-6 py-4 bg-void-950 border border-white/10 rounded-2xl text-white focus:outline-none focus:border-gold/30 transition-all appearance-none cursor-pointer font-bold"
                    >
                      <option value="pieces">pieces</option>
                      <option value="lbs">lbs</option>
                      <option value="oz">oz</option>
                      <option value="cups">cups</option>
                      <option value="bottles">bottles</option>
                      <option value="boxes">boxes</option>
                      <option value="bags">bags</option>
                    </select>
                  </div>
                </div>
              </div>
              <div className="flex justify-end items-center gap-8">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="text-[10px] font-black uppercase tracking-widest text-white/30 hover:text-white transition-colors"
                >
                  Discard
                </button>
                <button
                  type="submit"
                  className="px-10 py-4 bg-gradient-to-r from-accent-sage to-accent-rosemary text-white rounded-full font-black uppercase tracking-widest text-xs shadow-xl hover:scale-105 border border-white/10 transition-transform"
                >
                  Append to Registry
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Items List */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-8 ring-1 ring-white/10 opacity-40">
              <ShoppingCart size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 text-serif">List Vacuum</h3>
            <p className="text-white/40 max-w-sm mx-auto font-medium">
              Your shopping registry is currently unoccupied. Prepare for your next culinary expedition.
            </p>
          </div>
        ) : (
          <div className="space-y-12 max-w-4xl mx-auto">
            {aisles.map((aisle) => {
              const aisleItems = groupedItems[aisle.value];
              if (aisleItems.length === 0) return null;

              return (
                <motion.div
                  key={aisle.value}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-center gap-6">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-white/40 whitespace-nowrap">
                      {aisle.label}
                    </h3>
                    <div className="h-px bg-white/5 flex-1" />
                    <span className="text-[10px] font-bold font-mono text-gold/30">
                      {aisleItems.filter(i => i.checked).length}/{aisleItems.length}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {aisleItems.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        className={`flex items-center gap-6 px-8 py-5 premium-card rounded-2xl group transition-all duration-500 ${item.checked ? 'opacity-40 grayscale' : ''
                          }`}
                      >
                        <button
                          onClick={() => onToggleItem(item.id)}
                          className={`flex-shrink-0 w-6 h-6 rounded-full border flex items-center justify-center transition-all duration-500 ${item.checked
                            ? 'bg-gold border-gold'
                            : 'border-white/10 group-hover:border-gold/50 bg-transparent'
                            }`}
                        >
                          {item.checked && <Check size={14} className="text-void-950" strokeWidth={4} />}
                        </button>

                        <div className="flex-1 min-w-0">
                          <p className={`text-lg font-medium transition-all duration-500 ${item.checked ? 'text-white/40 line-through' : 'text-white'
                            }`}>
                            {item.name}
                          </p>
                          <p className="text-[10px] font-bold uppercase tracking-widest text-white/20 mt-1">
                            {item.quantity} {item.unit}
                          </p>
                        </div>

                        <button
                          onClick={() => onRemoveItem(item.id)}
                          className="opacity-0 group-hover:opacity-100 p-3 hover:bg-terracotta/10 rounded-full transition-all text-white/20 hover:text-terracotta"
                        >
                          <Trash2 size={18} />
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

