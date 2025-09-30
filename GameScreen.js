import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Dimensions, Alert, ImageBackground, Modal, ScrollView } from "react-native";
import * as Speech from "expo-speech";
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

// ✅ Import SoundManager
import { playTapSound } from "./SoundManager";

export default function GameScreen({ route, navigation }) {
  const { sequence } = route.params;
  const [answers, setAnswers] = useState(Array(sequence.data.length).fill(null));
  const [options, setOptions] = useState([...sequence.data].sort(() => Math.random() - 0.5));
  const [activeOption, setActiveOption] = useState(null);
  const [showAlert, setShowAlert] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerActive, setTimerActive] = useState(true);
  const [gameCompleted, setGameCompleted] = useState(false);
  
  // ✅ useRef add karo to track navigation
  const isNavigating = useRef(false);

  // Timer effect with proper cleanup
  useEffect(() => {
    let timer;
    
    if (timerActive && timeLeft > 0 && !gameCompleted) {
      timer = setInterval(() => {
        setTimeLeft(prevTime => {
          if (prevTime <= 1) {
            clearInterval(timer);
            handleTimeUp();
            return 0;
          }
          return prevTime - 1;
        });
      }, 1000);
    }

    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [timerActive, timeLeft, gameCompleted]);

  // Navigation focus listener
  useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      setTimerActive(false);
    });

    const unsubscribeFocus = navigation.addListener('focus', () => {
      if (!gameCompleted && timeLeft > 0) {
        setTimerActive(true);
      }
    });

    return () => {
      unsubscribe();
      unsubscribeFocus();
    };
  }, [navigation, gameCompleted, timeLeft]);

  // ✅ Fixed handleTimeUp function
  const handleTimeUp = () => {
    if (isNavigating.current) return; // Prevent multiple calls
    
    isNavigating.current = true;
    setGameCompleted(true);
    setTimerActive(false);
    
    const correctAnswers = answers.filter((answer, index) => answer === sequence.data[index]).length;
    
    // ✅ setTimeout use karo to avoid rendering conflict
    setTimeout(() => {
      navigation.replace("Completion", { 
        sequence,
        score: correctAnswers,
        total: sequence.data.length,
        timeUp: true
      });
    }, 100);
  };

  const selectOption = (item) => {
    playTapSound();
    setSelectedOption(item);
    speak(item);
  };

  const placeCard = (index) => {
    playTapSound();
    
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

      // Check if all answers are filled
      if (newAns.every((x) => x !== null)) {
        if (isNavigating.current) return;
        
        isNavigating.current = true;
        setGameCompleted(true);
        setTimerActive(false);
        
        const correctAnswers = newAns.filter((answer, index) => answer === sequence.data[index]).length;
        
        // ✅ setTimeout use karo
        setTimeout(() => {
          navigation.replace("Completion", { 
            sequence,
            score: correctAnswers,
            total: sequence.data.length,
            timeUp: false
          });
        }, 100);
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
    playTapSound();
    setAnswers(Array(sequence.data.length).fill(null));
    setOptions([...sequence.data].sort(() => Math.random() - 0.5));
    setActiveOption(null);
    setSelectedOption(null);
    setTimeLeft(60);
    setTimerActive(true);
    setGameCompleted(false);
    isNavigating.current = false; // ✅ Reset navigation flag
  };

  const openHint = () => {
    playTapSound();
    setTimerActive(false);
    setShowHint(true);
  };

  const closeHint = () => {
    playTapSound();
    setShowHint(false);
    if (!gameCompleted && timeLeft > 0) {
      setTimerActive(true);
    }
  };

  // Format time display
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // ✅ Get hint based on specific sequence names
  const getHint = () => {
    const sequenceName = sequence.name.toLowerCase();
    
    if (sequenceName.includes("days of the week")) {
      return "Arrange the days in chronological order starting from Monday and ending with Sunday.";
    } else if (sequenceName.includes("months of the year")) {
      return "Arrange the months in calendar order starting from January and ending with December.";
    } else if (sequenceName.includes("alphabet sequence")) {
      return "Arrange the letters in alphabetical order from A to Z.";
    } else if (sequenceName.includes("number sequence")) {
      return "Arrange the numbers in ascending order from smallest to largest (1, 2, 3...).";
    } else if (sequenceName.includes("rainbow colors")) {
      return "Arrange the colors in ROYGBIV order: Red, Orange, Yellow, Green, Blue, Indigo, Violet.";
    } else if (sequenceName.includes("solar system")) {
      return "Arrange the planets in order of their distance from the Sun: Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.";
    } else if (sequenceName.includes("seasons")) {
      return "Arrange the seasons in yearly cycle order: Spring, Summer, Autumn, Winter.";
    } else if (sequenceName.includes("shapes")) {
      return "Arrange the shapes by the number of sides starting from fewest to most: Circle (0), Triangle (3), Square (4), Rectangle (4), Pentagon (5), Hexagon (6), Octagon (8).";
    } else if (sequenceName.includes("fruits")) {
      return "Arrange the fruits in alphabetical order from A to Z.";
    } else if (sequenceName.includes("animals")) {
      return "Arrange the animals in alphabetical order from A to Z.";
    } else if (sequenceName.includes("math operations")) {
      return "Arrange the math operations in order of complexity: Addition, Subtraction, Multiplication, Division, Square Root, Percentage.";
    } else {
      return "Look for the logical sequence. Try to identify if it's based on numbers, letters, patterns, or categories.";
    }
  };

  // ✅ Get specific examples for each level
  const getExample = () => {
    const sequenceName = sequence.name.toLowerCase();
    
    if (sequenceName.includes("days of the week")) {
      return "Example: Wednesday, Monday, Friday\nCorrect: Monday, Wednesday, Friday";
    } else if (sequenceName.includes("months of the year")) {
      return "Example: March, January, December\nCorrect: January, March, December";
    } else if (sequenceName.includes("alphabet sequence")) {
      return "Example: C, A, B, D\nCorrect: A, B, C, D";
    } else if (sequenceName.includes("number sequence")) {
      return "Example: 5, 2, 8, 1\nCorrect: 1, 2, 5, 8";
    } else if (sequenceName.includes("rainbow colors")) {
      return "Example: Green, Red, Blue\nCorrect: Red, Green, Blue";
    } else if (sequenceName.includes("solar system")) {
      return "Example: Earth, Mercury, Mars\nCorrect: Mercury, Earth, Mars";
    } else if (sequenceName.includes("seasons")) {
      return "Example: Winter, Summer, Spring\nCorrect: Spring, Summer, Winter";
    } else if (sequenceName.includes("shapes")) {
      return "Example: Square, Circle, Triangle\nCorrect: Circle, Triangle, Square";
    } else if (sequenceName.includes("fruits")) {
      return "Example: Cherry, Apple, Banana\nCorrect: Apple, Banana, Cherry";
    } else if (sequenceName.includes("animals")) {
      return "Example: Cat, Bear, Ant\nCorrect: Ant, Bear, Cat";
    } else if (sequenceName.includes("math operations")) {
      return "Example: Division, Addition, Multiplication\nCorrect: Addition, Multiplication, Division";
    } else {
      return "For numbers: 5, 2, 8, 1\nCorrect: 1, 2, 5, 8\nFor alphabet: C, A, B → Correct: A, B, C";
    }
  };

  // ✅ Get starting arrangement for each level
  const getStartingArrangement = () => {
    const sequenceName = sequence.name.toLowerCase();
    
    if (sequenceName.includes("days of the week")) {
      return "Start with: Monday - Tuesday - Wednesday .....";
    } else if (sequenceName.includes("months of the year")) {
      return "Start with: January - February - March - April - May .....";
    } else if (sequenceName.includes("alphabet sequence")) {
      return "Start with: A - B - C - D - E .....";
    } else if (sequenceName.includes("number sequence")) {
      return "Start with: 1 - 2 - 3 - 4 - 5 .....";
    } else if (sequenceName.includes("rainbow colors")) {
      return "Start with: Red - Orange - Yellow - Green .....";
    } else if (sequenceName.includes("solar system")) {
      return "Start with: Mercury - Venus - Earth - Mars .....";
    } else if (sequenceName.includes("seasons")) {
      return "Start with: Spring - Summer - Autumn .....";
    } else if (sequenceName.includes("shapes")) {
      return "Start with: Circle - Triangle - Square .....";
    } else if (sequenceName.includes("fruits")) {
      return "Start with: Apple - Banana - Cherry - Date .....";
    } else if (sequenceName.includes("animals")) {
      return "Start with: Ant - Bear - Cat - Dog .....";
    } else if (sequenceName.includes("math operations")) {
      return "Start with: Addition - Subtraction - Multiplication .....";
    } else {
      return "Look for the natural order - alphabetical, numerical, or chronological";
    }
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
          <TouchableOpacity onPress={() => {
            playTapSound();
            setTimerActive(false);
            navigation.navigate("Level");
          }} style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#FFF" />
          </TouchableOpacity>
          <Text style={styles.title}>{sequence.name}</Text>
          <View style={styles.headerRight}>
            <TouchableOpacity onPress={openHint} style={styles.hintButton}>
              <Ionicons name="bulb" size={24} color="#FFF" />
            </TouchableOpacity>
            <TouchableOpacity onPress={resetGame} style={styles.resetButton}>
              <Ionicons name="refresh" size={24} color="#FFF" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Timer Display */}
        <View style={styles.timerContainer}>
          <Ionicons name="time" size={20} color="#FFF" />
          <Text style={[
            styles.timerText,
            timeLeft <= 10 && styles.timerWarning
          ]}>
            Time: {formatTime(timeLeft)}
          </Text>
          {!timerActive && (
            <Text style={styles.timerPaused}>(Paused)</Text>
          )}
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

        {/* Progress and Score */}
        <View style={styles.progressContainer}>
          <Text style={styles.progressText}>
            Progress: {answers.filter(answer => answer !== null).length} / {sequence.data.length}
          </Text>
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
                  onPress={() => {
                    playTapSound();
                    setShowAlert(false);
                  }}
                >
                  <Text style={styles.alertButtonText}>OK</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>

        {/* Hint Modal */}
        <Modal
          transparent={true}
          visible={showHint}
          animationType="slide"
          onRequestClose={closeHint}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.hintBox}>
              <LinearGradient
                colors={["#d29ce0d6", "#e198b0ff"]}
                style={styles.hintGradient}
              >
                <View style={styles.hintHeader}>
                  <Ionicons name="bulb" size={35} color="#5d206cd2" />
                  <Text style={styles.hintTitle}>Game Hint</Text>
                  <TouchableOpacity 
                    onPress={closeHint}
                    style={styles.closeHintButton}
                  >
                    <Ionicons name="close-circle" size={28} color="#5d206cd2" />
                  </TouchableOpacity>
                </View>
                
                <ScrollView style={styles.hintContent}>
                  <Text style={styles.hintLevel}>Level: {sequence.name}</Text>
                  <Text style={styles.hintText}>{getHint()}</Text>
                  
                  <View style={styles.startingArrangement}>
                    <Text style={styles.startingArrangementTitle}>Starting Arrangement:</Text>
                    <Text style={styles.startingArrangementText}>{getStartingArrangement()}</Text>
                  </View>
                  
                  <View style={styles.hintExample}>
                    <Text style={styles.hintExampleTitle}>Example:</Text>
                    <Text style={styles.hintExampleText}>{getExample()}</Text>
                  </View>

                  <View style={styles.hintTips}>
                    <Text style={styles.hintTipsTitle}>Quick Tips:</Text>
                    <View style={styles.tipItem}>
                      <Ionicons name="checkmark-circle" size={18} color="#5d206cff"/>
                      <Text style={styles.tipText}>Listen to each option by tapping on it</Text>
                    </View>
                    <View style={styles.tipItem}>
                      <Ionicons name="checkmark-circle" size={18} color="#5d206cff" />
                      <Text style={styles.tipText}>Select an option first, then place it in a slot</Text>
                    </View>
                    <View style={styles.tipItem}>
                      <Ionicons name="checkmark-circle" size={18} color="#5d206cff" />
                      <Text style={styles.tipText}>Look for patterns or logical order</Text>
                    </View>
                    <View style={styles.tipItem}>
                      <Ionicons name="checkmark-circle" size={18} color="#5d206cff" />
                      <Text style={styles.tipText}>Timer is paused while reading this hint</Text>
                    </View>
                  </View>
                </ScrollView>

                <TouchableOpacity 
                  style={styles.hintCloseButton}
                  onPress={closeHint}
                >
                  <Text style={styles.hintCloseButtonText}>Got It!</Text>
                </TouchableOpacity>
              </LinearGradient>
            </View>
          </View>
        </Modal>
      </ImageBackground>
    </LinearGradient>
  );
}

// Styles same as before...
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
    paddingTop: 27,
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
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
  },
  hintButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255,215,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,215,0,0.5)",
    marginRight: 10,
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
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 10,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  timerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFF',
    marginLeft: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  timerWarning: {
    color: '#FF6B6B',
  },
  timerPaused: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.7)',
    marginLeft: 5,
    fontStyle: 'italic',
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
  progressContainer: {
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    padding: 10,
    borderRadius: 20,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  progressText: {
    fontSize: 16,
    color: "#FFF",
    textAlign: "center",
    fontWeight: "bold",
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
    padding: 20,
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
  // Hint Modal Styles
  hintBox: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  hintGradient: {
    padding: 0,
  },
  hintHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: 2,
    borderBottomColor: 'rgba(255, 107, 53, 0.3)',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
  },
  hintTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: "#5d206cff",
    flex: 1,
    textAlign: 'center',
    marginLeft: -30,
  },
  closeHintButton: {
    padding: 5,
  },
  hintContent: {
    padding: 20,
    maxHeight: 350,
  },
  hintLevel: {
    fontSize: 18,
    fontWeight: 'bold',
    color: "#5d206cff",
    marginBottom: 15,
    textAlign: 'center',
  },
  hintText: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
    marginBottom: 15,
    textAlign: 'center',
  },
  startingArrangement: {
    backgroundColor: 'rgba(147, 112, 219, 0.2)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#9370DB',
  },
  startingArrangementTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: "#5d206cff",
    marginBottom: 8,
  },
  startingArrangementText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 18,
    fontStyle: 'italic',
  },
  hintExample: {
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  hintExampleTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: "#5d206cff",
    marginBottom: 8,
  },
  hintExampleText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 18,
  },
  hintTips: {
    backgroundColor: 'rgba(76, 175, 80, 0.1)',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#5d206cff",
  },
  hintTipsTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: "#5d206cff",
    marginBottom: 10,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tipText: {
    fontSize: 14,
    color: '#333',
    marginLeft: 10,
    flex: 1,
  },
  hintCloseButton: {
    backgroundColor: "#5d206cb3",
    paddingVertical: 15,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.3)',
  },
  hintCloseButtonText: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});