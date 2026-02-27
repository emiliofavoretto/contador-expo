import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [contador, setContador] = useState(0);

  const incrementar = () => {
    setContador(contador + 1);
  };

  const decrementar = () => {
    setContador(contador - 1);
  };

  const resetar = () => {
  setContador(0);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Aperte Aqui 👇</Text>

      <Text style={styles.numero}>{contador}</Text>

      <View style={styles.linhaDeBotoes}>
        <TouchableOpacity style={[styles.botao, styles.botaoMais]} onPress={incrementar}>
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botao, styles.botaoMenos]} onPress={decrementar}>
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
      </View>
        <TouchableOpacity style={styles.reset} onPress={resetar}>
          <Text style={styles.buttonText}>Reset</Text>
        </TouchableOpacity>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#222',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titulo: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 20,
  },
  numero: {
    fontSize: 80,
    fontWeight: 'bold',
    color: '#fff',
  },
  linhaDeBotoes: {
    flexDirection: 'row',
    marginTop: 20,
  },
  botao: {
    padding: 20,
    marginHorizontal: 10,
    borderRadius: 10,
  },
  botaoMais: {
    backgroundColor: '#4CAF50',
  },
  botaoMenos: {
    backgroundColor: '#F44336',
    width: 55,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 30,
    color: '#fff',
  },
  estilofundo: {
    
  },
  reset: {
    width: 100,
    height: 50,
    backgroundColor: '#f70404',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
    marginTop: 30
  }
});

