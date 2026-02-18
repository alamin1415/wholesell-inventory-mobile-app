// app/index.js
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Button from '../components/Button';
import Footer from '../components/Footer';
import Header from '../components/Header';
import VoiceButton from '../components/VoiceButton';

export default function Dashboard() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Header title="Inventory Dashboard" />

      {/* Main Content */}
      <View style={styles.content}>
        <ScrollView showsVerticalScrollIndicator={false}>
          {/* Cards */}
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Total Products</Text>
            <Text style={styles.cardNumber}>120</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Total Sales</Text>
            <Text style={styles.cardNumber}>50</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>Low Stock</Text>
            <Text style={styles.cardNumber}>2</Text>
          </View>

          {/* Buttons */}
          <Button title="Add Product" onPress={() => {}} />
          <Button title="Add Sale" onPress={() => {}} />
          <Button title="View Reports" onPress={() => {}} />
        </ScrollView>

        {/* Floating Voice Button */}
        <VoiceButton />
      </View>

      {/* Footer */}
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },

  content: {
    flex: 1,
    padding: 16,
  },

  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },

  cardTitle: {
    fontSize: 16,
    color: '#888',
  },

  cardNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
