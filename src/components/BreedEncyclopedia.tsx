import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, X, Milk, Tractor, ArrowLeftRight } from 'lucide-react';
import { cowBreeds, CowBreed } from '@/data/cowBreeds';

type BreedType = 'all' | 'milch' | 'draught' | 'dual';

const BreedEncyclopedia = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<BreedType>('all');
  const [selectedBreed, setSelectedBreed] = useState<CowBreed | null>(null);

  const filteredBreeds = useMemo(() => {
    return cowBreeds.filter(breed => {
      const matchesSearch = 
        breed.name.includes(searchQuery) ||
        breed.englishName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        breed.state.includes(searchQuery) ||
        breed.description.includes(searchQuery);
      
      const matchesType = selectedType === 'all' || breed.type === selectedType;
      
      return matchesSearch && matchesType;
    });
  }, [searchQuery, selectedType]);

  const typeFilters = [
    { id: 'all' as BreedType, label: 'सभी', icon: null, count: cowBreeds.length },
    { id: 'milch' as BreedType, label: 'दुधारू', icon: Milk, count: cowBreeds.filter(b => b.type === 'milch').length },
    { id: 'draught' as BreedType, label: 'भारवाही', icon: Tractor, count: cowBreeds.filter(b => b.type === 'draught').length },
    { id: 'dual' as BreedType, label: 'द्वि-प्रयोजनीय', icon: ArrowLeftRight, count: cowBreeds.filter(b => b.type === 'dual').length },
  ];

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'milch': return 'bg-green-100 text-green-700 border-green-300';
      case 'draught': return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'dual': return 'bg-purple-100 text-purple-700 border-purple-300';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <section className="section-padding bg-sage overflow-hidden">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            देसी गौ-नस्ल <span className="text-primary">पुस्तकालय</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            भारत की सभी 55+ ICAR पंजीकृत स्वदेशी गौ-नस्लों की विस्तृत जानकारी
          </p>
        </motion.div>

        {/* Search & Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-8"
        >
          {/* Search Input */}
          <div className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="नस्ल खोजें... (नाम, राज्य, विशेषता)"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-card border border-border focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all text-foreground placeholder:text-muted-foreground"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-secondary rounded-full"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Type Filters */}
          <div className="flex flex-wrap justify-center gap-3">
            {typeFilters.map((filter) => (
              <motion.button
                key={filter.id}
                onClick={() => setSelectedType(filter.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-5 py-3 rounded-full border-2 transition-all ${
                  selectedType === filter.id
                    ? 'bg-primary text-primary-foreground border-primary shadow-lg'
                    : 'bg-card text-foreground border-border hover:border-primary/50'
                }`}
              >
                {filter.icon && <filter.icon className="w-4 h-4" />}
                <span className="font-medium">{filter.label}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full ${
                  selectedType === filter.id ? 'bg-primary-foreground/20' : 'bg-secondary'
                }`}>
                  {filter.count}
                </span>
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-muted-foreground mb-6"
        >
          {filteredBreeds.length} नस्लें मिलीं
        </motion.p>

        {/* Breeds Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredBreeds.map((breed, index) => (
              <motion.div
                key={breed.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.02, type: 'spring', stiffness: 200, damping: 20 }}
                whileHover={{ scale: 1.03, y: -5 }}
                onClick={() => setSelectedBreed(breed)}
                className="bg-card rounded-2xl p-5 border border-border shadow-soft cursor-pointer hover:shadow-lifted transition-shadow"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-foreground">{breed.name}</h3>
                    <p className="text-sm text-muted-foreground">{breed.englishName}</p>
                  </div>
                  <span className="text-2xl">🐄</span>
                </div>

                {/* State */}
                <p className="text-sm text-muted-foreground mb-3">📍 {breed.state}</p>

                {/* Type Badge */}
                <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium border ${getTypeColor(breed.type)}`}>
                  {breed.typeHindi}
                </span>

                {/* Specialty */}
                <p className="text-sm text-muted-foreground mt-3 line-clamp-2">
                  {breed.specialty}
                </p>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredBreeds.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-4xl mb-4">🔍</p>
            <p className="text-xl text-muted-foreground">कोई नस्ल नहीं मिली</p>
            <p className="text-sm text-muted-foreground mt-2">अपनी खोज बदलकर देखें</p>
          </motion.div>
        )}

        {/* Breed Detail Modal */}
        <AnimatePresence>
          {selectedBreed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedBreed(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-card rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto border border-border shadow-lifted"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedBreed(null)}
                  className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-full transition-colors"
                >
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>

                {/* Header */}
                <div className="text-center mb-6">
                  <span className="text-6xl mb-4 block">🐄</span>
                  <h3 className="text-3xl font-bold text-foreground">{selectedBreed.name}</h3>
                  <p className="text-lg text-muted-foreground">{selectedBreed.englishName}</p>
                </div>

                {/* Type Badge */}
                <div className="flex justify-center mb-6">
                  <span className={`px-4 py-2 rounded-full text-sm font-medium border ${getTypeColor(selectedBreed.type)}`}>
                    {selectedBreed.typeHindi}
                  </span>
                </div>

                {/* Details */}
                <div className="space-y-4">
                  <div className="bg-sage rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-1">राज्य</p>
                    <p className="text-foreground font-medium">📍 {selectedBreed.state}</p>
                  </div>

                  <div className="bg-sage rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-1">विवरण</p>
                    <p className="text-foreground">{selectedBreed.description}</p>
                  </div>

                  <div className="bg-sage rounded-xl p-4">
                    <p className="text-sm text-muted-foreground mb-1">विशेषता</p>
                    <p className="text-foreground">{selectedBreed.specialty}</p>
                  </div>

                  {selectedBreed.milkYield && (
                    <div className="bg-sage rounded-xl p-4">
                      <p className="text-sm text-muted-foreground mb-1">दूध उत्पादन</p>
                      <p className="text-foreground font-medium">🥛 {selectedBreed.milkYield}</p>
                    </div>
                  )}

                  {selectedBreed.color && (
                    <div className="bg-sage rounded-xl p-4">
                      <p className="text-sm text-muted-foreground mb-1">रंग</p>
                      <p className="text-foreground">🎨 {selectedBreed.color}</p>
                    </div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default BreedEncyclopedia;
