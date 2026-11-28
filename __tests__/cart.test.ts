import {
  initialState,
  itemCount,
  lineKey,
  MAX_QUANTITY,
  orderReference,
  parseStoredState,
  reducer,
  subtotal,
  unitPrice,
} from '../src/state/cart';
import { money } from '../src/utils/money';
import { searchProducts } from '../src/data/products';
const line = { productId: 'original', sizeId: '500', quantity: 2 };
describe('Bag and money invariants', () => {
  it('adds a line with correct totals', () => {
    const state = reducer(initialState, { type: 'add', line });
    expect(itemCount(state.lines)).toBe(2);
    expect(subtotal(state.lines)).toBe(360000);
    expect(money(subtotal(state.lines))).toBe('₦3,600');
  });
  it('merges matching variants but keeps sizes separate', () => {
    let state = reducer(initialState, { type: 'add', line });
    state = reducer(state, { type: 'add', line });
    state = reducer(state, { type: 'add', line: { ...line, sizeId: '4pack', quantity: 1 } });
    expect(state.lines).toHaveLength(2);
    expect(state.lines[0]!.quantity).toBe(4);
    expect(subtotal(state.lines)).toBe(1400000);
  });
  it('caps additions at 24 without overflow', () => {
    let state = reducer(initialState, { type: 'add', line: { ...line, quantity: 24 } });
    state = reducer(state, { type: 'add', line });
    expect(state.lines[0]!.quantity).toBe(MAX_QUANTITY);
  });
  it.each([0, -1, 25, 1.2, NaN, Infinity])('rejects invalid quantity %s', (quantity) => {
    expect(reducer(initialState, { type: 'add', line: { ...line, quantity } })).toBe(initialState);
    const state = { ...initialState, lines: [line] };
    expect(reducer(state, { type: 'quantity', key: lineKey(line), quantity })).toBe(state);
  });
  it('rejects missing product and size', () => {
    expect(reducer(initialState, { type: 'add', line: { ...line, productId: 'bad' } })).toBe(
      initialState,
    );
    expect(reducer(initialState, { type: 'add', line: { ...line, sizeId: 'bad' } })).toBe(
      initialState,
    );
  });
  it('updates quantity and removes a line', () => {
    let state = { ...initialState, lines: [line] };
    state = reducer(state, { type: 'quantity', key: lineKey(line), quantity: 3 });
    expect(subtotal(state.lines)).toBe(540000);
    state = reducer(state, { type: 'remove', key: lineKey(line) });
    expect(state.lines).toEqual([]);
    expect(subtotal(state.lines)).toBe(0);
  });
  it('places a snapshot order and atomically empties bag', () => {
    const before = { ...initialState, lines: [line] };
    const state = reducer(before, {
      type: 'order',
      reference: 'ME-TEST',
      createdAt: '2026-11-28T12:00:00.000Z',
    });
    expect(state.lines).toEqual([]);
    expect(state.orders[0]!.total).toBe(360000);
    expect(state.orders[0]!.lines[0]).not.toBe(line);
    expect(before.lines).toEqual([line]);
    expect(reducer(state, { type: 'order', reference: 'ME-TEST', createdAt: '' })).toBe(state);
  });
  it('does not order an empty bag', () =>
    expect(reducer(initialState, { type: 'order', reference: 'x', createdAt: '' })).toBe(
      initialState,
    ));
  it('uses unique readable demo references', () => {
    expect(orderReference(123456, 0.5)).toMatch(/^ME-[A-Z0-9]+-[A-Z0-9]{6}$/);
    expect(orderReference(123456, 0.5)).not.toBe(orderReference(123457, 0.5));
  });
  it.each([null, '', '{oops', 'null', '42', '[]'])('safely restores %s', (raw) =>
    expect(parseStoredState(raw)).toEqual(initialState),
  );
  it('sanitizes corrupt, stale and duplicate stored lines', () => {
    const state = parseStoredState(
      JSON.stringify({ lines: [null, {}, { ...line, productId: 'gone' }, line, line] }),
    );
    expect(state.lines).toEqual([{ ...line, quantity: 4 }]);
  });
  it('keeps at most 30 orders', () => {
    const order = { reference: 'old', createdAt: '', total: 0, lines: [] };
    expect(
      reducer(
        {
          lines: [line],
          orders: Array.from({ length: 30 }, (_, i) => ({ ...order, reference: String(i) })),
        },
        { type: 'order', reference: 'new', createdAt: '' },
      ).orders,
    ).toHaveLength(30);
  });
  it('formats fractional currency without floating point errors', () =>
    expect(money(123456)).toBe('₦1,234.56'));
  it('calculates all four variants exactly', () => {
    const lines = [
      line,
      { productId: 'ultra-white', sizeId: '4pack', quantity: 3 },
      { productId: 'mango-loco', sizeId: '500', quantity: 1 },
      { productId: 'ultra-rosa', sizeId: '500', quantity: 2 },
    ];
    expect(subtotal(lines)).toBe(3260000);
    expect(unitPrice(lines[1]!)).toBe(760000);
  });
});
describe('Product search', () => {
  it('is case insensitive and trims spaces', () =>
    expect(searchProducts('  MANGO  ')).toHaveLength(1));
  it('combines text with category', () => {
    expect(searchProducts('zero sugar', 'Ultra')).toHaveLength(2);
    expect(searchProducts('mango', 'Ultra')).toHaveLength(0);
  });
  it('returns empty state for no matches', () =>
    expect(searchProducts('coca cola')).toHaveLength(0));
});
