import AsyncStorage from '@react-native-async-storage/async-storage';

const COMPLETED_PREFIX = 'edu:completed:';

export type SectionKey = 'videos' | 'shorts' | 'podcasts' | 'papers';

export async function getCompleted(section: SectionKey): Promise<Set<string>> {
  try {
    const raw = await AsyncStorage.getItem(COMPLETED_PREFIX + section);
    if (!raw) return new Set();
    const arr: string[] = JSON.parse(raw);
    return new Set(arr);
  } catch (e) {
    return new Set();
  }
}

export async function setCompleted(section: SectionKey, ids: Set<string>): Promise<void> {
  try {
    const arr = Array.from(ids);
    await AsyncStorage.setItem(COMPLETED_PREFIX + section, JSON.stringify(arr));
  } catch (e) {
    // noop
  }
}

export async function toggleCompleted(section: SectionKey, id: string): Promise<Set<string>> {
  const current = await getCompleted(section);
  if (current.has(id)) current.delete(id); else current.add(id);
  await setCompleted(section, current);
  return current;
}



