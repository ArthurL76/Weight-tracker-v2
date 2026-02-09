import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

interface Props {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary';
}

export const PrimaryButton: React.FC<Props> = ({ label, onPress, variant = 'primary' }) => {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, variant === 'secondary' && styles.secondary]}
    >
      <Text style={[styles.label, variant === 'secondary' && styles.secondaryLabel]}>{label}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#2E7CF6',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },
  secondary: {
    backgroundColor: '#E8F0FE',
  },
  label: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 16,
  },
  secondaryLabel: {
    color: '#2E7CF6',
  },
});
