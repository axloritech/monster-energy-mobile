import React from 'react';
import { router } from 'expo-router';
import { Empty, Screen } from '../src/components/ui';
export default function NotFound() {
  return (
    <Screen>
      <Empty
        icon="compass-outline"
        title="OFF THE BEATEN TRACK"
        description="This screen doesn’t exist. Your next flavour is back at the shop."
        action="Back to shop"
        onPress={() => router.replace('/')}
      />
    </Screen>
  );
}
