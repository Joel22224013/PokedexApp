import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import colors from '../theme/colors';

export default function PokemonCard({
  name,
  image,
  number,
  isFavourite,
  onToggleFavourite,
  onPress,
}) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />

      <View style={styles.info}>
        <Text style={styles.number}>#{String(number).padStart(3, '0')}</Text>
        <Text style={styles.name}>
          {name.charAt(0).toUpperCase() + name.slice(1)}
        </Text>
      </View>

      <TouchableOpacity
        onPress={onToggleFavourite}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons
          name={isFavourite ? 'star' : 'star-outline'}
          size={24}
          color={isFavourite ? colors.favourite : colors.favouriteInactive}

        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  image: { width: 56, height: 56, marginRight: 12 },
  info: { flex: 1 },
  number: { fontSize: 12, color: colors.textMuted },
  name: { fontSize: 16, fontWeight: '600', color: colors.text },
});