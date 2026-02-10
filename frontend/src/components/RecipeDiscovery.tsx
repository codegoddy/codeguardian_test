import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Clock, Users, ChefHat, X } from 'lucide-react';
import type { Recipe, PantryItem } from '../types';

interface RecipeDiscoveryProps {
  recipes: Recipe[];
  pantryItems: PantryItem[];
}

export function RecipeDiscovery({ recipes, pantryItems }: RecipeDiscoveryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');

  const getMatchingIngredients = (recipe: Recipe) => {
    const pantryNames = pantryItems.map(item => item.name.toLowerCase());
    return recipe.ingredients.filter(ing =>
      pantryNames.some(name =>
        name.includes(ing.name.toLowerCase()) ||
        ing.name.toLowerCase().includes(name)
      )
    );
  };

  const getMissingIngredients = (recipe: Recipe) => {
    const pantryNames = pantryItems.map(item => item.name.toLowerCase());
    return recipe.ingredients.filter(ing =>
      !pantryNames.some(name =>
        name.includes(ing.name.toLowerCase()) ||
        ing.name.toLowerCase().includes(name)
      )
    );
  };

  const filteredRecipes = useMemo(() => {
    return recipes.filter(recipe => {
      const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesDifficulty = difficultyFilter === 'all' || recipe.difficulty === difficultyFilter;
      return matchesSearch && matchesDifficulty;
    }).sort((a, b) => {
      const aMatches = getMatchingIngredients(a).length;
      const bMatches = getMatchingIngredients(b).length;
      return bMatches - aMatches;
    });
  }, [recipes, searchQuery, difficultyFilter, pantryItems]);

  const canMakeRecipe = (recipe: Recipe) => {
    const missing = getMissingIngredients(recipe);
    return missing.length === 0 || missing.every(ing => ing.optional);
  };

  return (
    <div className="h-full flex flex-col bg-void-950/40 relative overflow-hidden">
      {/* Search and Filters Header */}
      <div className="p-8 border-b border-white/5 space-y-8 bg-void-900/60 backdrop-blur-md">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div>
              <h2 className="text-4xl font-bold text-white tracking-tight text-serif">Cuisine inspiration</h2>
              <p className="text-gold/60 text-sm mt-3 font-medium tracking-wide leading-relaxed">
                Curated masterworks based on your larder ingredients
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1 group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20 group-focus-within:text-gold transition-colors" size={18} />
            <input
              type="text"
              placeholder="Search by cuisine, ingredient, or mood..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/10 rounded-2xl text-white placeholder-white/20 focus:outline-none focus:border-gold/30 focus:ring-1 focus:ring-gold/30 transition-all font-medium"
            />
          </div>

          <div className="flex gap-2">
            {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
              <button
                key={diff}
                onClick={() => setDifficultyFilter(diff)}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${difficultyFilter === diff
                  ? 'bg-gold text-void-950 border-gold shadow-lg shadow-gold/20'
                  : 'bg-white/5 text-white/40 border-transparent hover:bg-white/10 hover:text-white'
                  }`}
              >
                {diff}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Recipes Grid */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
        {filteredRecipes.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full py-20 text-center">
            <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-8 ring-1 ring-white/10 opacity-40">
              <ChefHat size={32} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 text-serif">No matches found</h3>
            <p className="text-white/40 max-w-sm mx-auto font-medium">
              We couldn't find recipes matching your current pantry and search filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredRecipes.map((recipe) => {
                const matchingIngredients = getMatchingIngredients(recipe);
                const canMake = canMakeRecipe(recipe);
                const matchPercentage = Math.round((matchingIngredients.length / recipe.ingredients.length) * 100);

                return (
                  <motion.div
                    key={recipe.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    onClick={() => setSelectedRecipe(recipe)}
                    className="premium-card rounded-3xl overflow-hidden cursor-pointer group hover:border-gold/30 flex flex-col h-full"
                  >
                    {/* Visual Preview */}
                    <div className="aspect-[16/10] bg-void-950/40 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-accent-sage/20 to-transparent group-hover:scale-110 transition-transform duration-700" />
                      <ChefHat size={48} className="text-white/5 group-hover:text-gold/20 transition-all duration-500" />

                      {canMake && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] rounded border border-emerald-500/20 backdrop-blur-md">
                          Kitchen Ready
                        </div>
                      )}

                      <div className="absolute bottom-0 inset-x-0 h-3/4 bg-gradient-to-t from-void-950 to-transparent opacity-80" />
                      <div className="absolute bottom-6 left-6 right-6">
                        <h3 className="text-2xl font-bold text-white text-serif translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                          {recipe.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-6 flex flex-col flex-1">
                      <p className="text-white/40 text-sm mb-6 line-clamp-2 leading-relaxed italic">
                        "{recipe.description}"
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {recipe.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-gold/40 border border-gold/10 px-2 py-0.5 rounded">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-6 text-[10px] font-black uppercase tracking-widest text-white/30 mb-8 pt-6 border-t border-white/5">
                        <div className="flex items-center gap-2">
                          <Clock size={14} className="text-gold/50" />
                          <span>{recipe.prepTime + recipe.cookTime} MIN</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users size={14} className="text-gold/50" />
                          <span>{recipe.servings} PAX</span>
                        </div>
                        <div className="flex items-center gap-2 ml-auto">
                          <span className={
                            recipe.difficulty === 'easy' ? 'text-emerald-500' :
                              recipe.difficulty === 'medium' ? 'text-gold' : 'text-terracotta'
                          }>{recipe.difficulty}</span>
                        </div>
                      </div>

                      <div className="mt-auto">
                        <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-white/40 mb-3">
                          <span>Ingredients Matching</span>
                          <span className="text-gold">{matchPercentage}%</span>
                        </div>
                        <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div
                            className="h-full bg-gold shadow-[0_0_8px_rgba(212,175,55,0.4)]"
                            initial={{ width: 0 }}
                            animate={{ width: `${matchPercentage}%` }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        )}
      </div>

      <AnimatePresence>
        {selectedRecipe && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedRecipe(null)}
              className="fixed inset-0 bg-void-950/90 backdrop-blur-xl z-[60]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 40 }}
              className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-4xl premium-glass rounded-[40px] z-[70] overflow-hidden max-h-[90vh] flex flex-col border border-gold/10 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.8)]"
            >
              <div className="p-8 border-b border-white/5 flex items-center justify-between bg-void-900/40">
                <h2 className="text-3xl font-bold text-white text-serif tracking-tight">{selectedRecipe.name}</h2>
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="p-3 hover:bg-white/5 rounded-full transition-colors text-white/20 hover:text-white"
                >
                  <X size={24} />
                </button>
              </div>

              <div className="p-0 overflow-y-auto flex-1 custom-scrollbar">
                <div className="p-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-12">
                    <p className="text-white/60 text-xl font-light italic leading-relaxed border-l-2 border-gold/30 pl-8">
                      {selectedRecipe.description}
                    </p>
                  </div>

                  <div className="lg:col-span-5 space-y-10">
                    <div>
                      <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-6 border-b border-gold/10 pb-2">Necessary Elements</h3>
                      <div className="space-y-4">
                        {selectedRecipe.ingredients.map((ing, idx) => {
                          const hasInPantry = pantryItems.some(item =>
                            item.name.toLowerCase().includes(ing.name.toLowerCase()) ||
                            ing.name.toLowerCase().includes(item.name.toLowerCase())
                          );
                          return (
                            <div key={idx} className="flex items-center justify-between group">
                              <span className={`font-medium transition-colors ${hasInPantry ? 'text-white' : 'text-white/20'}`}>
                                {ing.name}
                                {ing.optional && <span className="text-white/10 ml-2 font-normal text-xs italic">Optional</span>}
                              </span>
                              <span className="text-[10px] font-bold text-gold/30 uppercase tracking-tighter">
                                {ing.quantity} {ing.unit}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-6 bg-gold/[0.02] border border-gold/10 rounded-3xl space-y-4">
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/30">
                        <span>Preparation</span>
                        <span className="text-white">{selectedRecipe.prepTime}m</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/30">
                        <span>Cooking</span>
                        <span className="text-white">{selectedRecipe.cookTime}m</span>
                      </div>
                      <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-white/30">
                        <span>Total Effort</span>
                        <span className="text-gold">{selectedRecipe.difficulty}</span>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="text-[10px] font-black uppercase tracking-[0.3em] text-gold mb-8 border-b border-gold/10 pb-2">The Process</h3>
                    <div className="space-y-12">
                      {selectedRecipe.instructions.map((step, idx) => (
                        <div key={idx} className="flex gap-8 group">
                          <span className="flex-shrink-0 text-7xl font-bold text-white/5 select-none leading-none -mt-4 transition-colors group-hover:text-gold/10">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <p className="text-white/70 text-lg pt-2 leading-[1.8] font-light">{step}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

