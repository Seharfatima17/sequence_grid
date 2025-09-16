import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground, Dimensions, Modal, ScrollView } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from '@expo/vector-icons';

// ✅ SoundManager import
import { playTapSound } from "./SoundManager";

const { width, height } = Dimensions.get('window');

export default function HomeScreen({ navigation }) {
  const [helpVisible, setHelpVisible] = useState(false);

  return (
    <LinearGradient
      colors={["#ad83d5e2", "#9b627ef3", "#85cfe7e9"]}
      style={styles.container}
    >
      <ImageBackground
        source={{ uri: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80" }}
        style={styles.imageBackground}
        imageStyle={{ opacity: 0.15 }}
      >
        <View style={styles.innerContainer}>
          {/* Game Title with Icon */}
          <View style={styles.titleContainer}>
            <View style={styles.iconContainer}>
              <Text style={styles.icon}>🧩</Text>
            </View>
            <Text style={styles.title}>Sequence Grid</Text>
            <Text style={styles.subtitle}>Challenge Your Memory</Text>
          </View>

          {/* Play Button */}
          <TouchableOpacity
            style={styles.playBtn}
            activeOpacity={0.9}
            onPress={() => {
              playTapSound(); // ✅ Tap sound
              navigation.navigate("Level");
            }}
          >
            <LinearGradient
              colors={["#9c97a0a6", "#bdbabfff", "#9c97a0a6"]}
              style={styles.btnGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.playBtnText}>▶ PLAY NOW</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* Secondary Buttons */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.secondaryBtn, { backgroundColor: "#849addff" }]}
              activeOpacity={0.8}
              onPress={() => {
                playTapSound(); // ✅ Tap sound
                setHelpVisible(true);
              }}
            >
              <Ionicons name="help-circle" size={20} color="#FFF" style={styles.btnIcon} />
              <Text style={styles.secondaryBtnText}>Help</Text>
            </TouchableOpacity>
          </View>

          {/* Game Features */}
          <View style={styles.featuresContainer}>
            <Text style={styles.featuresTitle}>Features</Text>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🎯</Text>
              <Text style={styles.featureText}>Multiple difficulty levels</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>🌟</Text>
              <Text style={styles.featureText}>Earn stars for perfect rounds</Text>
            </View>
            <View style={styles.featureItem}>
              <Text style={styles.featureIcon}>⚡</Text>
              <Text style={styles.featureText}>Fast-paced challenges</Text>
            </View>
          </View>
        </View>

        {/* Help Modal */}
        <Modal
          animationType="slide"
          transparent={true}
          visible={helpVisible}
          onRequestClose={() => setHelpVisible(false)}
        >
          <View style={styles.modalOverlay}>
            <View style={styles.modalContainer}>
              <LinearGradient
                colors={["#314f69e7", "#939aa1ff", "#5d85a8e7"]}
                style={styles.modalGradient}
              >
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>How to Play</Text>
                  <TouchableOpacity
                    onPress={() => {
                      playTapSound(); // ✅ Tap sound
                      setHelpVisible(false);
                    }}
                  >
                    <Ionicons name="close" size={28} color="#FFF" />
                  </TouchableOpacity>
                </View>

                <ScrollView style={styles.modalContent}>
                  <View style={styles.helpSection}>
                    <Text style={styles.helpSectionTitle}>Game Objective</Text>
                    <Text style={styles.helpText}>
                      Arrange the numbers or items in the correct sequence order. Memorize the pattern and recreate it by dragging items to their correct positions.
                    </Text>
                  </View>

                  <View style={styles.helpSection}>
                    <Text style={styles.helpSectionTitle}>Step-by-Step Guide</Text>
                    <View style={styles.stepContainer}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepText}>1</Text>
                      </View>
                      <Text style={styles.stepDescription}>Study the sequence shown at the beginning of each level</Text>
                    </View>

                    <View style={styles.stepContainer}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepText}>2</Text>
                      </View>
                      <Text style={styles.stepDescription}>Tap on an option from the bottom to select it</Text>
                    </View>

                    <View style={styles.stepContainer}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepText}>3</Text>
                      </View>
                      <Text style={styles.stepDescription}>Tap on the correct slot to place your selected item</Text>
                    </View>

                    <View style={styles.stepContainer}>
                      <View style={styles.stepNumber}>
                        <Text style={styles.stepText}>4</Text>
                      </View>
                      <Text style={styles.stepDescription}>Complete the sequence correctly to advance to the next level</Text>
                    </View>
                  </View>

                  <View style={styles.helpSection}>
                    <Text style={styles.helpSectionTitle}>Tips & Strategies</Text>
                    <View style={styles.tipItem}>
                      <Ionicons name="bulb" size={20} color="#FFD700" />
                      <Text style={styles.tipText}>Focus on remembering patterns rather than individual items</Text>
                    </View>
                    <View style={styles.tipItem}>
                      <Ionicons name="bulb" size={20} color="#FFD700" />
                      <Text style={styles.tipText}>Use the audio feature to help memorize sequences</Text>
                    </View>
                    <View style={styles.tipItem}>
                      <Ionicons name="bulb" size={20} color="#FFD700" />
                      <Text style={styles.tipText}>Start with easier levels to build your memory skills</Text>
                    </View>
                  </View>
                </ScrollView>

                <TouchableOpacity 
                  style={styles.modalButton}
                  onPress={() => {
                    playTapSound(); // ✅ Tap sound
                    setHelpVisible(false);
                  }}
                >
                  <Text style={styles.modalButtonText}>GOT IT!</Text>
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
  container: { flex: 1 },
  imageBackground: { flex: 1, resizeMode: "cover" },
  innerContainer: {
    flex: 1,
    justifyContent: "space-around",
    alignItems: "center",
    paddingVertical: 40,
  },
  titleContainer: { alignItems: "center", marginBottom: 20 },
  iconContainer: {
    backgroundColor: "rgba(255,255,255,0.15)",
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },
  icon: { fontSize: 50 },
  title: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.5)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 5,
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    color: "rgba(255,255,255,0.9)",
    textShadowColor: "rgba(0,0,0,0.3)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  playBtn: {
    width: width * 0.7,
    borderRadius: 30,
    overflow: "hidden",
    marginVertical: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 10,
  },
  btnGradient: {
    paddingVertical: 18,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  playBtnText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    width: width * 0.8,
    marginBottom: 30,
  },
  secondaryBtn: {
    flexDirection: "row",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 20,
    width: "48%",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  btnIcon: { marginRight: 8 },
  secondaryBtnText: { color: "#fff", fontSize: 16, fontWeight: "600" },
  featuresContainer: {
    backgroundColor: "rgba(179, 175, 175, 0.3)",
    padding: 20,
    borderRadius: 15,
    width: width * 0.85,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
  },
  featuresTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
  },
  featureItem: {
    flexDirection: "row",
    alignItems: "center",
    marginVertical: 8,
    paddingHorizontal: 10,
  },
  featureIcon: { fontSize: 20, marginRight: 15, width: 30, textAlign: "center" },
  featureText: { color: "rgba(255,255,255,0.9)", fontSize: 16, flex: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modalContainer: {
    width: '90%',
    maxHeight: '80%',
    borderRadius: 20,
    overflow: 'hidden',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  modalGradient: { padding: 20 },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFF',
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  modalContent: { maxHeight: '70%', marginBottom: 20 },
  modalButton: {
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  modalButtonText: { color: '#FFF', fontSize: 16, fontWeight: 'bold' },
  helpSection: { marginBottom: 25 },
  helpSectionTitle: {
    color: '#FFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  helpText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 10,
  },
  stepContainer: { flexDirection: 'row', alignItems: 'center', marginBottom: 15 },
  stepNumber: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255,255,255,0.3)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  stepText: { color: '#FFF', fontWeight: 'bold' },
  stepDescription: { flex: 1, color: 'rgba(255,255,255,0.9)', fontSize: 16 },
  tipItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  tipText: {
    flex: 1,
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    marginLeft: 10,
  },
});
