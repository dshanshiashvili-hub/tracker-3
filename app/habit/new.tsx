import { useRouter } from 'expo-router';
import { useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { GhostButton, PrimaryButton } from '@/components/buttons';
import { SectionHeader } from '@/components/section-header';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { useManageHabits } from '@/hooks/use-manage-habits';

const ICON_OPTIONS: Array<{ name: string; label: string }> = [
  { name: 'figure.walk', label: 'Exercise' },
  { name: 'brain.head.profile', label: 'Mindfulness' },
  { name: 'book.closed', label: 'Reading' },
  { name: 'drop', label: 'Water' },
  { name: 'moon.zzz', label: 'Sleep' },
  { name: 'circle', label: 'Other' },
];

export default function NewHabitScreen() {
  const router = useRouter();
  const { addHabit } = useManageHabits();
  const [name, setName] = useState('');
  const [icon, setIcon] = useState('circle');
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!name.trim()) return;
    setSaving(true);
    await addHabit(name.trim(), icon);
    router.back();
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SectionHeader title="New Habit" />
        <View style={styles.body}>
          <Text style={styles.fieldLabel}>Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g. Run 5km"
            placeholderTextColor="#CCCCCC"
            value={name}
            onChangeText={setName}
            maxLength={30}
            autoFocus
            returnKeyType="done"
          />

          <Text style={styles.fieldLabel}>Icon</Text>
          <FlatList
            data={ICON_OPTIONS}
            keyExtractor={item => item.name}
            numColumns={3}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <Pressable
                style={[styles.iconOption, icon === item.name && styles.iconSelected]}
                onPress={() => setIcon(item.name)}
              >
                <IconSymbol name={item.name as any} size={26} color={icon === item.name ? '#FFFFFF' : '#000000'} />
                <Text style={[styles.iconLabel, icon === item.name && styles.iconLabelSelected]}>
                  {item.label}
                </Text>
              </Pressable>
            )}
          />
        </View>

        <View style={styles.actions}>
          <PrimaryButton label="Add Habit" onPress={handleAdd} disabled={!name.trim()} loading={saving} />
          <View style={{ height: 12 }} />
          <GhostButton label="Cancel" onPress={() => router.back()} />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  flex: { flex: 1 },
  body: { flex: 1, paddingHorizontal: 20 },
  fieldLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#999999',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 10,
    marginTop: 20,
  },
  input: {
    height: 52,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#FFFFFF',
  },
  iconOption: {
    flex: 1,
    margin: 6,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#E5E5E5',
    alignItems: 'center',
    gap: 8,
  },
  iconSelected: {
    backgroundColor: '#000000',
    borderColor: '#000000',
  },
  iconLabel: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '500',
  },
  iconLabelSelected: {
    color: '#FFFFFF',
  },
  actions: {
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
});
