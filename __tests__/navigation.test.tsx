import React from 'react';
jest.unmock('expo-router');
import { Stack } from 'expo-router';
import { fireEvent, renderRouter, screen, waitFor } from 'expo-router/testing-library';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { CartProvider } from '../src/state/CartProvider';
import Tabs from '../app/(tabs)/_layout';
import Shop from '../app/(tabs)/index';
import Categories from '../app/(tabs)/categories';
import Bag from '../app/(tabs)/bag';
import Profile from '../app/(tabs)/profile';
import Product from '../app/product/[id]';
import Checkout from '../app/checkout';
import Confirmation from '../app/confirmation';
function Layout() {
  return (
    <CartProvider>
      <Stack screenOptions={{ headerShown: false, animation: 'none' }} />
    </CartProvider>
  );
}
it('navigates the real native router from shop through checkout and all four tabs', async () => {
  (AsyncStorage.getItem as jest.Mock).mockResolvedValue(null);
  const navigation = renderRouter(
    {
      _layout: Layout,
      '(tabs)/_layout': Tabs,
      '(tabs)/index': Shop,
      '(tabs)/categories': Categories,
      '(tabs)/bag': Bag,
      '(tabs)/profile': Profile,
      'product/[id]': Product,
      checkout: Checkout,
      confirmation: Confirmation,
    },
    { initialUrl: '/' },
  );
  await waitFor(() => expect(screen.getByText('FIND YOUR MONSTER.')).toBeTruthy());
  fireEvent.press(screen.getByLabelText(/View Mango Loco, from/));
  await waitFor(() => expect(navigation.getPathname()).toBe('/product/mango-loco'));
  await waitFor(() =>
    expect(screen.getByRole('button', { name: 'Add to bag' })).not.toBeDisabled(),
  );
  fireEvent.press(screen.getByText('Add to bag'));
  fireEvent.press(screen.getByLabelText('Added to bag. View bag'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/bag'));
  fireEvent.press(screen.getByText('Continue to checkout'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/checkout'));
  fireEvent.press(screen.getByText('Place Demo Order'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/confirmation'));
  expect(screen.getByText('DEMO ORDER CONFIRMED')).toBeTruthy();
  fireEvent.press(screen.getByText('View my demo orders'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/profile'));
  fireEvent.press(screen.getByText('Categories'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/categories'));
  fireEvent.press(screen.getByText('Bag'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/bag'));
  expect(screen.getByText('RUNNING ON EMPTY?')).toBeTruthy();
  fireEvent.press(screen.getByText('Shop'));
  await waitFor(() => expect(navigation.getPathname()).toBe('/'));
});
