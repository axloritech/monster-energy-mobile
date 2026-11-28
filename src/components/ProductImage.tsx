import React, { useState } from 'react';
import { ImageSourcePropType, StyleProp, View, ViewStyle } from 'react-native';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';
import { c } from '../theme';
import { T } from './ui';
// Local photographs only. Contain preserves the complete photograph and its aspect ratio.
export function ProductImage({
  source,
  label,
  style,
}: {
  source?: ImageSourcePropType;
  label: string;
  style?: StyleProp<ViewStyle>;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <View style={[{ backgroundColor: c.panel, overflow: 'hidden' }, style]}>
      {source && !failed ? (
        <Image
          source={source}
          accessibilityLabel={label}
          accessible
          style={{ width: '100%', height: '100%' }}
          contentFit="contain"
          transition={180}
          onError={() => setFailed(true)}
        />
      ) : (
        <View
          accessibilityLabel={`${label}: photo unavailable`}
          style={{ flex: 1, minHeight: 80, alignItems: 'center', justifyContent: 'center', gap: 8 }}
        >
          <Ionicons name="image-outline" size={28} color={c.dim} />
          <T style={{ color: c.muted, fontSize: 11 }}>Photo coming soon</T>
        </View>
      )}
    </View>
  );
}
