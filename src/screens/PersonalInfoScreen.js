import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, TextInput, TouchableOpacity, KeyboardAvoidingView, Platform } from 'react-native';
//import {MultipleChoice} from 'react-native-multiple-choice-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Avatar } from 'react-native-elements';
import { Icon } from 'react-native-elements';
import axios from "axios";
import GLOBAL from '../../global.js'

import { ImageBackground, storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class PersonalInfoScreen extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
      text: '',
    };
  }

  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      console.log(GLOBAL.auth)
      if (GLOBAL.auth) {
        let user = GLOBAL.auth.user
        this.setState({
          name: user.full_name,
          phonenumber: user.phone_number,
          email: user.email,
          city: user.city,
          district: user.district,
          addressText: user.address
        })
      }
    });
  }

  handlePhoneInputChange(text) {
    if (/^\d+$/.test(text)) {
      this.setState({
        phonenumber: text
      });
    }
  }

  updateButton() {
    let { name, phonenumber, email, city, district, addressText } = this.state

    const userId = GLOBAL.auth.user.id
    if (userId) {
      const payload = {
        full_name: name,
        phone_number: phonenumber,
        email: email,
        city: city,
        district: district,
        address: addressText
      }
      axios
        .patch(`/user/${userId}/`, payload)
        .then(response => {
          GLOBAL.auth.user = response.data
        }).catch(error => console.log(error));
    }
  }

  render() {
    return (
      <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', }} behavior={Platform.OS === "ios" ? "padding" : "height"} enabled keyboardVerticalOffset={100}>
        <ScrollView>
          <View style={styles.textTitle}>
            <Image
              style={stylesGlobal.coverbackgroundWithInside}
              source={require("../assets/profile-menu.jpg")}
            />
          </View>
          <View style={{ marginLeft: 20, marginRight: 20 }}>
            <View style={{ flexDirection: 'column', alignItems: 'center' }}>
              <Text style={styles.title}>THÔNG TIN CÁ NHÂN</Text>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="person-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                placeholder="Nhập tên của bạn"
                autoCompleteType='name'
                onChangeText={(name) => { this.setState({ name }) }}
                underlineColorAndroid="transparent"
                value={this.state.name}
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="call-outline" size={20} color='#bdbdbd' />
              <TextInput
                keyboardType='numeric'
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Điện thoại"
                onChangeText={(phonenumber) => { this.setState({ phonenumber }) }}
                underlineColorAndroid="transparent"
                value={this.state.phonenumber}
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="mail-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                autoCompleteType='email'
                placeholder="Nhập email của bạn"
                onChangeText={(email) => { this.setState({ email }) }}
                underlineColorAndroid="transparent"
                value={this.state.email}
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="location-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Tỉnh thành"
                onChangeText={(city) => { this.setState({ city }) }}
                underlineColorAndroid="transparent"
                value={this.state.city}
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="location-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Quận huyện"
                onChangeText={(district) => { this.setState({ district }) }}
                underlineColorAndroid="transparent"
                value={this.state.district}
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="location-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Địa chỉ cụ thể"
                onChangeText={(addressText) => { this.setState({ addressText }) }}
                underlineColorAndroid="transparent"
                value={this.state.addressText}
              />
            </View>
            <View style={styles.buyBook}>
              <TouchableOpacity
                style={styles.buttonContinue}
                onPress={() => this.updateButton()}
              >
                <Text style={styles.buttonText} >CẬP NHẬT</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    alignItems: 'flex-start',
    marginTop: 20,
    marginBottom: 10,
    fontSize: 18,
    color: '#333',
  },
  paragraph: {
    color: '#333',
    fontSize: 13,
    paddingLeft: 5,
    marginBottom: 10,
    marginTop: 10
  },
  logo: {
    height: 100,
    width: 100,
    marginTop: 10,
    borderRadius: 20,
  },
  newText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingBottom: 24,
    marginTop: 10
  },
  textTitle: {
    height: 180,
    width: "100%",
    alignItems: 'center',
    borderColor: "#fab300",
    borderTopWidth: 1
  },
  buyBook: {
    marginTop: 10,
    alignItems: 'center',
    flexDirection: 'column',
  },
  buttonContinue: {
    width: '100%',
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#0095ff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 16,
  },
  searchSection: {
    flex: 1,
    padding: 2,
    marginTop: 10,
    marginBottom: 10,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    borderColor: '#bdbdbd',
    borderWidth: 1,
    borderRadius: 9,
  },
  searchIcon: {
    padding: 5,
    borderRightColor: '#bdbdbd',
    borderRightWidth: 0.5,
    marginRight: 10
  },
  input: {
    flex: 1,
    paddingTop: 5,
    paddingRight: 10,
    paddingBottom: 5,
    paddingLeft: 0,
    color: '#424242',
  },
});

export default PersonalInfoScreen;
