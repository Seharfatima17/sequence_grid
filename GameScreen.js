import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert, ImageBackground, Modal } from "react-native";
import * as Speech from "expo-speech";
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function GameScreen({ route, navigation }) {
  const { sequence } = route.params;
  const [answers, setAnswers] = useState(Array(sequence.data.length).fill(null));
  const [options, setOptions] = useState([...sequence.data].sort(() => Math.random() - 0.5));
  const [activeOption, setActiveOption] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);

  const selectOption = (item) => {
    setSelectedOption(item);
    speak(item);
  };

  const placeCard = (index) => {
    if (!selectedOption) {
      Alert.alert(
        "Select an Option First",
        "Please select an option first by tapping on it",
        [{ text: "OK" }]
      );
      return;
    }

    if (sequence.data[index] === selectedOption) {
      let newAns = [...answers];
      newAns[index] = selectedOption;
      setAnswers(newAns);
      setOptions(options.filter((x) => x !== selectedOption));
      setSelectedOption(null);
      setActiveOption(null);

      if (newAns.every((x) => x !== null)) {
        navigation.replace("Completion", { sequence });
      }
    } else {
      setShowAlert(true);
    }
  };

  const speak = (word) => {
    Speech.speak(word, { language: "en" });
    setActiveOption(word);
    setTimeout(() => setActiveOption(null), 500);
  };

  const resetGame = () => {
    setAnswers(Array(sequence.data.length).fill(null));
    setOptions([...sequence.data].sort(() => Math.random() - 0.5));
    setActiveOption(null);
    setSelectedOption(null);
  };

  // Calculate dimensions based on screen size
  const { width } = Dimensions.get('window');
  const slotSize = Math.min(width * 0.18, 80);

  return (
    <LinearGradient
      colors={["#6A11CB", "#B48EE7", "#2575FC"]}
      style={styles.container}
    >
      <ImageBackground
        source={{
          uri: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
        }}
        style={styles.bg}
        imageStyle={{ opacity: 0.08 }}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.navigate("Level")} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.title}>{sequence.name}</Text>
          <TouchableOpacity onPress={resetGame} style={styles.resetButton}>
            <Ionicons name="refresh" size={24} color="#FFF" />
          </TouchableOpacity>
        </View>

        <Text style={styles.instruction}>Arrange values in correct sequence</Text>

        {/* Slots Section */}
        <View style={styles.slotsSection}>
          <Text style={styles.sectionTitle}>Sequence Slots</Text>
          <View style={styles.slotsContainer}>
            {sequence.data.map((_, i) => (
              <View key={i} style={styles.slotWrapper}>
                <Text style={styles.slotNumber}>{i + 1}</Text>
                <TouchableOpacity 
                  style={[
                    styles.slot, 
                    { width: slotSize, height: slotSize },
                    answers[i] && styles.filledSlot
                  ]} 
                  onPress={() => placeCard(i)}
                >
                  <Text style={styles.slotText}>{answers[i] || ""}</Text>
                  {!answers[i] && (
                    <Ionicons name="add-circle" size={24} color="rgba(255,255,255,0.7)" style={styles.addIcon} />
                  )}
                </TouchableOpacity>
              </View>
            ))}
          </View>
        </View>

        {/* Options Section */}
        <View style={styles.optionsSection}>
          <Text style={styles.sectionTitle}>Available Options</Text>
          <View style={styles.optionsContainer}>
            {options.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={[
                  styles.option,
                  activeOption === item && styles.activeOption,
                  selectedOption === item && styles.selectedOptionStyle
                ]} 
                onPress={() => selectOption(item)}
              >
                <Text style={styles.optionText}>{item}</Text>
                <Ionicons name="volume-high" size={20} color="#FFF" />
              </TouchableOpacity>
            ))}
            {options.length === 0 && (
              <View style={styles.completionMessage}>
                <Ionicons name="checkmark-done-circle" size={30} color="#FFF" />
                <Text style={styles.noOptionsText}>All options placed correctly!</Text>
              </View>
            )}
          </View>
        </View>

        {/* Help Text */}
        <View style={styles.helpContainer}>
          <Ionicons name="information-circle" size={20} color="rgba(255,255,255,0.8)" />
          <Text style={styles.helpText}>
            Tip: First tap on an option to select it, then tap on the correct slot to place it
          </Text>
        </View>

        {/* Custom Alert Modal */}
        <Modal
          transparent={true}
          visible={showAlert}
          animationType="fade"
          onRequestClose={() => setShowAlert(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.alertBox}>
              <LinearGradient
                colors={["#c888d8ff", "#d696abff"]}
                style={styles.alertGradient}
              >
                <Ionicons name="alert-circle" size={50} color="#FFF" style={styles.alertIcon} />
                <Text style={styles.alertTitle}>Try Again!</Text>
                <Text style={styles.alertMessage}>You Can Do it!</Text>
                <TouchableOpacity 
                  style={styles.alertButton}
                  onPress={() => setShowAlert(false)}
                >
                  <Text style={styles.alertButtonText}>OK</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  bg: {
    flex: 1,
    resizeMode: "cover",
    padding: 20,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingTop: 45,
    paddingBottom: 4,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  resetButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    flex: 1,
    marginHorizontal: 10,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  instruction: {
    fontSize: 16,
    textAlign: "center",
    color: "rgba(255,255,255,0.9)",
    fontWeight: "500",
    marginBottom: 10,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  slotsSection: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 19,
    padding: 9,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  optionsSection: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    borderRadius: 16,
    padding: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 5,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  slotsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  slotWrapper: {
    alignItems: "center",
    margin: 5,
  },
  slotNumber: {
    fontSize: 13,
    fontWeight: "bold",
    marginBottom: 2,
    color: "#FFF",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  slot: {
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.7)",
    borderStyle: "dashed",
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  filledSlot: {
    borderStyle: "solid",
    backgroundColor: "rgba(200, 230, 201, 0.4)",
  },
  slotText: {
    fontSize: 13,
    fontWeight: "bold",
    color: "#FFF",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  addIcon: {
    position: "absolute",
    bottom: 5,
    right: 5,
  },
  optionsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(157, 143, 98, 0.7)",
    paddingVertical: 7,
    paddingHorizontal: 14,
    margin: 4,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  activeOption: {
    backgroundColor: "rgba(255, 160, 0, 0.8)",
    transform: [{ scale: 1.05 }],
  },
  selectedOptionStyle: {
    backgroundColor: "rgba(148, 191, 206, 0.8)",
    borderWidth: 2,
    borderColor: "#FFF",
  },
  optionText: {
    fontSize: 16,
    color: "white",
    fontWeight: "bold",
    marginRight: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  completionMessage: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: 10,
    width: "100%",
  },
  noOptionsText: {
    fontSize: 16,
    color: "#FFF",
    fontStyle: "italic",
    textAlign: "center",
    marginLeft: 10,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  helpContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(232, 245, 233, 0.2)",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "rgba(200, 230, 201, 0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  helpText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    marginLeft: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  // Alert Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  alertBox: {
    width: '70%',
    borderRadius: 70,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  alertGradient: {
    padding: 25,
    alignItems: 'center',
  },
  alertIcon: {
    marginBottom: 15,
  },
  alertTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFF',
    marginBottom: 10,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  alertMessage: {
    fontSize: 16,
    color: '#FFF',
    textAlign: 'center',
    marginBottom: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  alertButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  alertButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});