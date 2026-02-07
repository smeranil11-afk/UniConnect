"use client";

import { CATEGORIES, Category } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FilterBarProps {
    selectedCategory: Category;
    onSelectCategory: (category: Category) => void;
}

export function FilterBar({
    selectedCategory,
    onSelectCategory,
}: FilterBarProps) {
    return (
        <div className="flex gap-2 overflow-x-auto pb-4 scrollbar-hide">
            {CATEGORIES.map((category) => (
                <motion.div key={category} whileTap={{ scale: 0.95 }}>
                    <Button
                        variant={selectedCategory === category ? "default" : "outline"}
                        onClick={() => onSelectCategory(category)}
                        className={cn(
                            "rounded-full px-6 font-bold transition-all duration-300",
                            selectedCategory === category
                                ? "bg-red-600 text-white border-red-600 glow-primary"
                                : "bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10"
                        )}
                        size="sm"
                    >
                        {category}
                    </Button>
                </motion.div>
            ))}
        </div>
    );
}
