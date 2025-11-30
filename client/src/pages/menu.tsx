import { useState } from "react";
import { MENU_ITEMS, MenuItem } from "@/lib/menu-data";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";

export default function Menu() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = MENU_ITEMS.filter((item) =>
    item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Group by category
  const groupedItems = filteredItems.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <div className="min-h-screen pt-24 pb-16 container mx-auto px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-heading font-bold mb-4">Our Menu</h1>
          <p className="text-muted-foreground">Delicious food at affordable prices.</p>
        </div>

        {/* Search */}
        <div className="relative mb-12 max-w-md mx-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="Search dishes (e.g. Biryani, Paneer)..."
            className="pl-10 py-6 text-lg rounded-full border-primary/20 focus-visible:ring-primary"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Menu Grid */}
        {Object.keys(groupedItems).length === 0 ? (
          <div className="text-center py-12 text-muted-foreground">
            No items found matching "{searchQuery}"
          </div>
        ) : (
          <div className="space-y-12">
            {Object.entries(groupedItems).map(([category, items], categoryIndex) => (
              <motion.div 
                key={category}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: categoryIndex * 0.1 }}
              >
                <h2 className="text-2xl font-heading font-bold mb-6 border-l-4 border-primary pl-4 text-primary">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {items.map((item) => (
                    <Card key={item.id} className="border-border/40 hover:border-primary/30 transition-all hover:bg-secondary/20">
                      <CardContent className="p-4 flex justify-between items-center">
                        <div>
                          <h3 className="font-bold text-lg mb-1">{item.name}</h3>
                          {item.isFamous && (
                            <Badge variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30 text-[10px] px-2 h-5">
                              Popular
                            </Badge>
                          )}
                        </div>
                        <div className="font-heading font-bold text-xl text-primary">
                          ₹{item.price}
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
