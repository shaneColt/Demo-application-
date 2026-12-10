

import { StyleSheet } from 'react-native';

// Lime green accent colour, used throughout the app
const LIME = '#A3E635';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  appTitle: {
    fontSize: 34,
    fontWeight: 'bold',
    color: LIME,
  },
  heading: {
    fontSize: 18,
    color: '#FFFFFF',
    marginBottom: 20,
  },
  card: {
    backgroundColor: '#1C1C1E',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  workoutName: {
    color: LIME,
    fontSize: 14,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  exerciseName: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  inputRow: {
    flexDirection: 'row',
    gap: 12,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    color: '#BBBBBB',
    marginBottom: 6,
  },
  input: {
    backgroundColor: '#2A2A2D',
    color: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    fontSize: 18,
    marginBottom: 16,
  },
  logButton: {
    backgroundColor: LIME,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  logButtonText: {
    color: '#0F0F0F',
    fontSize: 16,
    fontWeight: 'bold',
  },
  error: {
    color: '#FF6B6B',
    marginTop: 12,
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  emptyText: {
    color: '#777777',
    marginBottom: 12,
  },
  setRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#2A2A2D',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
  },
  setText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  removeButton: {
    borderWidth: 1,
    borderColor: '#FF6B6B',
    borderRadius: 8,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  removeButtonText: {
    color: '#FF6B6B',
    fontSize: 13,
  },
  volumeBox: {
    borderTopWidth: 1,
    borderTopColor: '#333333',
    marginTop: 8,
    paddingTop: 14,
  },
  volumeLabel: {
    color: '#BBBBBB',
  },
  volumeValue: {
    color: LIME,
    fontSize: 28,
    fontWeight: 'bold',
  },
  resetButton: {
    borderWidth: 2,
    borderColor: LIME,
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  resetButtonText: {
    color: LIME,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
