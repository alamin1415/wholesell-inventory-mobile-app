// components/VoiceButton.js
import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';

const VoiceButton = () => {
  return (
    <TouchableOpacity style={styles.button} onPress={() => {}}>
      <Text style={styles.text}>Start Voice</Text>
    </TouchableOpacity>
  );
};

export default VoiceButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#007bff',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  text: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
