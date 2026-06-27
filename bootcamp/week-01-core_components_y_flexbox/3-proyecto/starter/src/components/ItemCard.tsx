import React from 'react';
import {
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';
import { Project } from '../types';

interface ItemCardProps {
  item: Project;
  onPress: (item: Project) => void;
}

export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  return (
    <Pressable
      style={({ pressed }) => [styles.card, pressed && styles.cardPressed]}
      onPress={() => onPress(item)}
    >
      <Image
        source={{ uri: item.imageUri }}
        style={styles.cardImage}
        resizeMode="cover"
      />

      <View style={styles.cardBody}>
        <Text style={styles.cardName}>{item.name}</Text>
        <Text style={styles.cardClient}>{item.client}</Text>
        <Text style={styles.cardLocation}>{item.location}</Text>

        <View style={styles.progressContainer}>
          <Text style={styles.progressLabel}>Avance: {item.progress}%</Text>
          <View style={styles.progressTrack}>
            <View
              style={[styles.progressFill, { width: `${item.progress}%` }]}
            />
          </View>
        </View>

        <View style={styles.actionArea}>
          <Text style={styles.actionText}>Ver detalles</Text>
          <Text style={styles.actionArrow}>→</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#161b22',
    borderRadius: 12,
    marginBottom: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#30363d',
  },
  cardPressed: {
    opacity: 0.8,
  },
  cardImage: {
    width: '100%',
    height: 160,
  },
  cardBody: {
    padding: 16,
  },
  cardName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ffffff',
  },
  cardClient: {
    fontSize: 14,
    color: '#8b949e',
    marginTop: 2,
  },
  cardLocation: {
    fontSize: 13,
    color: '#58a6ff',
    marginTop: 2,
  },
  progressContainer: {
    marginTop: 12,
  },
  progressLabel: {
    fontSize: 12,
    color: '#8b949e',
    marginBottom: 4,
  },
  progressTrack: {
    height: 6,
    backgroundColor: '#21262d',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#3fb950',
    borderRadius: 3,
  },
  actionArea: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#30363d',
  },
  actionText: {
    fontSize: 14,
    color: '#58a6ff',
    fontWeight: '600',
  },
  actionArrow: {
    fontSize: 16,
    color: '#58a6ff',
  },
});
