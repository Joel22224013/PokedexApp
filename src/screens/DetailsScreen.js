import React, { useEffect, useState } from 'react';
import { View, Text, Image, ActivityIndicator, StyleSheet } from 'react-native';
import { fetchPokemonDetails } from '../api/pokeapi';
import colors from '../theme/colors';

export default function DetailsScreen({ route }) {
  const { id, name } = route.params;

  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadDetails() {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchPokemonDetails(id);
        if (isMounted) setDetails(data);
      } catch (err) {
        if (isMounted) setError('Could not load this Pokemon\'s details.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadDetails();
    return () => { isMounted = false; };
  }, [id]);


  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.number}>#{String(details.id).padStart(3, '0')}</Text>
      <Image source={{ uri: details.image }} style={styles.image} resizeMode="contain" />
      <Text style={styles.name}>
        {(name || details.name).charAt(0).toUpperCase() + (name || details.name).slice(1)}
      </Text>

      <View style={styles.typeRow}>
        {details.types.map((type) => (
          <View
            key={type}
            style={[styles.typeChip, { backgroundColor: colors.types[type] || colors.textMuted }]}
          >
            <Text style={styles.typeText}>{type}</Text>
          </View>

        ))}
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Height</Text>
          <Text style={styles.statValue}>{details.heightM} m</Text>
        </View>
        <View style={styles.statBox}>
          <Text style={styles.statLabel}>Weight</Text>
          <Text style={styles.statValue}>{details.weightKg} kg</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: 'center', paddingTop: 24 },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  errorText: { color: colors.primary, fontSize: 15, textAlign: 'center', paddingHorizontal: 24 },
  number: { fontSize: 14, color: colors.textMuted },
  image: { width: 160, height: 160, marginVertical: 8 },
  name: { fontSize: 24, fontWeight: '700', color: colors.text, marginBottom: 12 },
  typeRow: { flexDirection: 'row', marginBottom: 24 },
  typeChip: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 16, marginHorizontal: 4 },
  typeText: { color: '#FFFFFF', fontWeight: '600', textTransform: 'capitalize' },
  statsRow: {
    flexDirection: 'row', width: '80%', justifyContent: 'space-around',
    backgroundColor: colors.card, borderRadius: 12, paddingVertical: 16,
    borderWidth: 1, borderColor: colors.border,
  },

  statBox: { alignItems: 'center' },
  statLabel: { fontSize: 12, color: colors.textMuted, marginBottom: 4 },
  statValue: { fontSize: 18, fontWeight: '700', color: colors.text },
});