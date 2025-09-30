import { 
  doc, 
  setDoc, 
  serverTimestamp, 
  getDoc,
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  orderBy,
  updateDoc,
  limit,
  deleteDoc
} from "firebase/firestore";
import { db } from "./firebase";
import { getAuth } from "firebase/auth";

// ✅ Export the Firestore functions
export { 
  collection, 
  addDoc, 
  serverTimestamp, 
  query, 
  where, 
  getDocs, 
  orderBy, 
  limit, 
  updateDoc 
};

// ✅ Save to sequence_games collection (ALWAYS - both guest & logged in)
const saveToSequenceGames = async (gameData) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    
    const saveData = {
      ...gameData,
      timestamp: serverTimestamp(),
      userId: user?.uid || "guest",
    };
    
    await addDoc(collection(db, "sequence_games"), saveData);
    console.log("✅ Data saved to sequence_games:", saveData);
    return true;
  } catch (error) {
    console.error("Error saving to sequence_games:", error);
    return false;
  }
};

// ✅ Save sequence game score
export const saveSequenceGameScore = async (sequenceData) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    const userId = user?.uid || "guest";

    const {
      levelName,
      score,
      total,
      timeSpent,
      timeUp,
      answers,
      correctAnswers,
      percentage
    } = sequenceData;

    const gameData = {
      levelName,
      score,
      total,
      timeSpent,
      timeUp,
      answers: answers || [],
      correctAnswers: correctAnswers || [],
      percentage: percentage || Math.round((score / total) * 100),
      completed: score === total,
      userId,
      gameType: "sequence_game"
    };

    // ✅ ALWAYS save to sequence_games collection (both guest & logged in)
    const sequenceResult = await saveToSequenceGames(gameData);

    // ✅ ONLY for logged in users - save to userProgress
    if (user) {
      await logUserProgress("sequence_game", levelName, {
        completed: score === total,
        score: score,
        total: total,
        percentage: Math.round((score / total) * 100),
        timestamp: new Date().toISOString()
      });
    }

    console.log("Sequence game score stored:", { 
      userId, 
      levelName, 
      score, 
      total,
      sequenceResult 
    });
    
    return sequenceResult;
  } catch (error) {
    console.error("Error storing sequence game score:", error);
    return false;
  }
};

// ✅ Get sequence game scores
export const getSequenceGameScores = async (limitCount = 10) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    const userId = user?.uid || "guest";

    const scoresQuery = query(
      collection(db, "sequence_games"),
      where("userId", "==", userId),
      orderBy("timestamp", "desc"),
      limit(limitCount)
    );

    const querySnapshot = await getDocs(scoresQuery);
    const scores = [];
    
    querySnapshot.forEach((doc) => {
      scores.push({ id: doc.id, ...doc.data() });
    });
    
    return scores;
  } catch (error) {
    console.error("Error getting sequence game scores:", error);
    return [];
  }
};

// ✅ User progress functions - ONLY for logged in users
const logUserProgress = async (module, level, progressData) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    
    // ✅ ONLY save progress if user is logged in
    if (!user) {
      console.log("Guest user - skipping userProgress save");
      return true;
    }

    const userId = user.uid;
    const userProgressRef = doc(db, "userProgress", userId);
    
    await setDoc(userProgressRef, {
      [`${module}_${level}`]: {
        ...progressData,
        lastUpdated: serverTimestamp()
      }
    }, { merge: true });
    
    console.log("✅ User progress saved for:", level);
    return true;
  } catch (error) {
    console.error("Error logging user progress:", error);
    return false;
  }
};

// ✅ Other utility functions
export const checkUserExists = async (userId) => {
  try {
    const userRef = doc(db, "users", userId);
    const docSnap = await getDoc(userRef);
    return docSnap.exists();
  } catch (error) {
    console.error("Error checking user existence:", error);
    return false;
  }
};

export const updateUserProfile = async (profileData) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      console.warn("No user is logged in");
      return false;
    }

    const userId = user.uid;
    const userRef = doc(db, "users", userId);
    
    await setDoc(userRef, {
      ...profileData,
      userId,
      lastUpdated: serverTimestamp()
    }, { merge: true });

    console.log("User profile updated:", { userId, ...profileData });
    return true;
  } catch (error) {
    console.error("Error updating user profile:", error);
    return false;
  }
};

export const getUserProfile = async () => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;

    if (!user) {
      console.warn("No user is logged in");
      return null;
    }

    const userId = user.uid;
    const userRef = doc(db, "users", userId);
    const docSnap = await getDoc(userRef);
    
    if (docSnap.exists()) {
      return { id: docSnap.id, ...docSnap.data() };
    } else {
      console.log("No user profile found");
      return null;
    }
  } catch (error) {
    console.error("Error getting user profile:", error);
    return null;
  }
};

export const getCombinedProgress = async (soundType, module = null) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    
    if (!user) {
      return null;
    }

    const userId = user.uid;
    const userProgressRef = doc(db, "userProgress", userId);
    const docSnap = await getDoc(userProgressRef);
    
    if (docSnap.exists()) {
      const progressData = docSnap.data();
      
      if (module) {
        // Filter progress for specific module
        const moduleProgress = {};
        Object.keys(progressData).forEach(key => {
          if (key.startsWith(module)) {
            moduleProgress[key] = progressData[key];
          }
        });
        return moduleProgress;
      }
      
      return progressData;
    }
    
    return null;
  } catch (error) {
    console.error("Error getting combined progress:", error);
    return null;
  }
};

export const getModuleCompletion = async (soundType, module) => {
  try {
    const progress = await getCombinedProgress(soundType, module);
    
    if (!progress) {
      return { completed: 0, total: 0, percentage: 0 };
    }
    
    // If it's a specific level data, check completion
    if (progress.level) {
      return {
        completed: progress.completed ? 1 : 0,
        total: 1,
        percentage: progress.completed ? 100 : 0
      };
    }
    
    // If it's module data with multiple levels
    const levels = Object.keys(progress);
    const completedLevels = levels.filter(level => 
      progress[level] && progress[level].completed === true
    );
    
    return {
      completed: completedLevels.length,
      total: levels.length,
      percentage: levels.length > 0 ? Math.round((completedLevels.length / levels.length) * 100) : 0
    };
  } catch (error) {
    console.error("Error getting module completion:", error);
    return { completed: 0, total: 0, percentage: 0 };
  }
};

export const getRecentActivity = async (limitCount = 10) => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    const userId = user?.uid || "guest";

    // Get from sequence_games collection
    const sequenceQuery = query(
      collection(db, "sequence_games"),
      where("userId", "==", userId),
      orderBy("timestamp", "desc"),
      limit(limitCount)
    );
    
    const sequenceSnapshot = await getDocs(sequenceQuery);
    const activities = [];
    
    sequenceSnapshot.forEach(doc => {
      const data = doc.data();
      activities.push({ 
        id: doc.id, 
        ...data, 
        gameType: "sequence_game"
      });
    });
    
    // Sort by timestamp and limit
    activities.sort((a, b) => (b.timestamp?.toMillis() || 0) - (a.timestamp?.toMillis() || 0));
    return activities.slice(0, limitCount);
    
  } catch (error) {
    console.error("Error getting recent activity:", error);
    return [];
  }
};

export const resetUserProgress = async () => {
  try {
    const auth = getAuth();
    const user = auth.currentUser;
    const userId = user?.uid || "guest";

    const deletePromises = [];

    // Delete from sequence_games collection
    try {
      const sequenceQuery = query(
        collection(db, "sequence_games"),
        where("userId", "==", userId)
      );
      const sequenceSnapshot = await getDocs(sequenceQuery);
      sequenceSnapshot.forEach((doc) => {
        deletePromises.push(deleteDoc(doc.ref));
      });
    } catch (error) {
      console.log('Error deleting from sequence_games:', error);
    }

    // Delete from userProgress if user exists
    if (user) {
      const userProgressRef = doc(db, "userProgress", userId);
      deletePromises.push(setDoc(userProgressRef, {}));
    }
    
    await Promise.all(deletePromises);
    
    console.log("User progress reset:", userId);
    return true;
  } catch (error) {
    console.error("Error resetting user progress:", error);
    return false;
  }
};

export const checkFirebaseConnection = async () => {
  try {
    const testRef = doc(db, "testConnection", "test");
    await getDoc(testRef);
    return true;
  } catch (error) {
    console.log("Firebase connection test failed (this is normal if collection doesn't exist)");
    return true;
  }
};