import React from 'react';
import { ImageBackground, SafeAreaView, StyleSheet, View, Text, ScrollView, Button, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import axios from "axios";
import GLOBAL from '../../global.js'

import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class ForwardedScreen extends React.Component {

  constructor(props) {
    super(props);
  }

  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      console.log("something have good")
    });
  }

  render() {
    return (
      <SafeAreaView>
        <Text>Screen forwarding</Text>
      </SafeAreaView>
    );
  }
}


export default ForwardedScreen;
