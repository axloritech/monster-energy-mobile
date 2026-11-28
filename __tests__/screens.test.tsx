import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { router, useLocalSearchParams } from 'expo-router';
import { CartProvider } from '../src/state/CartProvider';
import Shop from '../app/(tabs)/index';
import Categories from '../app/(tabs)/categories';
import Product from '../app/product/[id]';
import Bag from '../app/(tabs)/bag';
import Checkout from '../app/checkout';
import Confirmation from '../app/confirmation';
import Profile from '../app/(tabs)/profile';
import NotFound from '../app/+not-found';
import { ProductImage } from '../src/components/ProductImage';
const wrap = (screen: React.ReactNode) => render(<CartProvider>{screen}</CartProvider>);
const line = { productId: 'original', sizeId: '500', quantity: 2 };
const order = {
  reference: 'ME-TEST-ABC123',
  createdAt: '2026-11-28T10:00:00.000Z',
  lines: [line],
  total: 360000,
};
beforeEach(() => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
  (useLocalSearchParams as jest.Mock).mockReturnValue({ id: 'original' });
});
it('shop searches, filters, resets empty state, and opens a product', async () => {
  const screen = wrap(<Shop />);
  await waitFor(() => expect(AsyncStorage.getItem).toHaveBeenCalled());
  fireEvent.changeText(screen.getByLabelText('Search products'), 'mango');
  expect(screen.getByText('Mango Loco')).toBeTruthy();
  expect(screen.queryByText('Ultra Rosa')).toBeNull();
  fireEvent.press(screen.getByLabelText('Ultra products'));
  expect(screen.getByText('NO MATCH. YET.')).toBeTruthy();
  fireEvent.press(screen.getByText('Show all flavours'));
  expect(screen.getByText('Ultra Rosa')).toBeTruthy();
  fireEvent.press(screen.getByLabelText(/View Ultra Rosa, from/));
  expect(router.push).toHaveBeenCalledWith({
    pathname: '/product/[id]',
    params: { id: 'ultra-rosa' },
  });
  fireEvent.press(screen.getByLabelText('Open shopping bag'));
  expect(router.push).toHaveBeenCalledWith('/bag');
});
it('categories select and deselect collections', async () => {
  const screen = wrap(<Categories />);
  await waitFor(() => expect(AsyncStorage.getItem).toHaveBeenCalled());
  fireEvent.press(screen.getByLabelText('Browse Ultra'));
  expect(screen.getByText('ULTRA FLAVOURS')).toBeTruthy();
  expect(screen.queryByText('Mango Loco')).toBeNull();
  fireEvent.press(screen.getByLabelText('Browse Ultra'));
  expect(screen.getByText('ALL FLAVOURS')).toBeTruthy();
});
it('product size and quantity update price and add the selected variant', async () => {
  const screen = wrap(<Product />);
  await waitFor(() =>
    expect(screen.getByRole('button', { name: 'Add to bag' })).not.toBeDisabled(),
  );
  expect(screen.getByTestId('product-total')).toHaveTextContent('₦1,800');
  fireEvent.press(screen.getByLabelText('Increase quantity'));
  expect(screen.getByTestId('product-total')).toHaveTextContent('₦3,600');
  fireEvent.press(screen.getByLabelText('Decrease quantity'));
  fireEvent.press(screen.getByLabelText('Select 4 × 500 ml'));
  expect(screen.getByTestId('product-total')).toHaveTextContent('₦6,800');
  fireEvent.press(screen.getByText('Add to bag'));
  expect(screen.getByText(/Added to your bag/)).toBeTruthy();
  await waitFor(() =>
    expect(AsyncStorage.setItem).toHaveBeenLastCalledWith(
      expect.any(String),
      expect.stringContaining('"sizeId":"4pack"'),
    ),
  );
  fireEvent.press(screen.getByLabelText('Added to bag. View bag'));
  expect(router.push).toHaveBeenCalledWith('/bag');
});
it('handles an unknown product without crashing', async () => {
  (useLocalSearchParams as jest.Mock).mockReturnValue({ id: 'bad' });
  const screen = wrap(<Product />);
  await waitFor(() => expect(screen.getByText('FLAVOUR NOT FOUND')).toBeTruthy());
  fireEvent.press(screen.getByText('Back to shop'));
  expect(router.replace).toHaveBeenCalledWith('/');
});
it('bag handles empty state and navigation', async () => {
  const screen = wrap(<Bag />);
  await waitFor(() => expect(screen.getByText('RUNNING ON EMPTY?')).toBeTruthy());
  fireEvent.press(screen.getByText('Explore the shop'));
  expect(router.navigate).toHaveBeenCalledWith('/');
});
it('bag restores data, updates totals, checks out and removes lines', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify({ lines: [line] }));
  const screen = wrap(<Bag />);
  await waitFor(() => expect(screen.getByText('Original')).toBeTruthy());
  fireEvent.press(screen.getByLabelText('Increase quantity'));
  expect(screen.getAllByText('₦5,400').length).toBe(3);
  fireEvent.press(screen.getByText('Continue to checkout'));
  expect(router.push).toHaveBeenCalledWith('/checkout');
  fireEvent.press(screen.getByLabelText('Remove Original'));
  expect(screen.getByText('RUNNING ON EMPTY?')).toBeTruthy();
});
it('checkout places exactly one demo order, clears bag, and routes to confirmation', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(JSON.stringify({ lines: [line] }));
  const screen = wrap(<Checkout />);
  await waitFor(() => expect(screen.getByText('Place Demo Order')).toBeTruthy());
  fireEvent.press(screen.getByText('Place Demo Order'));
  expect(router.replace).toHaveBeenCalledWith({
    pathname: '/confirmation',
    params: { reference: expect.stringMatching(/^ME-/) },
  });
  await waitFor(() => {
    const raw = (AsyncStorage.setItem as jest.Mock).mock.calls.at(-1)![1];
    const state = JSON.parse(raw);
    expect(state.lines).toEqual([]);
    expect(state.orders).toHaveLength(1);
    expect(state.orders[0].total).toBe(360000);
  });
});
it('empty checkout offers a way back', async () => {
  const screen = wrap(<Checkout />);
  await waitFor(() => expect(screen.getByText('NOTHING TO CHECK OUT')).toBeTruthy());
  fireEvent.press(screen.getByText('Back to shop'));
  expect(router.replace).toHaveBeenCalledWith('/');
});
it('confirmation displays the order and links to profile', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
    JSON.stringify({ lines: [], orders: [order] }),
  );
  (useLocalSearchParams as jest.Mock).mockReturnValue({ reference: order.reference });
  const screen = wrap(<Confirmation />);
  await waitFor(() => expect(screen.getByText(order.reference)).toBeTruthy());
  expect(screen.getAllByText('₦3,600').length).toBe(2);
  fireEvent.press(screen.getByText('View my demo orders'));
  expect(router.replace).toHaveBeenCalledWith('/profile');
  fireEvent.press(screen.getByText('Keep exploring'));
  expect(router.replace).toHaveBeenCalledWith('/');
});
it('handles a missing order reference', async () => {
  const screen = wrap(<Confirmation />);
  await waitFor(() => expect(screen.getByText('ORDER NOT FOUND')).toBeTruthy());
});
it('profile displays saved orders, opens details and expands about information', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(
    JSON.stringify({ lines: [], orders: [order] }),
  );
  const screen = wrap(<Profile />);
  await waitFor(() => expect(screen.getByText(order.reference)).toBeTruthy());
  fireEvent.press(screen.getByLabelText(`View order ${order.reference}`));
  expect(router.push).toHaveBeenCalledWith({
    pathname: '/confirmation',
    params: { reference: order.reference, history: 'true' },
  });
  fireEvent.press(screen.getByText('About this demo'));
  expect(screen.getByText(/Independent, unofficial/)).toBeTruthy();
});
it('profile has a useful empty state', async () => {
  const screen = wrap(<Profile />);
  await waitFor(() => expect(screen.getByText('THE FIRST ONE’S AHEAD.')).toBeTruthy());
  fireEvent.press(screen.getByText('Find your flavour'));
  expect(router.navigate).toHaveBeenCalledWith('/');
});
it('missing routes return to shop', () => {
  const screen = render(<NotFound />);
  fireEvent.press(screen.getByText('Back to shop'));
  expect(router.replace).toHaveBeenCalledWith('/');
});
it('missing product photographs use a neutral placeholder', () => {
  const screen = render(<ProductImage label="New can" />);
  expect(screen.getByText('Photo coming soon')).toBeTruthy();
});
it('storage read failure still allows shopping', async () => {
  (AsyncStorage.getItem as jest.Mock).mockRejectedValueOnce(new Error('Storage unavailable'));
  const screen = wrap(<Product />);
  await waitFor(() =>
    expect(screen.getByRole('button', { name: 'Add to bag' })).not.toBeDisabled(),
  );
  fireEvent.press(screen.getByText('Add to bag'));
  expect(screen.getByText(/Added to your bag/)).toBeTruthy();
});
