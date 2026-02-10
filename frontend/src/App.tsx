import { useState, useEffect, useCallback } from 'react';
import type { PantryItem, Recipe, ShoppingListItem, ViewMode } from './types';
import { samplePantryItems, sampleRecipes, sampleShoppingList } from './data/sampleData';
import { Inventory } from './components/Inventory';
import { RecipeDiscovery } from './components/RecipeDiscovery';
import { ShoppingList } from './components/ShoppingList';
import { motion, AnimatePresence } from 'framer-motion';
import { ChefHat, BookOpen, ShoppingCart } from 'lucide-react';

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('inventory');
  const [pantryItems, setPantryItems] = useState<PantryItem[]>([]);
  const [recipes] = useState<Recipe[]>(sampleRecipes);
  const [shoppingItems, setShoppingItems] = useState<ShoppingListItem[]>([]);
  const [initialized, setInitialized] = useState(false);

  // Initialize with sample data
  useEffect(() => {
    if (!initialized) {
      setPantryItems(samplePantryItems);
      setShoppingItems(sampleShoppingList);
      setInitialized(true);
    }
  }, [initialized]);

  // Pantry actions
  const handleAddPantryItem = useCallback((item: Omit<PantryItem, 'id' | 'dateAdded'>) => {
    const newItem: PantryItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date(),
    };
    setPantryItems((prev) => [...prev, newItem]);
  }, []);

  const handleRemovePantryItem = useCallback((id: string) => {
    setPantryItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleConsumeItem = useCallback((id: string, quantity: number) => {
    setPantryItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQuantity = Math.max(0, item.quantity - quantity);
          return newQuantity <= 0 ? null : { ...item, quantity: newQuantity };
        }
        return item;
      }).filter(Boolean) as PantryItem[]
    );
  }, []);

  // Shopping list actions
  const handleAddShoppingItem = useCallback((item: Omit<ShoppingListItem, 'id' | 'dateAdded'>) => {
    const newItem: ShoppingListItem = {
      ...item,
      id: Date.now().toString(),
      dateAdded: new Date(),
    };
    setShoppingItems((prev) => [...prev, newItem]);
  }, []);

  const handleToggleShoppingItem = useCallback((id: string) => {
    setShoppingItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  }, []);

  const handleRemoveShoppingItem = useCallback((id: string) => {
    setShoppingItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleReorderShoppingItems = useCallback((items: ShoppingListItem[]) => {
    setShoppingItems(items);
  }, []);

  const navItems: { mode: ViewMode; label: string; icon: typeof ChefHat }[] = [
    { mode: 'inventory', label: 'THE LARDIER', icon: ChefHat },
    { mode: 'recipes', label: 'CUISINE INSPIRATION', icon: BookOpen },
    { mode: 'shopping', label: 'PROVISIONS REGISTRY', icon: ShoppingCart },
  ];

  return (
    <div className="min-h-screen text-gray-100 font-sans selection:bg-accent-500/30">
      {/* Premium Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 premium-glass border-b-0">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center gap-5">
              <motion.div
                whileHover={{ rotate: -5, scale: 1.05 }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent-sage to-accent-rosemary flex items-center justify-center shadow-2xl shadow-black/40 border border-white/5"
              >
                <ChefHat className="text-white" size={24} />
              </motion.div>
              <div className="flex flex-col">
                <h1 className="text-2xl font-bold tracking-tight text-white text-serif">
                  L'Art de <span className="text-gold">La Cuisine</span>
                </h1>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 mt-0.5">Kitchen Registry</span>
              </div>
            </div>

            {/* Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <button
                  key={item.mode}
                  onClick={() => setViewMode(item.mode)}
                  className={`relative px-2 py-1 text-xs font-black uppercase tracking-[0.2em] transition-all duration-300 ${viewMode === item.mode ? 'text-gold' : 'text-white/30 hover:text-white/60'
                    }`}
                >
                  {viewMode === item.mode && (
                    <motion.div
                      layoutId="nav-line"
                      className="absolute -bottom-2 left-0 right-0 h-px bg-gold shadow-[0_0_8px_rgba(212,175,55,0.8)]"
                    />
                  )}
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-24 sm:pb-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={viewMode}
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.99 }}
              transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
              className="premium-glass rounded-[32px] overflow-hidden min-h-[70vh] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)] border border-white/[0.03]"
            >
              {viewMode === 'inventory' && (
                <Inventory
                  items={pantryItems}
                  onAddItem={handleAddPantryItem}
                  onRemoveItem={handleRemovePantryItem}
                  onConsumeItem={handleConsumeItem}
                />
              )}
              {viewMode === 'recipes' && (
                <RecipeDiscovery
                  recipes={recipes}
                  pantryItems={pantryItems}
                />
              )}
              {viewMode === 'shopping' && (
                <ShoppingList
                  items={shoppingItems}
                  onAddItem={handleAddShoppingItem}
                  onToggleItem={handleToggleShoppingItem}
                  onRemoveItem={handleRemoveShoppingItem}
                  onReorderItems={handleReorderShoppingItems}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Mobile Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/5 sm:hidden pb-safe">
        <div className="flex items-center justify-around p-2">
          {navItems.map((item) => (
            <button
              key={item.mode}
              onClick={() => setViewMode(item.mode)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${viewMode === item.mode
                ? 'text-accent-400'
                : 'text-gray-500 hover:text-gray-300'
                }`}
            >
              <div className={`p-1.5 rounded-full transition-all ${viewMode === item.mode ? 'bg-accent-500/10' : ''}`}>
                <item.icon size={20} className={viewMode === item.mode ? "drop-shadow-[0_0_8px_rgba(52,211,153,0.5)]" : ""} />
              </div>
              <span className="text-[10px] font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}

export default App;
