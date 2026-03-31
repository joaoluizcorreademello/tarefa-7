import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import heroController from "../controller/heroController";

export default function HeroesView() {
  const [heroes, setHeroes] = useState([]);

  function loadHeroes() {
    setHeroes([...heroController.getHeroes()]);
  }

  function removeHero(id) {
    const updatedList = heroController.removeHero(id);
    setHeroes([...updatedList]);
  }

  useFocusEffect(
    useCallback(() => {
      loadHeroes();
    }, [])
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Lista de Personagens</Text>

      <FlatList
        data={heroes}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Nenhum personagem cadastrado.</Text>
        }
        renderItem={({ item }) => (
          <View style={styles.card}>
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text>Sem imagem</Text>
              </View>
            )}

            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.type}>{item.type}</Text>

            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => removeHero(item.id)}
            >
              <Text style={styles.deleteButtonText}>Excluir</Text>
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 30,
    fontSize: 16,
  },
  card: {
    backgroundColor: "#f2f2f2",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  image: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },
  imagePlaceholder: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
  },
  name: {
    fontSize: 20,
    fontWeight: "bold",
  },
  type: {
    fontSize: 16,
    marginTop: 5,
    marginBottom: 10,
  },
  deleteButton: {
    backgroundColor: "#d9534f",
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});