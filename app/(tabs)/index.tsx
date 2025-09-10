
import { Platform, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useFonts } from 'expo-font';
import { FontAwesome } from '@expo/vector-icons';

const categories = [
  { id: '1', title: 'To Be Read', items: 0, emoji: '📖' },
  { id: '2', title: 'To Be Watched', items: 0, emoji: '🎬' },
  { id: '3', title: 'To Buy', items: 0, emoji: '🛒' },
  { id: '4', title: 'Recipes', items: 0, emoji: '📝' },
];

export default function HomeScreen() {
  const [fontsLoaded] = useFonts({
    'Baskerville': require('@/assets/fonts/SpaceMono-Regular.ttf'),
  });

  if (!fontsLoaded) {
    return null;
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerTitle} type="title">Screeny</ThemedText>
        <FontAwesome name="cog" size={24} color="#495867" />
      </ThemedView>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title" style={styles.title}>Your Categories</ThemedText>
        <TouchableOpacity style={styles.addButton}>
          <ThemedText style={styles.addButtonText}>+ Add</ThemedText>
        </TouchableOpacity>
      </ThemedView>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ThemedView style={styles.categoryContainer}>
            <ThemedText style={styles.categoryEmoji}>{item.emoji}</ThemedText>
            <ThemedView style={styles.categoryTextContainer}>
              <ThemedText style={styles.categoryTitle}>{item.title}</ThemedText>
              <ThemedText style={styles.categoryItems}>{item.items} items</ThemedText>
            </ThemedView>
            <FontAwesome name="ellipsis-h" size={24} color="#495867" />
          </ThemedView>
        )}
      />
      <TouchableOpacity style={styles.uploadButton}>
        <FontAwesome name="upload" size={24} color="#F7F7FF" />
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F7F7FF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 10,
  },
  headerTitle: {
    fontFamily: 'Baskerville',
    fontSize: 24,
    color: '#495867',
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 20,
  },
  title: {
    fontFamily: 'Baskerville',
    fontSize: 32,
    color: '#495867',
  },
  addButton: {
    backgroundColor: '#FE5F55',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  addButtonText: {
    color: '#F7F7FF',
    fontFamily: 'Baskerville',
    fontSize: 18,
  },
  categoryContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 20,
    marginHorizontal: 20,
    marginVertical: 10,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  categoryEmoji: {
    fontSize: 30,
  },
  categoryTextContainer: {
    flex: 1,
    marginLeft: 20,
  },
  categoryTitle: {
    fontFamily: 'Baskerville',
    fontSize: 20,
    color: '#495867',
  },
  categoryItems: {
    fontFamily: 'Baskerville',
    fontSize: 16,
    color: '#577399',
  },
  uploadButton: {
    position: 'absolute',
    bottom: 40,
    right: 40,
    backgroundColor: '#FE5F55',
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
});


