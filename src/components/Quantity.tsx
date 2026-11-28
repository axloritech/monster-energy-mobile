import React from 'react';
import { Pressable, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { c } from '../theme';
import { MAX_QUANTITY } from '../state/cart';
import { T } from './ui';
export function Quantity({
  value,
  onChange,
  max = MAX_QUANTITY,
}: {
  value: number;
  onChange: (value: number) => void;
  max?: number;
}) {
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
      {([-1, 1] as const).map((direction, i) => (
        <React.Fragment key={direction}>
          {i === 1 && (
            <T
              kind="bold"
              accessibilityLabel={`Quantity ${value}`}
              style={{ width: 27, textAlign: 'center', fontSize: 17 }}
            >
              {value}
            </T>
          )}
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={direction < 0 ? 'Decrease quantity' : 'Increase quantity'}
            accessibilityState={{ disabled: direction < 0 ? value <= 1 : value >= max }}
            disabled={direction < 0 ? value <= 1 : value >= max}
            onPress={() => onChange(value + direction)}
            style={({ pressed }) => ({
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: direction > 0 ? c.green : c.raised,
              borderWidth: direction < 0 ? 1 : 0,
              borderColor: c.line,
              opacity: (direction < 0 ? value <= 1 : value >= max) ? 0.35 : pressed ? 0.7 : 1,
            })}
          >
            <Ionicons
              name={direction < 0 ? 'remove' : 'add'}
              color={direction > 0 ? c.bg : c.text}
              size={19}
            />
          </Pressable>
        </React.Fragment>
      ))}
    </View>
  );
}
