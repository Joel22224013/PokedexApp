import React, { useEffect, useState } from 'react';
import {
  View, Text, FlatList, ActivityIndicator, StyleSheet, TextInput,
} from 'react-native';
import PokemonCard from '../components/PokemonCard';
import { fetchPokemonList } from '../api/pokeapi';
import colors from '../theme/colors';

export default function HomeScreen({ navigation }) {
  const [pokemon, setPokemon] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [favourites, setFavourites] = useState({});

  useEffect(() => {
    let isMounted = true;

    async function loadPokemon() {
      try {
        setLoading(true);
        setError(null);
        const list = await fetchPokemonList(30, 0);
        if (isMounted) setPokemon(list);
      } catch (err) {
        if (isMounted) setError('Could not load Pokemon. Check your connection and try again.');
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadPokemon();

    return () => { isMounted = false; };
  }, []);

  function toggleFavourite(id) {
    setFavourites((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  const filtered = pokemon.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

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
      <TextInput
        style={styles.search}
        placeholder="Search Pokemon..."

        placeholderTextColor={colors.textMuted}
        value={search}
        onChangeText={setSearch}
      />
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={item.id}
            isFavourite={!!favourites[item.id]}
            onToggleFavourite={() => toggleFavourite(item.id)}
            onPress={() => navigation.navigate('Details', { id: item.id, name: item.name })}
          />
        )}
        contentContainerStyle={{ paddingVertical: 8 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background },
  errorText: { color: colors.primary, fontSize: 15, textAlign: 'center', paddingHorizontal: 24 },
  search: {
    marginHorizontal: 16, marginTop: 12, marginBottom: 4,
    paddingHorizontal: 14, paddingVertical: 10,
    backgroundColor: colors.card, borderRadius: 10,
    borderWidth: 1, borderColor: colors.border, color: colors.text,

  },
});