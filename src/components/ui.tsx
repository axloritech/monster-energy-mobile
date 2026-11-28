import React, { useEffect, useRef } from 'react';
import {
  ActivityIndicator,
  Animated,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextProps,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { c, fonts } from '../theme';
export function T({ style, kind = 'body', ...props }: TextProps & { kind?: keyof typeof fonts }) {
  return (
    <Text
      {...props}
      style={[{ color: c.text, fontFamily: fonts[kind], fontSize: 14, lineHeight: 22 }, style]}
    />
  );
}
export function Button({
  title,
  onPress,
  secondary = false,
  disabled = false,
  icon,
  testID,
}: {
  title: string;
  onPress: () => void;
  secondary?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  testID?: string;
}) {
  return (
    <Pressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        s.button,
        {
          backgroundColor: secondary ? c.raised : c.green,
          borderWidth: secondary ? 1 : 0,
          borderColor: c.line,
          opacity: disabled ? 0.4 : pressed ? 0.75 : 1,
        },
      ]}
    >
      <T kind="bold" style={{ color: secondary ? c.text : c.bg, fontSize: 15 }}>
        {title}
      </T>
      {icon && <Ionicons name={icon} size={19} color={secondary ? c.text : c.bg} />}
    </Pressable>
  );
}
export function IconButton({
  icon,
  label,
  onPress,
  badge,
  dark = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  badge?: number;
  dark?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      hitSlop={4}
      style={({ pressed }) => [
        s.iconButton,
        { backgroundColor: dark ? '#0D0F0DDD' : c.panel, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      <Ionicons name={icon} color={c.text} size={21} />
      {!!badge && (
        <View style={s.badge}>
          <T kind="bold" style={{ fontSize: 10, color: c.bg, lineHeight: 16 }}>
            {badge > 99 ? '99+' : badge}
          </T>
        </View>
      )}
    </Pressable>
  );
}
export function Screen({
  children,
  scroll = true,
  style,
}: React.PropsWithChildren<{ scroll?: boolean; style?: StyleProp<ViewStyle> }>) {
  const insets = useSafeAreaInsets();
  const content = (
    <View style={[{ width: '100%', maxWidth: 780, alignSelf: 'center', flexGrow: 1 }, style]}>
      {children}
    </View>
  );
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, paddingTop: insets.top }}>
      {scroll ? (
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 28, flexGrow: 1 }}
        >
          {content}
        </ScrollView>
      ) : (
        content
      )}
    </View>
  );
}
export function Header({
  title,
  subtitle,
  back = false,
  right,
}: {
  title: string;
  subtitle?: string;
  back?: boolean;
  right?: React.ReactNode;
}) {
  return (
    <View style={s.header}>
      {back && (
        <IconButton
          icon="arrow-back"
          label="Go back"
          onPress={() => (router.canGoBack() ? router.back() : router.replace('/'))}
        />
      )}
      <View style={{ flex: 1 }}>
        <T kind="display" style={{ fontSize: 34, lineHeight: 38 }}>
          {title}
        </T>
        {subtitle && <T style={{ color: c.muted, fontSize: 12 }}>{subtitle}</T>}
      </View>
      {right}
    </View>
  );
}
export function Eyebrow({
  children,
  color = c.green,
}: React.PropsWithChildren<{ color?: string }>) {
  return (
    <T kind="bold" style={{ fontSize: 10, letterSpacing: 2.2, color }}>
      {children}
    </T>
  );
}
export function SectionTitle({ title, meta }: { title: string; meta?: string }) {
  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: 16,
      }}
    >
      <T kind="display" style={{ fontSize: 29, lineHeight: 34 }}>
        {title}
      </T>
      {meta && <T style={{ color: c.muted, fontSize: 11 }}>{meta}</T>}
    </View>
  );
}
export function Empty({
  icon = 'bag-handle-outline',
  title,
  description,
  action,
  onPress,
}: {
  icon?: keyof typeof Ionicons.glyphMap;
  title: string;
  description: string;
  action: string;
  onPress: () => void;
}) {
  return (
    <View
      style={{
        padding: 28,
        gap: 16,
        alignItems: 'center',
        flex: 1,
        justifyContent: 'center',
        minHeight: 350,
      }}
    >
      <View style={{ borderRadius: 44, backgroundColor: c.panel, padding: 24 }}>
        <Ionicons name={icon} size={35} color={c.green} />
      </View>
      <T kind="display" style={{ fontSize: 34, lineHeight: 39, textAlign: 'center' }}>
        {title}
      </T>
      <T style={{ color: c.muted, textAlign: 'center', maxWidth: 300 }}>{description}</T>
      <Button title={action} onPress={onPress} />
    </View>
  );
}
export function Loading({ label = 'Getting your energy ready…' }: { label?: string }) {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: c.bg,
        gap: 16,
      }}
    >
      <ActivityIndicator color={c.green} />
      <T style={{ color: c.muted }}>{label}</T>
    </View>
  );
}
export function FadeIn({ children }: React.PropsWithChildren) {
  const opacity = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(opacity, { toValue: 1, duration: 300, useNativeDriver: true }).start();
  }, [opacity]);
  return <Animated.View style={{ opacity }}>{children}</Animated.View>;
}
export const s = StyleSheet.create({
  button: {
    minHeight: 54,
    borderRadius: 18,
    paddingHorizontal: 22,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  iconButton: {
    width: 46,
    height: 46,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: c.line,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    position: 'absolute',
    right: -3,
    top: -4,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: c.green,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingHorizontal: 22,
    paddingTop: 18,
    paddingBottom: 22,
  },
  panel: {
    backgroundColor: c.panel,
    borderWidth: 1,
    borderColor: c.line,
    borderRadius: 22,
    padding: 20,
  },
  divider: { height: 1, backgroundColor: c.line, marginVertical: 18 },
});
