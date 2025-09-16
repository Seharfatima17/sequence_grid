import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ImageBackground,
  Dimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";

// ✅ Import SoundManager
import { playTapSound } from "./SoundManager";

const { width, height } = Dimensions.get("window");

const sequences = [
  { 
    name: "Days of the Week", 
    data: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    icon: "📅",
    difficulty: "Easy",
    color: "#E91E63"
  },
  { 
    name: "Months of the Year", 
    data: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    icon: "📆",
    difficulty: "Medium",
    color: "#3F51B5"
  },
  { 
    name: "Alphabet Sequence", 
    data: ["A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M"],
    icon: "🔤",
    difficulty: "Easy",
    color: "#9C27B0"
  },
  { 
    name: "Number Sequence", 
    data: ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    icon: "🔢",
    difficulty: "Medium",
    color: "#2196F3"
  },
  { 
    name: "Rainbow Colors", 
    data: ["Red", "Orange", "Yellow", "Green", "Blue", "Indigo", "Violet"],
    icon: "🌈",
    difficulty: "Medium",
    color: "#FF5722"
  },
  { 
    name: "Solar System", 
    data: ["Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune"],
    icon: "🪐",
    difficulty: "Hard",
    color: "#673AB7"
  },
  { 
    name: "Seasons", 
    data: ["Spring", "Summer", "Autumn", "Winter"],
    icon: "🍂",
    difficulty: "Easy",
    color: "#4CAF50"
  },
  { 
    name: "Shapes", 
    data: ["Circle", "Square", "Triangle", "Rectangle", "Pentagon", "Hexagon", "Octagon"],
    icon: "🔷",
    difficulty: "Medium",
    color: "#FF9800"
  },
  { 
    name: "Fruits", 
    data: ["Apple", "Banana", "Cherry", "Date", "Elderberry", "Fig", "Grape"],
    icon: "🍎",
    difficulty: "Easy",
    color: "#F44336"
  },
  { 
    name: "Animals", 
    data: ["Ant", "Bear", "Cat", "Dog", "Elephant", "Fox", "Giraffe", "Hippo"],
    icon: "🐾",
    difficulty: "Medium",
    color: "#795548"
  },
  { 
    name: "Math Operations", 
    data: ["Addition", "Subtraction", "Multiplication", "Division", "Square Root", "Percentage"],
    icon: "➕",
    difficulty: "Medium",
    color: "#00BCD4"
  },
];

export default function LevelScreen({ navigation }) {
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
          <TouchableOpacity 
            style={styles.backButton}
            onPress={() => {
              playTapSound(); // ✅ Play sound
              navigation.navigate("Home");
            }}
          >
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>Choose a Sequence</Text>
          <View style={styles.placeholder} />
        </View>

        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
        >
          {sequences.map((seq, i) => (
            <TouchableOpacity
              key={i}
              style={[styles.card, { borderLeftColor: seq.color }]}
              onPress={() => {
                playTapSound(); // ✅ Play sound
                navigation.navigate("Game", { sequence: seq });
              }}
              activeOpacity={0.8}
            >
              <View style={styles.cardHeader}>
                <View style={[styles.iconContainer, { backgroundColor: seq.color + "20" }]}>
                  <Text style={styles.iconText}>{seq.icon}</Text>
                </View>
                <View style={[styles.difficultyBadge, { borderColor: seq.color }]}>
                  <Text style={[styles.difficultyText, { color: seq.color }]}>
                    {seq.difficulty}
                  </Text>
                </View>
              </View>
              
              <Text style={styles.cardTitle}>{seq.name}</Text>
              
              <View style={styles.itemsPreview}>
                {seq.data.slice(0, 4).map((item, idx) => (
                  <View key={idx} style={styles.itemPill}>
                    <Text style={styles.itemText}>{item}</Text>
                  </View>
                ))}
                {seq.data.length > 4 && (
                  <View style={styles.moreItems}>
                    <Text style={styles.moreText}>+{seq.data.length - 4} more</Text>
                  </View>
                )}
              </View>
              
              <LinearGradient
                colors={["#B39DDB", "#7986CB"]}
                style={styles.playButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Text style={styles.playButtonText}>PLAY NOW</Text>
                <Text style={styles.playIcon}>▶</Text>
              </LinearGradient>
            </TouchableOpacity>
          ))}
        </ScrollView>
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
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
  backButtonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "bold",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    textShadowColor: "rgba(0,0,0,0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },
  placeholder: {
    width: 40,
  },
  scrollContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 10,
  },
  card: {
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    borderLeftWidth: 5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  iconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  iconText: {
    fontSize: 24,
  },
  difficultyBadge: {
    backgroundColor: "rgba(255,255,255,0.7)",
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 12,
    borderWidth: 1,
  },
  difficultyText: {
    fontSize: 12,
    fontWeight: "bold",
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#37474F",
    marginBottom: 15,
  },
  itemsPreview: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginBottom: 20,
  },
  itemPill: {
    backgroundColor: "rgba(103, 58, 183, 0.1)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 19,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: "rgba(103, 58, 183, 0.2)",
  },
  itemText: {
    color: "#5E35B1",
    fontSize: 12,
    fontWeight: "500",
  },
  moreItems: {
    backgroundColor: "rgba(233, 30, 99, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "rgba(233, 30, 99, 0.2)",
  },
  moreText: {
    color: "#D81B60",
    fontSize: 12,
    fontWeight: "500",
  },
  playButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 25,
    marginTop: 5,
  },
  playButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  playIcon: {
    color: "#fff",
    marginLeft: 8,
    fontSize: 16,
  },
});
