import type { SelectedOption, TableInfo } from '@/order/_lib/types';

export function getTableInfoFromURL(): TableInfo {
  try {
    const url = new URL(window.location.href);
    const tableNumber = url.searchParams.get('table') ?? '12';
    const restaurantName = url.searchParams.get('name') ?? '맛있는 식당';
    return {
      id: `table-${tableNumber}`,
      number: tableNumber,
      restaurantName,
    };
  } catch {
    return { id: 'table-12', number: '12', restaurantName: '맛있는 식당' };
  }
}

export function generateOrderNumber(): string {
  const now = new Date();
  const y = String(now.getFullYear()).slice(2);
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  const s = String(now.getSeconds()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 900 + 100); // 100-999
  return `#${y}${m}${d}-${s}${rand}`;
}

export function getCurrentOrderingCount(): number {
  const saved = localStorage.getItem('orderingCount');
  const parsed = saved ? Number(saved) : NaN;
  if (!Number.isNaN(parsed) && parsed > 0) return parsed;
  return 1;
}

export function areOptionsEqual(
  a?: SelectedOption[],
  b?: SelectedOption[]
): boolean {
  if (!a && !b) return true;
  if (!a || !b) return false;
  if (a.length !== b.length) return false;
  const key = (opt: SelectedOption) => `${opt.optionId}:${opt.choiceId}`;
  const setA = new Set(a.map(key));
  for (const opt of b) {
    if (!setA.has(key(opt))) return false;
  }
  return true;
}
