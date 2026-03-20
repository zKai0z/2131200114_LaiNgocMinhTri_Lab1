import React from "react";
import { View, Text, StyleSheet, ScrollView, Button, Alert } from "react-native";
import data from "./Q4ReactNative/Data";
import Square from "./Q4ReactNative/Square";
import styles from "./Q4ReactNative/style";

const App = () => {
  return (
    <ScrollView style={styles.container}>
      {data.map((item, index) => (
        <Square key={item} text={`Square ${index + 1}`} />
      ))}
    </ScrollView>
  );
};

export default App;
