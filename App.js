import React, { Component } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  Image,
  TouchableOpacity,
  Text,
} from 'react-native';
import { Header } from 'react-native-elements';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import * as Speech from 'expo-speech';
export default class App extends Component {
  constructor() {
    super();
    this.state = {
      text: '',
    };
  }
  speak = () => {
    Speech.speak(this.state.text);
  };
  render() {
    return (
      <SafeAreaProvider>
        <View>
          <Header
            backgroundColor={'rgb(96, 96, 96)'}
            centerComponent={{
              text: 'Speech Converter',
              style: { color: 'white', fontSize: 23 },
            }}
          />

          <Image style={styles.img} source={require('./assets/img.png')} />

          <Text
            style={{
              fontFamily: 'arial',
              fontSize: 15,
              color: 'rgb(150, 147, 145)',
              alignSelf: 'center',
              marginBottom: 10,
            }}>
            Enter word in the box below
          </Text>
          <TextInput
            placeholder="Enter Text"
            onChangeText={(text) => {
              this.setState({ text: text });
            }}
            style={styles.inputBox}
          />

          <TouchableOpacity
            onPress={() => {
              this.speak();
            }}
            style={styles.button}>
            Convert
          </TouchableOpacity>
        </View>
      </SafeAreaProvider>
    );
  }
}

const styles = StyleSheet.create({
  inputBox: {
    alignSelf: 'center',
    borderWidth: 3,
    textAlign: 'center',
    width: 200,
    height: 30,
    fontSize: 17,
    textShadowColor: 'pink',
    textShadowRadius: 30,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: 'rgb(150, 147, 180)',
    borderTopColor: 'rgb(114, 112, 111)',
    borderBottomColor: 'rgb(114, 112, 111)',
    fontFamily: 'Bahnschrift SemiBold',
  },
  img: {
    alignSelf: 'center',
    width: 250,
    height: 250,
    marginBottom: 30,
  },

  button: {
    paddingTop: 14,
    alignSelf: 'center',
    marginTop: 90,
    backgroundColor: 'rgb(114, 112, 111)',
    color: 'white',
    padding: 10,
    fontSize: 20,
    borderRadius: 10,
    width: 150,
    height: 50,
    justifyContent: 'ceneter',
    textAlign: 'center',
  },
});
