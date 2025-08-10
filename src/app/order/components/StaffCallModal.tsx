import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Droplets,
  UtensilsCrossed,
  Trash2,
  MessageSquare,
  Bell,
  HandHeart,
  Check,
} from 'lucide-react';

interface StaffCallModalProps {
  open: boolean;
  onClose: () => void;
  onCall: (callTypes: string[], message?: string) => void;
  tableNumber: string;
}

const callOptions = [
  {
    id: 'water',
    label: '물 리필',
    icon: Droplets,
    color:
      'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-900/20 dark:text-blue-400 dark:border-blue-800',
    description: '물이 부족해요',
  },
  {
    id: 'refill',
    label: '반찬 리필',
    icon: UtensilsCrossed,
    color:
      'bg-green-50 text-green-700 border-green-200 dark:bg-green-900/20 dark:text-green-400 dark:border-green-800',
    description: '반찬이 부족해요',
  },
  {
    id: 'cleanup',
    label: '테이블 정리',
    icon: Trash2,
    color:
      'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-900/20 dark:text-orange-400 dark:border-orange-800',
    description: '테이블을 정리해주세요',
  },
  {
    id: 'help',
    label: '도움 요청',
    icon: HandHeart,
    color:
      'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-900/20 dark:text-purple-400 dark:border-purple-800',
    description: '직원의 도움이 필요해요',
  },
  {
    id: 'other',
    label: '기타 요청',
    icon: MessageSquare,
    color:
      'bg-gray-50 text-gray-700 border-gray-200 dark:bg-gray-900/20 dark:text-gray-400 dark:border-gray-800',
    description: '직접 메시지 작성',
  },
];

export function StaffCallModal({
  open,
  onClose,
  onCall,
  tableNumber,
}: StaffCallModalProps) {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev =>
      prev.includes(optionId)
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleCall = async () => {
    if (selectedOptions.length === 0) return;
    setIsSubmitting(true);
    const selectedCallOptions = callOptions.filter(option =>
      selectedOptions.includes(option.id)
    );
    const callTypes = selectedCallOptions.map(option => option.label);
    const hasOtherOption = selectedOptions.includes('other');
    const finalMessage = hasOtherOption ? message : undefined;
    await new Promise(resolve => setTimeout(resolve, 1000));
    onCall(callTypes, finalMessage);
    setSelectedOptions([]);
    setMessage('');
    setIsSubmitting(false);
  };

  const handleClose = () => {
    setSelectedOptions([]);
    setMessage('');
    onClose();
  };

  const getSelectedCount = () => selectedOptions.length;
  const hasOtherSelected = selectedOptions.includes('other');
  const canSubmit =
    selectedOptions.length > 0 && (!hasOtherSelected || message.trim());

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-[90vw] sm:max-w-md max-h-[90vh] mx-auto rounded-2xl p-0 overflow-hidden">
        <div className="flex flex-col max-h-[90vh]">
          <DialogHeader className="text-center pb-3 px-4 sm:px-6 pt-4 sm:pt-6 flex-shrink-0 animate-fade-in">
            <DialogTitle className="flex items-center justify-center gap-2 text-base sm:text-lg font-semibold">
              <Bell className="w-4 h-4 sm:w-5 sm:h-5" />
              직원 호출
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              테이블 #{tableNumber}에서 필요한 서비스를 선택해주세요
            </DialogDescription>
          </DialogHeader>
          <ScrollArea className="flex-1 px-4 sm:px-6">
            <div className="space-y-4 sm:space-y-6 pb-4">
              <div className="text-center">
                <Badge
                  variant="outline"
                  className="text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5 bg-secondary/50"
                >
                  테이블 #{tableNumber}
                </Badge>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <div className="text-center space-y-1 sm:space-y-2">
                  <h4 className="font-medium text-sm sm:text-base text-muted-foreground">
                    필요한 서비스를 선택해주세요
                  </h4>
                  {getSelectedCount() > 0 && (
                    <p className="text-xs text-muted-foreground">
                      {getSelectedCount()}개 항목 선택됨
                    </p>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2 sm:gap-3">
                  {callOptions.map(option => {
                    const Icon = option.icon;
                    const isSelected = selectedOptions.includes(option.id);
                    return (
                      <button
                        key={option.id}
                        onClick={() => handleOptionToggle(option.id)}
                        className={`relative p-2 sm:p-4 rounded-xl sm:rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center text-center space-y-1 sm:space-y-3 min-h-[75px] sm:min-h-[100px] hover:scale-105 pressable ${
                          isSelected
                            ? 'ring-1 sm:ring-2 ring-primary ring-offset-1 sm:ring-offset-2 border-primary bg-primary/5 shadow-lg'
                            : 'border-border hover:border-primary/50 hover:shadow-md bg-card'
                        }`}
                      >
                        <div
                          className={`${
                            isSelected
                              ? 'bg-primary/20 text-primary'
                              : option.color.split(' ').slice(0, 2).join(' ')
                          } p-1.5 sm:p-3 rounded-full transition-colors duration-200 relative`}
                        >
                          <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                          {isSelected && (
                            <div className="absolute -top-0.5 sm:-top-1 -right-0.5 sm:-right-1 w-3 h-3 sm:w-4 sm:h-4 bg-primary rounded-full flex items-center justify-center">
                              <Check className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 text-primary-foreground" />
                            </div>
                          )}
                        </div>
                        <div className="space-y-0.5 sm:space-y-1">
                          <div className="font-medium text-xs sm:text-sm text-foreground leading-tight">
                            {option.label}
                          </div>
                          <div className="text-xs text-muted-foreground leading-tight hidden sm:block">
                            {option.description}
                          </div>
                        </div>
                        {isSelected && (
                          <div className="absolute top-1 sm:top-2 right-1 sm:right-2 w-4 h-4 sm:w-5 sm:h-5 bg-primary rounded-full flex items-center justify-center">
                            <Check className="w-2 h-2 sm:w-3 sm:h-3 text-primary-foreground" />
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
                {selectedOptions.length > 0 && (
                  <div className="p-2 sm:p-3 rounded-lg bg-accent/30 border border-border animate-fade-in">
                    <p className="text-xs sm:text-sm font-medium text-foreground mb-1 sm:mb-2">
                      선택된 서비스:
                    </p>
                    <div className="flex flex-wrap gap-1 sm:gap-2">
                      {selectedOptions.map(optionId => {
                        const option = callOptions.find(
                          opt => opt.id === optionId
                        );
                        return option ? (
                          <Badge
                            key={optionId}
                            variant="secondary"
                            className="text-xs"
                          >
                            {option.label}
                          </Badge>
                        ) : null;
                      })}
                    </div>
                  </div>
                )}
                {hasOtherSelected && (
                  <div className="space-y-2 sm:space-y-3 animate-fade-in">
                    <label className="text-xs sm:text-sm font-medium text-foreground">
                      상세 요청사항
                    </label>
                    <Textarea
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="요청하실 내용을 입력해주세요"
                      rows={2}
                      className="resize-none"
                      style={{
                        fontSize: '16px',
                        lineHeight: '1.5',
                        WebkitTapHighlightColor: 'transparent',
                        WebkitAppearance: 'none',
                        WebkitUserSelect: 'text',
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </ScrollArea>
          <div className="flex gap-2 sm:gap-3 p-4 sm:p-6 pt-2 sm:pt-4 border-t border-border flex-shrink-0">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 h-10 sm:h-12 rounded-lg sm:rounded-xl text-sm"
              disabled={isSubmitting}
            >
              취소
            </Button>
            <Button
              onClick={handleCall}
              className="flex-1 h-10 sm:h-12 rounded-lg sm:rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-200 text-sm"
              disabled={!canSubmit || isSubmitting}
            >
              {isSubmitting
                ? '호출 중...'
                : `직원 호출${
                    getSelectedCount() > 0 ? ` (${getSelectedCount()})` : ''
                  }`}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
