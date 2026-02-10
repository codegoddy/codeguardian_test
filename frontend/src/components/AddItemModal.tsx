import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus } from 'lucide-react';
import { FoodIcon, getCategoryIcon } from './FoodIcon';
import type { PantryItem, FoodCategory, FoodIconType } from '../types';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (item: Omit<PantryItem, 'id' | 'dateAdded'>) => void;
}

const categories: { value: FoodCategory; label: string }[] = [
  { value: 'produce', label: 'Produce' },
  { value: 'dairy', label: 'Dairy' },
  { value: 'meat', label: 'Meat' },
  { value: 'seafood', label: 'Seafood' },
  { value: 'grains', label: 'Grains' },
  { value: 'canned', label: 'Canned' },
  { value: 'frozen', label: 'Frozen' },
  { value: 'bakery', label: 'Bakery' },
  { value: 'condiments', label: 'Condiments' },
  { value: 'beverages', label: 'Beverages' },
  { value: 'snacks', label: 'Snacks' },
  { value: 'other', label: 'Other' },
];

export function AddItemModal({ isOpen, onClose, onAdd }: AddItemModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState<FoodCategory>('produce');
  const [quantity, setQuantity] = useState(1);
  const [unit, setUnit] = useState('pieces');
  // Default equal to today + 7 days
  const [expirationDate, setExpirationDate] = useState(
    new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
  );
  const [notes, setNotes] = useState('');

  const suggestedIcon = getCategoryIcon(category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd({
      name,
      category,
      quantity,
      unit,
      expirationDate: new Date(expirationDate),
      iconType: suggestedIcon as FoodIconType,
      notes: notes || undefined,
    });
    resetForm();
    onClose();
  };

  const resetForm = () => {
    setName('');
    setCategory('produce');
    setQuantity(1);
    setUnit('pieces');
    setExpirationDate(new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
    setNotes('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-xl glass-panel rounded-3xl z-[90] overflow-hidden max-h-[90vh] flex flex-col shadow-2xl shadow-accent-500/10"
          >
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <h2 className="text-xl font-bold text-white tracking-tight">Add to Pantry</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 overflow-y-auto flex-1 custom-scrollbar space-y-6">
              {/* Preview & Name */}
              <div className="flex gap-6 items-start">
                <div className="flex-shrink-0 w-20 h-20 rounded-2xl bg-void-900/50 border border-white/10 flex items-center justify-center shadow-inner">
                  <FoodIcon type={suggestedIcon} size={48} />
                </div>
                <div className="flex-1 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wide">
                      Item Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Fresh Apples"
                      className="w-full px-4 py-3 bg-void-900/50 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
                      autoFocus
                      required
                    />
                  </div>
                </div>
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wide">
                  Category
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                  {categories.map((cat) => (
                    <button
                      key={cat.value}
                      type="button"
                      onClick={() => setCategory(cat.value)}
                      className={`px-3 py-2 rounded-lg text-xs font-medium transition-all border ${category === cat.value
                          ? 'bg-accent-500 text-white border-accent-400 shadow-lg shadow-accent-500/20'
                          : 'bg-void-900/30 text-gray-400 border-white/5 hover:bg-white/5 hover:border-white/10'
                        }`}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity & Expiration Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {/* Quantity Group */}
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wide">
                      Quantity
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min="0.1"
                        step="0.1"
                        value={quantity}
                        onChange={(e) => setQuantity(parseFloat(e.target.value))}
                        className="w-full px-4 py-3 bg-void-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
                        required
                      />
                      <select
                        value={unit}
                        onChange={(e) => setUnit(e.target.value)}
                        className="px-2 py-3 bg-void-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all"
                      >
                        <option value="pieces">pcs</option>
                        <option value="lbs">lbs</option>
                        <option value="kg">kg</option>
                        <option value="oz">oz</option>
                        <option value="g">g</option>
                        <option value="cups">cups</option>
                        <option value="bottles">btl</option>
                        <option value="boxes">box</option>
                        <option value="bags">bag</option>
                        <option value="cans">can</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Expiration */}
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wide">
                    Expiration Date
                  </label>
                  <input
                    type="date"
                    value={expirationDate}
                    onChange={(e) => setExpirationDate(e.target.value)}
                    className="w-full px-4 py-3 bg-void-900/50 border border-white/10 rounded-xl text-white focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all [color-scheme:dark]"
                    required
                  />
                </div>
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-medium text-gray-400 mb-1.5 uppercase tracking-wide">
                  Notes <span className="text-gray-600 normal-case tracking-normal ml-1">(Optional)</span>
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Storage instructions, brand, etc."
                  rows={2}
                  className="w-full px-4 py-3 bg-void-900/50 border border-white/10 rounded-xl text-white placeholder-gray-600 focus:outline-none focus:border-accent-500/50 focus:ring-1 focus:ring-accent-500/50 transition-all resize-none"
                />
              </div>

              {/* Submit */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-accent-500 hover:bg-accent-400 text-white rounded-xl font-bold shadow-lg shadow-accent-500/20 hover:shadow-accent-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  <Plus size={20} />
                  Add to Pantry
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
