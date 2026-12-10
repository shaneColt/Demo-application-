

import { useState } from 'react';
import {
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Keyboard,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { styles } from './styles';

export default function App() {
  // State: the values the screen needs to remember
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState('');
  const [sets, setSets] = useState([]);
  const [error, setError] = useState('');

  // Adds commas and rounds to 1 decimal place 
  function formatNumber(value) {
    const rounded = Math.round(value * 10) / 10;
    return rounded.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }

  
  function logSet() {
    //  Check that both boxes are filled in
    if (weight.trim() === '' || reps.trim() === '') {
      setError('Please enter both the weight and the reps.');
      return;
    }

    const weightNumber = Number(weight);
    const repsNumber = Number(reps);

   
    if (isNaN(weightNumber) || weightNumber <= 0) {
      setError('Weight must be a number greater than 0 kg.');
      return;
    }

    if (!Number.isInteger(repsNumber) || repsNumber <= 0) {
      setError('Reps must be a whole number greater than 0.');
      return;
    }

    //  Add the new set to the end of the list
    const newSet = {
      id: Date.now().toString(),
      weight: weightNumber,
      reps: repsNumber,
    };
    setSets([...sets, newSet]);

    
    setWeight('');
    setReps('');
    setError('');
    Keyboard.dismiss();
  }

  function removeSet(id) {
    setSets(sets.filter((set) => set.id !== id));
  }

  
  function resetWorkout() {
    setSets([]);
    setWeight('');
    setReps('');
    setError('');
  }
  
  const totalVolume = sets.reduce((total, set) => total + set.weight * set.reps, 0);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <StatusBar style="light" />

      <Text style={styles.appTitle}>FitTrack</Text>
      <Text style={styles.heading}>Today's Workout</Text>

      {/* Workout and exercise card */}
      <View style={styles.card}>
        <Text style={styles.workoutName}>Push Day</Text>
        <Text style={styles.exerciseName}>Bench Press</Text>

        <View style={styles.inputRow}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Weight (kg)</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 60"
              placeholderTextColor="#777"
              keyboardType="decimal-pad"
              value={weight}
              onChangeText={setWeight}
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Reps</Text>
            <TextInput
              style={styles.input}
              placeholder="e.g. 10"
              placeholderTextColor="#777"
              keyboardType="number-pad"
              value={reps}
              onChangeText={setReps}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.logButton} onPress={logSet}>
          <Text style={styles.logButtonText}>Log Set</Text>
        </TouchableOpacity>

        {error !== '' && <Text style={styles.error}>{error}</Text>}
      </View>

      {/* Completed sets card */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Completed Sets</Text>

        {sets.length === 0 && (
          <Text style={styles.emptyText}>No sets logged yet.</Text>
        )}

        {sets.map((set, index) => (
          <View key={set.id} style={styles.setRow}>
            <Text style={styles.setText}>
              Set {index + 1}: {formatNumber(set.weight)} kg × {set.reps} reps
            </Text>
            <TouchableOpacity style={styles.removeButton} onPress={() => removeSet(set.id)}>
              <Text style={styles.removeButtonText}>Remove</Text>
            </TouchableOpacity>
          </View>
        ))}

        <View style={styles.volumeBox}>
          <Text style={styles.volumeLabel}>Total Training Volume</Text>
          <Text style={styles.volumeValue}>{formatNumber(totalVolume)} kg</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.resetButton} onPress={resetWorkout}>
        <Text style={styles.resetButtonText}>Reset Workout</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
