import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useNavigationState } from '@react-navigation/native';

const NavigationDebugger = () => {
  const state = useNavigationState(state => state);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Navigation Debug</Text>
      <Text style={styles.text}>Current Route: {state?.routes[state.index]?.name}</Text>
      <Text style={styles.text}>Route Index: {state?.index}</Text>
      <Text style={styles.text}>Available Routes:</Text>
      {state?.routes?.map((route, index) => (
        <Text key={index} style={styles.routeText}>
          - {route.name} {index === state.index ? '(current)' : ''}
        </Text>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 100,
    left: 10,
    right: 10,
    backgroundColor: 'rgba(0,0,0,0.8)',
    padding: 10,
    borderRadius: 5,
    zIndex: 1000,
  },
  title: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 5,
  },
  text: {
    color: 'white',
    fontSize: 12,
    marginBottom: 2,
  },
  routeText: {
    color: 'white',
    fontSize: 10,
    marginLeft: 10,
  },
});

export default NavigationDebugger;
