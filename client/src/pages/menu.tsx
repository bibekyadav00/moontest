import { useState } from "react";
import { MENU_ITEMS, MenuItem } from "@/lib/menu-data";
import { Input } from "@/components/ui/input";
import { Search, Leaf, Drumstick, Egg, Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const TypeIcon = ({ type }: { type: MenuItem['type'] }) => {
  if (type === 'veg') return <div className="h-4 w-4 rounded-sm border border-green-600 p-[2px] flex items-center justify-center"><div className="h-2 w-2 rounded-full bg-green-600" /></div>;
  if (type === 'non-veg') return <div className="h-4 w-4 rounded-sm border border-red-600 p-[2px] flex items-center justify-center"><div className="h-0 w-0 border-l-[4px] border-r-[4px] border-t-[6px] border-l-transparent border-r-transparent border-t-red-600" /></div>;
  if (type === 'egg') return <div className="h-4 w-4 rounded-sm border border-yellow-600 p-[2px] flex items-center justify-center"><div className="h-2 w-2 rounded-full bg-yellow-600" /></div>;
  return null;
};

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeFilter === "all") return matchesSearch;
    if (activeFilter === "veg") return matchesSearch && item.type === 'veg';
    if (activeFilter === "non-veg") return matchesSearch && (item.type === 'non-veg' || item.type === 'egg');
    
    return matchesSearch;
  });

  // Group by category
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-2 block">Culinary Delights</span>
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-4 text-foreground">
             Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">Menu</span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our diverse range of hygienic and delicious options, crafted to fuel your day.
          </p>
        </motion.div>

        {/* Filters & Search */}
        <div className="sticky top-24 z-40 bg-background/80 backdrop-blur-xl py-4 -mx-4 px-4 border-b border-border/50 mb-8 transition-all">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                placeholder="Search dishes..."
                className="pl-12 h-12 rounded-full bg-secondary/50 border-transparent focus:border-primary focus:bg-background transition-all shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            <Tabs defaultValue="all" value={activeFilter} onValueChange={setActiveFilter} className="w-full md:w-auto">
              <TabsList className="grid w-full grid-cols-3 h-12 rounded-full p-1 bg-secondary/50">
                <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm">All</TabsTrigger>
                <TabsTrigger value="veg" className="rounded-full data-[state=active]:bg-green-500 data-[state=active]:text-white data-[state=active]:shadow-sm">Veg</TabsTrigger>
                <TabsTrigger value="non-veg" className="rounded-full data-[state=active]:bg-red-500 data-[state=active]:text-white data-[state=active]:shadow-sm">Non-Veg</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Menu Grid */}
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-24 flex flex-col items-center opacity-60">
            <div className="bg-secondary rounded-full p-6 mb-4">
              <Search className="h-12 w-12 text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold mb-2">No dishes found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        ) : (
          <div className="space-y-16">
            {Object.entries(groupedItems).map(([category, items], categoryIndex) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.05 }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <h2 className="text-2xl md:text-3xl font-heading font-bold text-foreground">
                    {category}
                  </h2>
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-primary/50 to-transparent" />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {items.map((item) => (
                    <Card key={item.id} className="group border border-border/40 bg-card/50 hover:bg-card hover:border-primary/20 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 overflow-hidden">
                      <CardContent className="p-6 relative">
                        {/* Decorative accent */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-primary/0 group-hover:bg-primary transition-colors duration-300" />
                        
                        <div className="flex justify-between items-start gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <TypeIcon type={item.type} />
                              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{item.name}</h3>
                            </div>
                            
                            <div className="flex gap-2 flex-wrap">
                              {item.isFamous && (
                                <Badge variant="secondary" className="bg-orange-500/10 text-orange-600 border-orange-200 text-[10px] font-bold px-2">
                                  <Star className="h-3 w-3 mr-1 fill-orange-600" /> Bestseller
                                </Badge>
                              )}
                              {item.category === 'Chinese' && (
                                <Badge variant="outline" className="text-[10px] text-muted-foreground border-dashed">
                                  Spicy
                                </Badge>
                              )}
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="font-heading font-bold text-xl text-primary">
                              ₹{item.price}
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
