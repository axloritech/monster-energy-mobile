import React from 'react';
import { View } from 'react-native';
import { Button, T } from './ui';
import { c } from '../theme';
export class AppErrorBoundary extends React.Component<
  React.PropsWithChildren,
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <View
        style={{ flex: 1, backgroundColor: c.bg, padding: 32, justifyContent: 'center', gap: 20 }}
      >
        <T kind="display" style={{ fontSize: 36, lineHeight: 40 }}>
          LET’S RESET.
        </T>
        <T>Something unexpected happened. Your saved bag is still on this device.</T>
        <Button title="Try again" onPress={() => this.setState({ failed: false })} />
      </View>
    );
  }
}
