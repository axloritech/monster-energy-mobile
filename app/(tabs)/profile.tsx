import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';
import { useCart } from '../../src/state/CartProvider';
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
} from '../../src/components/ui';
import { c } from '../../src/theme';
import { money } from '../../src/utils/money';
export default function ProfileScreen() {
  const { orders, ready } = useCart();
  const [about, setAbout] = useState(false);
  if (!ready) return <Loading />;
  return (
    <Screen>
      <Header title="YOUR CORNER" subtitle="No account needed. Just good energy." />
      <View style={{ paddingHorizontal: 22, gap: 25 }}>
        <View style={[s.panel, { flexDirection: 'row', alignItems: 'center', gap: 15 }]}>
          <View
            style={{
              width: 58,
              height: 58,
              backgroundColor: c.green,
              borderRadius: 29,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name="person-outline" size={27} color={c.bg} />
          </View>
          <View style={{ flex: 1 }}>
            <Eyebrow>MONSTER COLLECTIVE</Eyebrow>
            <T kind="display" style={{ fontSize: 28, lineHeight: 32 }}>
              HEY, ENERGY SEEKER.
            </T>
            <T style={{ color: c.muted, fontSize: 11 }}>Guest · Local demo profile</T>
          </View>
        </View>
        <View>
          <SectionTitle title="YOUR DEMO ORDERS" meta={`${orders.length} placed`} />
          {!orders.length ? (
            <Empty
              icon="receipt-outline"
              title="THE FIRST ONE’S AHEAD."
              description="Once you place a demo order, you’ll find it right here. Nothing is charged or shipped."
              action="Find your flavour"
              onPress={() => router.navigate('/')}
            />
          ) : (
            orders.map((order) => (
              <Pressable
                key={order.reference}
                accessibilityRole="button"
                accessibilityLabel={`View order ${order.reference}`}
                onPress={() =>
                  router.push({
                    pathname: '/confirmation',
                    params: { reference: order.reference, history: 'true' },
                  })
                }
                style={[s.panel, { marginBottom: 10, gap: 10 }]}
              >
                <View
                  style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <Eyebrow>DEMO CONFIRMED</Eyebrow>
                  <Ionicons name="arrow-forward" color={c.green} size={18} />
                </View>
                <T kind="medium" style={{ fontSize: 12 }}>
                  {order.reference}
                </T>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <T style={{ color: c.muted, fontSize: 11 }}>
                    {new Date(order.createdAt).toLocaleDateString()}
                  </T>
                  <T kind="bold">{money(order.total)}</T>
                </View>
              </Pressable>
            ))
          )}
        </View>
        <View style={s.panel}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="About this demo"
            accessibilityState={{ expanded: about }}
            onPress={() => setAbout(!about)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              minHeight: 44,
            }}
          >
            <T kind="medium">About this demo</T>
            <Ionicons name={about ? 'chevron-up' : 'chevron-down'} color={c.muted} size={18} />
          </Pressable>
          {about && (
            <View style={{ gap: 10, paddingTop: 12 }}>
              <T style={{ color: c.muted, fontSize: 12 }}>
                Independent, unofficial shopping concept. Monster Energy names and marks belong to
                their respective owners. Supplied product photography is used for this demo only.
              </T>
              <T style={{ color: c.muted, fontSize: 12 }}>
                No login, tracking, backend, payment or fulfilment. Your bag and the latest 30 demo
                orders are saved only on this device. Clearing app data removes them.
              </T>
              <T style={{ color: c.muted, fontSize: 12 }}>
                Contains caffeine. Not recommended for children, pregnant or nursing people, or
                people sensitive to caffeine. Check the can label.
              </T>
            </View>
          )}
        </View>
        <T style={{ color: c.dim, textAlign: 'center', fontSize: 10 }}>
          MONSTER ENERGY · DEMO V{Constants.expoConfig?.version ?? '1.0.0'}
        </T>
      </View>
    </Screen>
  );
}
