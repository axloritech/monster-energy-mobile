import { findProduct } from '../data/products';
export type CartLine = { productId: string; sizeId: string; quantity: number };
export type Order = { reference: string; createdAt: string; lines: CartLine[]; total: number };
export type State = { lines: CartLine[]; orders: Order[] };
export const initialState: State = { lines: [], orders: [] };
export const MAX_QUANTITY = 24;
export const lineKey = (line: Pick<CartLine, 'productId' | 'sizeId'>) =>
  `${line.productId}:${line.sizeId}`;
export function unitPrice(line: CartLine) {
  return findProduct(line.productId)?.sizes.find((s) => s.id === line.sizeId)?.price ?? 0;
}
export const subtotal = (lines: CartLine[]) =>
  lines.reduce((sum, line) => sum + unitPrice(line) * line.quantity, 0);
export const itemCount = (lines: CartLine[]) => lines.reduce((sum, line) => sum + line.quantity, 0);
export const validLine = (line: CartLine) =>
  !!findProduct(line.productId)?.sizes.some((s) => s.id === line.sizeId) &&
  Number.isInteger(line.quantity) &&
  line.quantity >= 1 &&
  line.quantity <= MAX_QUANTITY;
export type Action =
  | { type: 'hydrate'; state: State }
  | { type: 'add'; line: CartLine }
  | { type: 'quantity'; key: string; quantity: number }
  | { type: 'remove'; key: string }
  | { type: 'order'; reference: string; createdAt: string };
export function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'hydrate':
      return action.state;
    case 'add': {
      if (!validLine(action.line)) return state;
      const key = lineKey(action.line);
      const existing = state.lines.find((l) => lineKey(l) === key);
      return {
        ...state,
        lines: existing
          ? state.lines.map((l) =>
              lineKey(l) === key
                ? { ...l, quantity: Math.min(MAX_QUANTITY, l.quantity + action.line.quantity) }
                : l,
            )
          : [...state.lines, action.line],
      };
    }
    case 'quantity':
      if (
        !Number.isInteger(action.quantity) ||
        action.quantity < 1 ||
        action.quantity > MAX_QUANTITY
      )
        return state;
      return {
        ...state,
        lines: state.lines.map((l) =>
          lineKey(l) === action.key ? { ...l, quantity: action.quantity } : l,
        ),
      };
    case 'remove':
      return { ...state, lines: state.lines.filter((l) => lineKey(l) !== action.key) };
    case 'order': {
      if (!state.lines.length || state.orders.some((o) => o.reference === action.reference))
        return state;
      return {
        lines: [],
        orders: [
          {
            reference: action.reference,
            createdAt: action.createdAt,
            lines: state.lines.map((l) => ({ ...l })),
            total: subtotal(state.lines),
          },
          ...state.orders,
        ].slice(0, 30),
      };
    }
  }
}
// Treat local JSON as untrusted; discard stale/invalid lines without crashing startup.
export function parseStoredState(raw: string | null): State {
  if (!raw) return initialState;
  try {
    const data: unknown = JSON.parse(raw);
    if (!data || typeof data !== 'object') return initialState;
    const value = data as Record<string, unknown>;
    const cleanLines = (input: unknown): CartLine[] => {
      if (!Array.isArray(input)) return [];
      const lines: CartLine[] = [];
      for (const entry of input) {
        if (!entry || typeof entry !== 'object' || !validLine(entry)) continue;
        const existing = lines.find((l) => lineKey(l) === lineKey(entry));
        if (existing)
          existing.quantity = Math.min(MAX_QUANTITY, existing.quantity + entry.quantity);
        else
          lines.push({
            productId: entry.productId,
            sizeId: entry.sizeId,
            quantity: entry.quantity,
          });
      }
      return lines;
    };
    const orders: Order[] = Array.isArray(value.orders)
      ? value.orders
          .filter(
            (o) =>
              o &&
              typeof o.reference === 'string' &&
              typeof o.createdAt === 'string' &&
              Number.isFinite(Date.parse(o.createdAt)) &&
              Number.isSafeInteger(o.total) &&
              o.total >= 0,
          )
          .slice(0, 30)
          .map((o) => ({
            reference: o.reference,
            createdAt: o.createdAt,
            total: o.total,
            lines: cleanLines(o.lines),
          }))
      : [];
    return { lines: cleanLines(value.lines), orders };
  } catch {
    return initialState;
  }
}
export function orderReference(now = Date.now(), random = Math.random()) {
  return `ME-${now.toString(36).toUpperCase()}-${random.toString(36).slice(2, 8).toUpperCase().padEnd(6, '0')}`;
}
