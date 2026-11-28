import React from 'react';
import { BackHandler, View } from 'react-native';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../src/state/CartProvider';
import { Button, Empty, Eyebrow, Loading, Screen, SectionTitle, T, s } from '../src/components/ui';
import { CartItem } from '../src/components/CartItem';
import { lineKey } from '../src/state/cart';
import { money } from '../src/utils/money';
import { c } from '../src/theme';
export default function ConfirmationScreen() {
  const { reference, history } = useLocalSearchParams<{ reference: string; history?: string }>();
  const { orders, ready } = useCart();
  const order = orders.find((o) => o.reference === reference);
  useFocusEffect(
    React.useCallback(() => {
      const listener = BackHandler.addEventListener('hardwareBackPress', () => {
        router.replace(history === 'true' ? '/profile' : '/');
        return true;
      });
      return () => listener.remove();
    }, [history]),
  );
  if (!ready) return <Loading />;
  if (!order)
    return (
      <Screen>
        <Empty
          icon="receipt-outline"
          title="ORDER NOT FOUND"
          description="Demo orders are stored only on the device where they were placed."
          action="Back to shop"
          onPress={() => router.replace('/')}
        />
      </Screen>
    );
  return (
    <Screen>
      <View style={{ padding: 24, paddingTop: 42, gap: 27 }}>
        <View style={{ alignItems: 'center', gap: 16 }}>
          <View
            style={{
              width: 93,
              height: 93,
              borderRadius: 47,
              borderWidth: 1,
              borderColor: '#536F2D',
              backgroundColor: '#202D15',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="checkmark" size={44} color={c.green} />
          </View>
          <Eyebrow>DEMO ORDER CONFIRMED</Eyebrow>
          <T kind="display" style={{ fontSize: 48, lineHeight: 47, textAlign: 'center' }}>
            THAT’S THE{'\n'}MONSTER SPIRIT.
          </T>
          <T style={{ color: c.muted, textAlign: 'center', fontSize: 12 }}>
            Your demo order is in. No charge, no delivery.{'\n'}Just a taste of the experience.
          </T>
        </View>
        <View style={[s.panel, { gap: 8, alignItems: 'center' }]}>
          <Eyebrow>YOUR ORDER REFERENCE</Eyebrow>
          <T selectable kind="bold" style={{ fontSize: 14 }}>
            {order.reference}
          </T>
          <T style={{ color: c.muted, fontSize: 11 }}>
            {new Date(order.createdAt).toLocaleString()}
          </T>
        </View>
        <View>
          <SectionTitle title="THE LINEUP" />
          {order.lines.map((line) => (
            <CartItem key={lineKey(line)} line={line} editable={false} />
          ))}
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingTop: 17 }}>
            <T kind="bold">Demo total</T>
            <T kind="bold">{money(order.total)}</T>
          </View>
          <T style={{ color: c.dim, fontSize: 10, marginTop: 7 }}>Actual charge: ₦0</T>
        </View>
        <View style={{ gap: 11 }}>
          <Button title="Keep exploring" icon="arrow-forward" onPress={() => router.replace('/')} />
          <Button
            secondary
            title="View my demo orders"
            onPress={() => router.replace('/profile')}
          />
        </View>
      </View>
    </Screen>
  );
}
