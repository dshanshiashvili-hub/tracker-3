import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

interface ButtonProps {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  loading?: boolean;
}

export function PrimaryButton({ label, onPress, disabled, loading }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [styles.base, styles.primary, (disabled || loading) && styles.disabled, pressed && styles.pressed]}
    >
      {loading
        ? <ActivityIndicator color="#FFFFFF" size="small" />
        : <Text style={styles.primaryLabel}>{label}</Text>
      }
    </Pressable>
  );
}

export function GhostButton({ label, onPress, disabled, loading }: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      style={({ pressed }) => [styles.base, styles.ghost, (disabled || loading) && styles.disabled, pressed && styles.pressed]}
    >
      {loading
        ? <ActivityIndicator color="#000000" size="small" />
        : <Text style={styles.ghostLabel}>{label}</Text>
      }
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 52,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  primary: {
    backgroundColor: '#000000',
  },
  ghost: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#000000',
  },
  primaryLabel: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.3,
  },
  ghostLabel: {
    color: '#000000',
    fontSize: 16,
    fontWeight: '500',
    letterSpacing: 0.3,
  },
  disabled: {
    opacity: 0.4,
  },
  pressed: {
    opacity: 0.7,
  },
});
