import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import heroController from "../controller/heroController";

export default function AddHeroView() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [type, setType] = useState("Herói");

  function saveHero() {
    const result = heroController.addHero(name, image, type);

    if (result.error) {
      Alert.alert("Erro", result.error);
      return;
    }

    Alert.alert("Sucesso", "Personagem cadastrado com sucesso!");

    setName("");
    setImage("");
    setType("Herói");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Adicionar personagem</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome do personagem"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Link da imagem"
        value={image}
        onChangeText={setImage}
      />

      <Text style={styles.label}>Tipo:</Text>

      <TouchableOpacity
        style={[styles.optionButton, type === "Herói" && styles.selected]}
        onPress={() => setType("Herói")}
      >
        <Text>Herói</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.optionButton, type === "Vilão" && styles.selected]}
        onPress={() => setType("Vilão")}
      >
        <Text>Vilão</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.saveButton} onPress={saveHero}>
        <Text style={styles.saveButtonText}>Salvar</Text>
      </TouchableOpacity>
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
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    marginBottom: 10,
    fontWeight: "bold",
  },
  optionButton: {
    padding: 12,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
    alignItems: "center",
  },
  selected: {
    backgroundColor: "#cce5ff",
    borderColor: "#3399ff",
  },
  saveButton: {
    backgroundColor: "#007bff",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
});