import React, { useRef } from 'react';
import { View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../src/state/CartProvider';
import { lineKey, subtotal } from '../src/state/cart';
import {
  Button,
  Empty,
  Eyebrow,
  Header,
  Loading,
  Screen,
  SectionTitle,
  T,
  s,
} from '../src/components/ui';
import { CartItem } from '../src/components/CartItem';
import { c } from '../src/theme';
import { money } from '../src/utils/money';
export default function CheckoutScreen() {
  const { lines, ready, placeOrder } = useCart();
  const placing = useRef(false);
  if (!ready) return <Loading />;
  function submit() {
    if (placing.current) return;
    placing.current = true;
    const reference = placeOrder();
    if (reference) router.replace({ pathname: '/confirmation', params: { reference } });
    else placing.current = false;
  }
  return (
    <Screen>
      <Header title="ONE LAST LOOK" subtitle="Your energy, all lined up." back />
      {!lines.length ? (
        <Empty
          title="NOTHING TO CHECK OUT"
          description="Add a flavour to your bag before placing a demo order."
          action="Back to shop"
          onPress={() => router.replace('/')}
        />
      ) : (
        <View style={{ paddingHorizontal: 22, gap: 24 }}>
          <View style={[s.panel, { borderColor: '#43552B', gap: 9 }]}>
            <View style={{ flexDirection: 'row', gap: 9, alignItems: 'center' }}>
              <Ionicons name="flask-outline" size={20} color={c.green} />
              <Eyebrow>100% DEMO. 0% CHARGE.</Eyebrow>
            </View>
            <T style={{ color: c.muted, fontSize: 12 }}>
              This is a simulated order. No money is taken and nothing is shipped. No card or
              delivery details needed.
            </T>
          </View>
          <View>
            <SectionTitle title="ORDER SUMMARY" />
            {lines.map((line) => (
              <CartItem key={lineKey(line)} line={line} editable={false} />
            ))}
          </View>
          <View style={s.panel}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <T style={{ color: c.muted }}>Subtotal</T>
              <T>{money(subtotal(lines))}</T>
            </View>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 12 }}>
              <T style={{ color: c.muted }}>Demo delivery</T>
              <T style={{ color: c.green }}>Free</T>
            </View>
            <View style={s.divider} />
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
              }}
            >
              <T kind="bold">Demo total</T>
              <T kind="bold" style={{ fontSize: 24, lineHeight: 30 }}>
                {money(subtotal(lines))}
              </T>
            </View>
            <T style={{ color: c.dim, fontSize: 10, marginTop: 8 }}>Amount charged: ₦0</T>
          </View>
          <Button title="Place Demo Order" icon="checkmark-circle-outline" onPress={submit} />
          <T style={{ color: c.dim, textAlign: 'center', fontSize: 10 }}>
            Saved on this device only. No real transaction.
          </T>
        </View>
      )}
    </Screen>
  );
}
