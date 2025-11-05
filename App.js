import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import Voiture from './src/Voiture';
import Garage from './src/Garage';

export default function App() {
  const [garage] = useState(new Garage());
  const [voitures, setVoitures] = useState([]);

  const ajouterVoitures = () => {
    const v1 = new Voiture('Toyota', 'Corolla', 2020, 'AA-123-BB');
    const v2 = new Voiture('Peugeot', '208', 2022, 'CC-456-DD');
    garage.ajouter(v1);
    garage.ajouter(v2);
    setVoitures([...garage.lister()]);
  };

  const supprimerVoiture = (immatriculation) => {
    garage.supprimer(immatriculation);
    setVoitures([...garage.lister()]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚗 Mon Garage</Text>

      <Button title="Ajouter des voitures" onPress={ajouterVoitures} />

      <FlatList
        data={voitures}
        keyExtractor={(item) => item.immatriculation}
        renderItem={({ item }) => (
          <View style={styles.voiture}>
            <Text>{item.toString()}</Text>
            <Button
              title="Supprimer"
              onPress={() => supprimerVoiture(item.immatriculation)}
            />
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
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    marginBottom: 10,
    fontWeight: 'bold',
  },
  voiture: {
    marginVertical: 10,
    padding: 10,
    borderWidth: 1,
    borderRadius: 8,
  },
});
