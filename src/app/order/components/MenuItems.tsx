import React, { useState } from 'react';
import { MenuItem } from '@/order/_lib/types';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '@/lib/ImageWithFallback';

interface MenuItemsProps {
  items: MenuItem[];
  onMenuItemClick: (item: MenuItem) => void;
}

export function MenuItems({ items, onMenuItemClick }: MenuItemsProps) {
  const [pressedItems, setPressedItems] = useState<Set<string>>(new Set());

  const handleItemPress = (item: MenuItem) => {
    setPressedItems((previouslyPressedItems: Set<string>) => {
      const next = new Set(previouslyPressedItems);
      next.add(item.id);
      return next;
    });
    setTimeout(() => {
      setPressedItems((previouslyPressedItems: Set<string>) => {
        const next = new Set(previouslyPressedItems);
        next.delete(item.id);
        return next;
      });
    }, 150);

    onMenuItemClick(item);
  };

  return (
    <div className="px-4 sm:px-6 py-4 pb-32 scrollable">
      <div className="space-y-3 sm:space-y-4">
        {items.map((item, index) => {
          const isPressed = pressedItems.has(item.id);
          const hasOptions = item.options && item.options.length > 0;

          return (
            <Card
              key={item.id}
              className={`
                overflow-hidden cursor-pointer transition-all duration-300 pressable
                border-border bg-card hover:shadow-lg
                animate-fade-in animate-slide-up
                ${
                  isPressed
                    ? 'scale-[0.97] shadow-lg'
                    : 'hover:shadow-xl hover:scale-[1.02]'
                }
              `}
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => handleItemPress(item)}
            >
              <CardContent className="p-0">
                <div className="flex gap-3 sm:gap-4 p-3 sm:p-4">
                  {/* Image */}
                  <div className="relative flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden hover:scale-105 transition-transform duration-200">
                    <ImageWithFallback
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    {item.popular && (
                      <Badge className="absolute top-1 left-1 text-xs px-1.5 py-0.5 h-5 bg-red-500 hover:bg-red-500 text-white rounded-md animate-pulse">
                        인기
                      </Badge>
                    )}
                  </div>
                  {/* Content */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-bold text-base text-foreground line-clamp-1">
                          {item.name}
                        </h3>
                        {hasOptions && (
                          <Badge
                            variant="secondary"
                            className="text-xs px-2 py-1 h-6 bg-secondary/60 text-secondary-foreground rounded-md flex-shrink-0"
                          >
                            옵션
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-bold text-primary">
                          {item.price.toLocaleString()}원
                        </span>
                        {hasOptions && (
                          <span className="text-xs text-muted-foreground">
                            부터
                          </span>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-muted-foreground flex-shrink-0" />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
      {items.length === 0 && (
        <div className="text-center py-16 space-y-2 animate-in fade-in zoom-in-50 duration-500">
          <p className="text-muted-foreground animate-bounce">
            해당 카테고리에 메뉴가 없습니다
          </p>
          <p className="text-sm text-muted-foreground">
            다른 카테고리를 선택해보세요
          </p>
        </div>
      )}
    </div>
  );
}
