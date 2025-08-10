import React, { useRef, useEffect, useState, useCallback } from 'react';
import { Button } from '@/components/ui/button';
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerDescription,
  DrawerTrigger,
} from '@/components/ui/drawer';
import { ChevronDown } from 'lucide-react';

interface MenuCategoriesProps {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
}

export function MenuCategories({
  categories,
  selectedCategory,
  onSelectCategory,
}: MenuCategoriesProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [showArrowButton, setShowArrowButton] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartX, setDragStartX] = useState(0);
  const [scrollStartX, setScrollStartX] = useState(0);

  useEffect(() => {
    const checkScrollNeeded = () => {
      const container = scrollContainerRef.current;
      if (container) {
        const hasOverflow = container.scrollWidth > container.clientWidth + 1;
        setShowArrowButton(hasOverflow);
      }
    };

    const timer = setTimeout(checkScrollNeeded, 300);
    const container = scrollContainerRef.current;
    let resizeObserver: ResizeObserver | null = null;

    if (container && (window as any).ResizeObserver) {
      resizeObserver = new ResizeObserver(() => {
        setTimeout(checkScrollNeeded, 50);
      });
      resizeObserver.observe(container);
    }

    const handleResize = () => {
      setTimeout(checkScrollNeeded, 100);
    };
    window.addEventListener('resize', handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', handleResize);
      if (resizeObserver) resizeObserver.disconnect();
    };
  }, [categories]);

  const handleCategorySelect = (category: string) => {
    onSelectCategory(category);
    setIsDrawerOpen(false);
  };

  const handleWheel = useCallback((e: WheelEvent) => {
    const container = scrollContainerRef.current;
    if (container && Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault();
      container.scrollLeft += e.deltaY;
    }
  }, []);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    const container = scrollContainerRef.current;
    if (container && e.button === 0) {
      setIsDragging(true);
      setDragStartX(e.clientX);
      setScrollStartX(container.scrollLeft);
      e.preventDefault();
    }
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (isDragging && scrollContainerRef.current) {
        const container = scrollContainerRef.current;
        const deltaX = e.clientX - dragStartX;
        container.scrollLeft = scrollStartX - deltaX;
        e.preventDefault();
      }
    },
    [isDragging, dragStartX, scrollStartX]
  );

  const handleMouseUp = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
      return () => {
        container.removeEventListener('wheel', handleWheel);
      };
    }
  }, [handleWheel]);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('mouseleave', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('mouseleave', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  return (
    <div className="border-b border-border bg-card/50 sticky top-[73px] sm:top-[81px] z-40 animate-fade-in">
      <div className="relative">
        <div
          ref={scrollContainerRef}
          className={`overflow-x-auto scrollable select-none transition-all duration-200
            ${
              isDragging
                ? 'cursor-grabbing'
                : showArrowButton
                ? 'cursor-grab hover:cursor-grab'
                : 'cursor-default'
            }`}
          style={{ WebkitOverflowScrolling: 'touch' }}
          onMouseDown={handleMouseDown}
          title={showArrowButton ? '드래그하거나 휠로 스크롤하세요' : ''}
        >
          <div
            className={`flex gap-3 py-4 sm:py-5 min-w-max transition-all duration-200 ${
              showArrowButton ? 'pl-4 sm:pl-6 pr-20 sm:pr-24' : 'px-4 sm:px-6'
            }`}
          >
            {categories.map((category, idx) => (
              <Button
                key={`${category}-${idx}`}
                variant={
                  selectedCategory === category ? 'default' : 'secondary'
                }
                size="sm"
                onClick={e => {
                  if (!isDragging) onSelectCategory(category);
                }}
                onMouseDown={e => e.stopPropagation()}
                className={`
                  whitespace-nowrap h-11 sm:h-12 px-4 sm:px-5 rounded-full text-sm sm:text-base font-semibold 
                  transition-all duration-200 hover:scale-105 flex-shrink-0 pointer-events-auto pressable
                  ${
                    selectedCategory === category
                      ? 'bg-primary text-primary-foreground shadow-lg'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80 hover:shadow-md'
                  }
                `}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {showArrowButton && (
          <div className="absolute right-0 top-0 h-full flex items-center pointer-events-none z-10">
            <div className="h-full w-20 sm:w-24 bg-gradient-to-l from-card from-50% via-card/85 to-transparent flex items-center justify-end pr-4 sm:pr-6">
              <Drawer open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
                <DrawerTrigger asChild>
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-10 w-10 p-0 rounded-full bg-card shadow-lg border-border hover:bg-accent/80 transition-all duration-200 hover:scale-105 pointer-events-auto pressable"
                  >
                    <ChevronDown className="h-5 w-5" />
                  </Button>
                </DrawerTrigger>
                <DrawerContent className="max-h-[70vh] bg-card border-border">
                  <DrawerHeader className="pb-2 pt-4">
                    <DrawerTitle className="text-center font-bold text-lg">
                      카테고리 선택
                    </DrawerTitle>
                    <DrawerDescription className="text-center text-sm text-muted-foreground">
                      원하는 메뉴 카테고리를 선택해주세요
                    </DrawerDescription>
                  </DrawerHeader>
                  <div className="px-6 pb-8">
                    <div className="grid grid-cols-2 gap-4">
                      {categories.map(category => (
                        <Button
                          key={category}
                          variant={
                            selectedCategory === category
                              ? 'default'
                              : 'outline'
                          }
                          onClick={() => handleCategorySelect(category)}
                          className={`
                            h-16 rounded-xl text-base font-semibold shadow-sm
                            transition-all duration-200 hover:scale-[1.02] pressable
                            ${
                              selectedCategory === category
                                ? 'bg-primary text-primary-foreground shadow-lg border-primary'
                                : 'bg-background text-foreground border-border hover:bg-accent/50 hover:shadow-md'
                            }
                          `}
                        >
                          {category}
                        </Button>
                      ))}
                    </div>
                  </div>
                </DrawerContent>
              </Drawer>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
