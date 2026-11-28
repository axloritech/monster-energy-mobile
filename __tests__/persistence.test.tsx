import React from 'react';
import { act, renderHook, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartProvider, useCart } from '../src/state/CartProvider';
import { subtotal } from '../src/state/cart';
const line = { productId: 'ultra-rosa', sizeId: '500', quantity: 1 };
const wrapper = ({ children }: React.PropsWithChildren) => <CartProvider>{children}</CartProvider>;
beforeEach(() => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
  (AsyncStorage.setItem as jest.Mock).mockResolvedValue(undefined);
});
it('blocks duplicate checkout calls in the same React event', async () => {
  const { result } = renderHook(useCart, { wrapper });
  await waitFor(() => expect(result.current.ready).toBe(true));
  act(() => result.current.dispatch({ type: 'add', line }));
  let first: string | null = null;
  let second: string | null = 'not-called';
  act(() => {
    first = result.current.placeOrder();
    second = result.current.placeOrder();
  });
  expect(first).toMatch(/^ME-/);
  expect(second).toBeNull();
  expect(result.current.orders).toHaveLength(1);
  expect(result.current.lines).toEqual([]);
});
it('restores the persisted selected variants after remount', async () => {
  const first = renderHook(useCart, { wrapper });
  await waitFor(() => expect(first.result.current.ready).toBe(true));
  act(() => first.result.current.dispatch({ type: 'add', line }));
  await waitFor(() =>
    expect(AsyncStorage.setItem).toHaveBeenLastCalledWith(
      expect.any(String),
      expect.stringContaining('ultra-rosa'),
    ),
  );
  const raw = (AsyncStorage.setItem as jest.Mock).mock.calls.at(-1)![1];
  first.unmount();
  (AsyncStorage.getItem as jest.Mock).mockResolvedValueOnce(raw);
  const second = renderHook(useCart, { wrapper });
  await waitFor(() => expect(second.result.current.ready).toBe(true));
  expect(second.result.current.lines).toEqual([line]);
  expect(subtotal(second.result.current.lines)).toBe(200000);
});
it('handles a storage write failure without losing the in-session bag, and recovers', async () => {
  (AsyncStorage.setItem as jest.Mock).mockRejectedValueOnce(new Error('Disk full'));
  const { result } = renderHook(useCart, { wrapper });
  await waitFor(() => expect(result.current.storageError).toBe(true));
  act(() => result.current.dispatch({ type: 'add', line }));
  await waitFor(() => expect(result.current.storageError).toBe(false));
  expect(result.current.lines).toEqual([line]);
});
it('never allows an empty checkout even when called directly', async () => {
  const { result } = renderHook(useCart, { wrapper });
  await waitFor(() => expect(result.current.ready).toBe(true));
  let reference: string | null = 'not-called';
  act(() => {
    reference = result.current.placeOrder();
  });
  expect(reference).toBeNull();
  expect(result.current.orders).toEqual([]);
});
