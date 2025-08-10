import React, { useEffect, useMemo, useState } from 'react';
import type { MenuItem, SelectedOption } from '@/order/_lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ImageWithFallback } from '@/lib/ImageWithFallback';

interface MenuDetailProps {
  item: MenuItem;
  onBack: () => void;
  onAddToCart: (item: MenuItem, options?: SelectedOption[]) => void;
  isEditing?: boolean;
  initialOptions?: SelectedOption[];
  initialQuantity?: number;
}

export function MenuDetail({
  item,
  onBack,
  onAddToCart,
  isEditing = false,
  initialOptions = [],
  initialQuantity = 1,
}: MenuDetailProps) {
  const [selectedOptions, setSelectedOptions] = useState<
    Record<string, string[]>
  >({});
  const [quantity, setQuantity] = useState<number>(initialQuantity);

  useEffect(() => {
    if (isEditing && initialOptions.length > 0) {
      const mapping: Record<string, string[]> = {};
      for (const opt of initialOptions) {
        mapping[opt.optionId] = [
          ...(mapping[opt.optionId] ?? []),
          opt.choiceId,
        ];
      }
      setSelectedOptions(mapping);
    }
  }, [isEditing, initialOptions]);

  const getSelectedOptionsArray = (): SelectedOption[] => {
    const result: SelectedOption[] = [];
    item.options?.forEach(option => {
      const choiceIds = selectedOptions[option.id] ?? [];
      choiceIds.forEach(choiceId => {
        const choice = option.choices.find(c => c.id === choiceId);
        if (choice) {
          result.push({
            optionId: option.id,
            choiceId: choice.id,
            choiceName: choice.name,
            price: choice.price,
          });
        }
      });
    });
    return result;
  };

  const calculateTotalPrice = () => {
    const base = item.price;
    const optionsTotal = getSelectedOptionsArray().reduce(
      (sum, o) => sum + o.price,
      0
    );
    return (base + optionsTotal) * (isEditing ? 1 : quantity);
  };

  const isRequiredOptionSelected = () => {
    if (!item.options) return true;
    return item.options.every(option => {
      if (!option.required) return true;
      const selected = selectedOptions[option.id];
      return selected && selected.length > 0;
    });
  };

  const handleOptionChange = (
    optionId: string,
    choiceId: string,
    isMultiple: boolean
  ) => {
    if (isMultiple) {
      setSelectedOptions(prev => {
        const current = prev[optionId] ?? [];
        const updated = current.includes(choiceId)
          ? current.filter(id => id !== choiceId)
          : [...current, choiceId];
        return { ...prev, [optionId]: updated };
      });
    } else {
      setSelectedOptions(prev => ({ ...prev, [optionId]: [choiceId] }));
    }
  };

  const formatOptionDisplay = (
    option: NonNullable<MenuItem['options']>[number]
  ) => {
    const selected = selectedOptions[option.id] ?? [];
    if (selected.length === 0)
      return option.required ? '필수 선택' : '선택사항';
    return selected
      .map(id => option.choices.find(ch => ch.id === id))
      .filter((c): c is NonNullable<typeof c> => !!c)
      .map(
        c =>
          `${c.name}${c.price > 0 ? ` (+${c.price.toLocaleString()}원)` : ''}`
      )
      .join(', ');
  };

  const handleAdd = () => {
    const optionsArray = getSelectedOptionsArray();
    if (isEditing) {
      onAddToCart(item, optionsArray);
    } else {
      for (let i = 0; i < quantity; i += 1) onAddToCart(item, optionsArray);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md supports-[backdrop-filter]:bg-card/80 border-b border-border shadow-sm flex-shrink-0 animate-fade-in">
        <div className="flex items-center gap-3 sm:gap-4 px-4 sm:px-6 py-3 sm:py-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={onBack}
            className="h-8 w-8 sm:h-10 sm:w-10 p-0 rounded-full"
          >
            <ArrowLeft className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
          <h1 className="text-base sm:text-lg font-semibold">
            {isEditing ? '옵션 수정' : '메뉴 선택'}
          </h1>
        </div>
      </header>

      <ScrollArea className="flex-1">
        <div className="px-4 sm:px-6 py-4 sm:py-6 pb-24 sm:pb-32 space-y-4 sm:space-y-6">
          <Card className="overflow-hidden border-border bg-card animate-scale-in">
            <CardContent className="p-0">
              <div className="relative">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 sm:h-56 object-cover"
                />
                {item.popular && (
                  <Badge className="absolute top-3 sm:top-4 left-3 sm:left-4 bg-red-500 hover:bg-red-500 text-white px-2 py-1 rounded-md text-xs">
                    인기
                  </Badge>
                )}
              </div>
              <div className="p-4 sm:p-6 space-y-2 sm:space-y-3">
                <h2 className="text-lg sm:text-xl font-semibold text-foreground">
                  {item.name}
                </h2>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <p className="text-xl sm:text-2xl font-semibold text-primary">
                  {item.price.toLocaleString()}원
                </p>
              </div>
            </CardContent>
          </Card>

          {item.options &&
            item.options.map(option => (
              <Card key={option.id} className="border-border bg-card">
                <CardHeader className="pb-3 sm:pb-4">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base sm:text-lg font-semibold flex items-center gap-2">
                      {option.name}
                      {option.required && (
                        <Badge
                          variant="destructive"
                          className="text-xs px-2 py-0.5 sm:py-1 h-5 sm:h-6"
                        >
                          필수
                        </Badge>
                      )}
                    </CardTitle>
                  </div>
                  <p className="text-xs sm:text-sm text-muted-foreground">
                    {formatOptionDisplay(option)}
                  </p>
                </CardHeader>
                <CardContent className="pt-0 space-y-2 sm:space-y-3">
                  {(option.type ?? 'single') === 'single' ? (
                    <RadioGroup
                      value={selectedOptions[option.id]?.[0] ?? ''}
                      onValueChange={value =>
                        handleOptionChange(option.id, value, false)
                      }
                    >
                      {option.choices.map(choice => (
                        <div
                          key={choice.id}
                          className="flex items-center space-x-2 sm:space-x-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <RadioGroupItem
                            value={choice.id}
                            id={`${option.id}-${choice.id}`}
                          />
                          <Label
                            htmlFor={`${option.id}-${choice.id}`}
                            className="flex-1 flex justify-between items-center cursor-pointer text-sm sm:text-base"
                          >
                            <span className="text-foreground">
                              {choice.name}
                            </span>
                            {choice.price > 0 && (
                              <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                                +{choice.price.toLocaleString()}원
                              </span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                  ) : (
                    <div className="space-y-2 sm:space-y-3">
                      {option.choices.map(choice => (
                        <div
                          key={choice.id}
                          className="flex items-center space-x-2 sm:space-x-3 p-2 rounded-lg hover:bg-accent/50 transition-colors"
                        >
                          <Checkbox
                            id={`${option.id}-${choice.id}`}
                            checked={
                              selectedOptions[option.id]?.includes(choice.id) ??
                              false
                            }
                            onCheckedChange={checked => {
                              if (checked)
                                handleOptionChange(option.id, choice.id, true);
                              else {
                                setSelectedOptions(prev => ({
                                  ...prev,
                                  [option.id]: (prev[option.id] ?? []).filter(
                                    id => id !== choice.id
                                  ),
                                }));
                              }
                            }}
                          />
                          <Label
                            htmlFor={`${option.id}-${choice.id}`}
                            className="flex-1 flex justify-between items-center cursor-pointer text-sm sm:text-base"
                          >
                            <span className="text-foreground">
                              {choice.name}
                            </span>
                            {choice.price > 0 && (
                              <span className="text-xs sm:text-sm text-muted-foreground font-medium">
                                +{choice.price.toLocaleString()}원
                              </span>
                            )}
                          </Label>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}

          {!isEditing && (
            <Card className="border-border bg-card">
              <CardHeader className="pb-3 sm:pb-4">
                <CardTitle className="text-base sm:text-lg font-semibold">
                  수량
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-center gap-4 sm:gap-6">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    disabled={quantity <= 1}
                    className="h-8 w-8 sm:h-10 sm:w-10 p-0 rounded-full"
                  >
                    <Minus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                  <span className="text-xl sm:text-2xl font-semibold text-foreground w-8 sm:w-12 text-center">
                    {quantity}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setQuantity(quantity + 1)}
                    className="h-8 w-8 sm:h-10 sm:w-10 p-0 rounded-full"
                  >
                    <Plus className="h-3 w-3 sm:h-4 sm:w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>

      <div className="fixed bottom-0 left-0 right-0 bg-card/95 backdrop-blur-md border-t border-border p-4 sm:p-6 flex-shrink-0">
        <Button
          onClick={() => {
            const optionsArray = getSelectedOptionsArray();
            if (isEditing) onAddToCart(item, optionsArray);
            else {
              for (let i = 0; i < quantity; i += 1)
                onAddToCart(item, optionsArray);
            }
          }}
          disabled={!isRequiredOptionSelected()}
          className="w-full h-12 sm:h-14 rounded-xl sm:rounded-2xl text-sm sm:text-base font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 disabled:opacity-50"
          size="lg"
        >
          {isEditing
            ? `옵션 변경하기 · ${calculateTotalPrice().toLocaleString()}원`
            : `장바구니에 담기 · ${calculateTotalPrice().toLocaleString()}원`}
        </Button>
      </div>
    </div>
  );
}
