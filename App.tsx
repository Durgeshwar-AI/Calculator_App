import {
  StyleSheet,
  useColorScheme,
  StatusBar,
  View,
  Pressable,
} from 'react-native';
import React, { useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Text } from 'react-native';
import Mexp from 'math-expression-evaluator';

const App = () => {
  const theme = useColorScheme();
  const isDarkMode = theme === 'dark';
  const [input, setInput] = useState('');

  const showResult = () => {
    try {
      const mexp = new Mexp();
      const result = mexp.eval(input);
      setInput(result.toString());
    } catch (error) {
      setInput('Error');
    }
  };

  const removeLast = () => {
    if (input.length > 0) {
      setInput(input.slice(0, -1));
    }
  };

  return (
    <SafeAreaProvider
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#000' : '#fff' },
      ]}
    >
      <StatusBar
        barStyle={isDarkMode ? 'light-content' : 'dark-content'}
        backgroundColor={isDarkMode ? '#000' : '#fff'}
      />
      <View style={styles.container}>
        <Text style={styles.heading}>Calculator</Text>
        <View style={styles.box}>
          <View style={styles.screen}>
            <Text style={styles.screenText}>{input}</Text>
          </View>
          <View style={styles.row}>
            <View style={styles.col}>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput('')}
              >
                <Text style={styles.buttonText}>C</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '(')}
              >
                <Text style={styles.buttonText}>(</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + ')')}
              >
                <Text style={styles.buttonText}>)</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => removeLast()}
              >
                <Text style={styles.buttonText}>{'<-'}</Text>
              </Pressable>
            </View>
            <View style={styles.col}>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '7')}
              >
                <Text style={styles.buttonText}>7</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '8')}
              >
                <Text style={styles.buttonText}>8</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '9')}
              >
                <Text style={styles.buttonText}>9</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '/')}
              >
                <Text style={styles.buttonText}>/</Text>
              </Pressable>
            </View>
            <View style={styles.col}>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '4')}
              >
                <Text style={styles.buttonText}>4</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '5')}
              >
                <Text style={styles.buttonText}>5</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '6')}
              >
                <Text style={styles.buttonText}>6</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '*')}
              >
                <Text style={styles.buttonText}>*</Text>
              </Pressable>
            </View>
            <View style={styles.col}>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '1')}
              >
                <Text style={styles.buttonText}>1</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '2')}
              >
                <Text style={styles.buttonText}>2</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '3')}
              >
                <Text style={styles.buttonText}>3</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '-')}
              >
                <Text style={styles.buttonText}>-</Text>
              </Pressable>
            </View>
            <View style={styles.col}>
              <Pressable
                style={[styles.button]}
                onPress={() => setInput(input + '0')}
              >
                <Text style={styles.buttonText}>0</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '.')}
              >
                <Text style={[styles.buttonText, { fontSize: 40 }]}>.</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => {
                  showResult();
                }}
              >
                <Text style={styles.buttonText}>=</Text>
              </Pressable>
              <Pressable
                style={({ pressed }: any) => [
                  styles.button,
                  pressed && {
                    transform: [{ scale: 0.9 }],
                    backgroundColor: 'darkblue',
                  },
                ]}
                onPress={() => setInput(input + '+')}
              >
                <Text style={[styles.buttonText]}>+</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </View>
    </SafeAreaProvider>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 'auto',
    alignItems: 'center',
    width: '100%',
    gap: 10,
  },
  heading: {
    color: 'red',
    padding: 20,
    paddingTop: 50,
    fontSize: 20,
  },
  box: {
    borderWidth: 4,
    borderColor: 'red',
    width: '80%',
    height: '60%',
    borderRadius: 15,
  },
  screen: {
    width: '95%',
    borderWidth: 4,
    borderRadius: 15,
    borderColor: '#b97b1fff',
    height: '18%',
    marginHorizontal: 'auto',
    marginVertical: 10,
    backgroundColor: 'yellow',
    padding: 10,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  screenText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  col: {
    padding: 7,
    flex: 1,
    justifyContent: 'space-around',
    flexDirection: 'row',
    gap: 10,
  },
  row: {
    flex: 1,
    justifyContent: 'space-between',
  },
  button: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'red',
    borderRadius: 15,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 15,
  },
});
