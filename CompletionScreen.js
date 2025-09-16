import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

// ✅ SoundManager import
import { playTapSound } from "./SoundManager";

export default function CompletionScreen({ route, navigation }) {
  const { sequence } = route.params;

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
              <Text style={styles.title}>Congratulations! 🎉🎉</Text>
              <Text style={styles.subtitle}>You Score {sequence.data.length} out of {sequence.data.length} </Text>
              
              <View style={styles.buttonContainer}>
                {/* ✅ Next Button with Tap Sound */}
                <TouchableOpacity 
                  style={[styles.btn, styles.nextBtn]} 
                  onPress={() => {
                    playTapSound();
                    navigation.navigate("Level");
                  }}
                >
                  <Ionicons name="arrow-forward" size={20} color="#FFF" />
                  <Text style={styles.btnText}>Next</Text>
                </TouchableOpacity>

                {/* ✅ Replay Button with Tap Sound */}
                <TouchableOpacity 
                  style={[styles.btn, styles.replayBtn]} 
                  onPress={() => {
                    playTapSound();
                    navigation.navigate("Game", { sequence });
                  }}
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
    marginBottom: 20,
    textAlign: "center",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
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
