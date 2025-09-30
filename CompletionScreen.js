import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// ✅ SoundManager import
import { playTapSound } from "./SoundManager";
// ✅ Firebase helper import
import { saveSequenceGameScore } from "./firebase/firebasehelper";

export default function CompletionScreen({ route, navigation }) {
  const { sequence, score, total, timeUp, timeLeft = 0 } = route.params;

  const handleNextPress = async () => {
    playTapSound();
    
    try {
      // Calculate time spent (60 seconds - timeLeft)
      const timeSpent = 60 - timeLeft;
      
      // Prepare data for Firebase
      const sequenceData = {
        levelName: sequence.name,
        score: score,
        total: total,
        timeSpent: timeSpent,
        timeUp: timeUp,
        percentage: Math.round((score / total) * 100)
      };

      // Save to Firebase
      await saveSequenceGameScore(sequenceData);
      
      // Navigate to Level screen
      navigation.navigate("Level");
      
    } catch (error) {
      console.error("Error saving game data:", error);
      // Still navigate even if save fails
      navigation.navigate("Level");
    }
  };

  const handleReplayPress = () => {
    playTapSound();
    navigation.navigate("Game", { sequence });
  };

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
        <View style={styles.content}>
          <View style={styles.congratsBox}>
            <LinearGradient
              colors={["#628cc6ff", "#dd75e1ee"]}
              style={styles.gradientBox}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <Ionicons name="trophy" size={40} color="#FFF" style={styles.trophyIcon} />
              <Text style={styles.title}>
                {timeUp ? "Time's Up! ⏰" : "Congratulations! 🎉🎉"}
              </Text>
              <Text style={styles.subtitle}>
                You scored {score} out of {total}
              </Text>
              <Text style={styles.percentage}>
                Success Rate: {Math.round((score / total) * 100)}%
              </Text>
              {timeUp && (
                <Text style={styles.timeUpText}>
                  Don't worry! Try again to improve your score.
                </Text>
              )}
              
              <View style={styles.buttonContainer}>
                <TouchableOpacity 
                  style={[styles.btn, styles.nextBtn]} 
                  onPress={handleNextPress}
                >
                  <Ionicons name="arrow-forward" size={20} color="#FFF" />
                  <Text style={styles.btnText}>Next</Text>
                </TouchableOpacity>

                <TouchableOpacity 
                  style={[styles.btn, styles.replayBtn]} 
                  onPress={handleReplayPress}
                >
                  <Ionicons name="refresh" size={20} color="#FFF" />
                  <Text style={styles.btnText}>Replay</Text>
                </TouchableOpacity>
              </View>
            </LinearGradient>
          </View>
        </View>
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
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  congratsBox: {
    width: '90%',
    borderRadius: 55,
    overflow: 'hidden',
    elevation: 29,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
  },
  gradientBox: {
    padding: 30,
    alignItems: 'center',
  },
  trophyIcon: {
    marginBottom: 15,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FFF",
    marginBottom: 5,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  subtitle: {
    fontSize: 18,
    color: "#FFF",
    marginBottom: 10,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  percentage: {
    fontSize: 16,
    color: "#FFD700",
    marginBottom: 15,
    textAlign: "center",
    fontWeight: "bold",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  timeUpText: {
    fontSize: 14,
    color: "rgba(255,255,255,0.8)",
    textAlign: "center",
    marginBottom: 15,
    fontStyle: 'italic',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginHorizontal: 5,
    marginTop: 20,
    flex: 1,
  },
  nextBtn: {
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  replayBtn: {
    backgroundColor: "rgba(255, 193, 7, 0.7)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.5)",
  },
  btnText: {
    color: "#fff",
    textAlign: "center",
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 8,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});