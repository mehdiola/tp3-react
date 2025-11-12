import React from 'react';
import { View, Text, Image, StyleSheet, v, TouchableOpacity, Linking    } from 'react-native';


// export par défaut
export default function CardItem({ title, description, image , link }) {
    const handlePress = () => {
    console.log('Bouton pressé!'); // TEST
    if (link) {
      Linking.openURL(link);
    }
  };
  return (
    <View style={styles.card}>
      <Image source={{ uri: image }} style={styles.cover} />
      <TouchableOpacity 
        style={styles.minimalButton} 
        onPress={handlePress}
      >
        <Text style={styles.minimalText}>BOUTON TEST</Text>
      </TouchableOpacity>
      <View style={styles.body}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.desc}>{description}</Text>
      </View>
    </View>
  );
}


const styles = StyleSheet.create({
    minimalButton: {
    backgroundColor: 'transparent',
    padding: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#007AFF',
    borderRadius: 6,
    marginTop: 8,
  },
  minimalText: {
    color: '#007AFF',
    fontWeight: '600',
    fontSize: 14,
  },
  card: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    elevation: 3, // ombre Android
  },
  cover: { width: '100%', height: 150 },
  body: { padding: 12 },
  title: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  desc: { color: '#555' }
});
