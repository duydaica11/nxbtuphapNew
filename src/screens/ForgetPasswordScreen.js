import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, TextInput, TouchableOpacity, KeyboardAvoidingView, Alert, Platform } from 'react-native';
//import {MultipleChoice} from 'react-native-multiple-choice-picker';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Avatar } from 'react-native-elements';
import { Icon } from 'react-native-elements';
import axios from "axios";
import GLOBAL from '../../global.js'

import { ImageBackground, storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class ForgetPasswordScreen extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      email: '',
      text: '',
      isTokenOk: false,
      newpassword: '',
      newpassword2: '',
      token: '',
      isDisable: false
    };
  }

  confirmEmail() {
    let { email } = this.state
    const payload = { email: email }
    this.setState({ isDisable: true })
    // console.log(email)
    axios
      .post('password_reset/', payload)
      .then((response) => {
        if (response.data.status == "OK") {
          this.setState({ isTokenOk: true })
        } else {
          Alert.alert("Email của bạn không tồn tại trong hệ thống!")
        }
      }).catch(error => {
        console.log(error)
        console.log(error.response)
        if (error.response.status == 400) {
          Alert.alert("Email của bạn không tồn tại!")
        }
        this.setState({ isDisable: false })
      })
  }

  confirmPassword() {
    let { email, newpassword, newpassword2, token } = this.state

    let isError = false

    if (!token) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng nhập token");
      isError = true
    } else if (!newpassword) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền mật khẩu mới");
      isError = true
    } else if (!newpassword2) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền nhập lại mật khẩu mới");
      isError = true
    } else if (newpassword != newpassword2) {
      Alert.alert("Thiếu thông tin", "Mật khẩu mới và nhập lại mật khẩu mới không giống nhau");
      isError = true
    }

    if (!isError) {
      const payload = { token: token, password: newpassword }
      // console.log(email)
      axios
        .post('password_reset/confirm/', payload)
        .then((response) => {
          if (response.data.status == "OK") {
            Alert.alert("Mật khẩu của quý khách thay đổi thành công!")
            this.props.navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          } else if (response.data.password) {
            Alert.alert("Mật khẩu của bạn chưa đủ mạnh!")
          } else {
            Alert.alert("Token của bạn không đúng!")
          }
        }).catch(error => {
          console.log(error)
          if (error.response.status == 404) {
            Alert.alert("Token của bạn không đúng!")
          } else if (error.response.status == 400) {
            Alert.alert("Mật khẩu của bạn chưa đủ mạnh!")
          }
        })
    }
  }

  render() {
    let { isTokenOk, newpassword, newpassword2, isDisable } = this.state
    let mainBody = <View></View>
    if (isTokenOk) {
      mainBody = <View>
        <View style={styles.searchSection}>
          <Ionicons style={styles.searchIcon} name="person-outline" size={20} color='#bdbdbd' />
          <TextInput
            style={styles.input}
            placeholder="Nhập token theo email"
            autoCompleteType='token'
            onChangeText={(token) => { this.setState({ token }) }}
            underlineColorAndroid="transparent"
            value={this.state.token}
          />
        </View>
        <View style={styles.searchSection}>
          <Ionicons style={styles.searchIcon} name="lock-closed-outline" size={20} color='#bdbdbd' />
          <TextInput
            style={styles.input}
            placeholder="Mật khẩu mới"
            autoCompleteType='password'
            secureTextEntry={true}
            onChangeText={(newpassword) => { this.setState({ newpassword }) }}
            value={this.state.newpassword}
            underlineColorAndroid="transparent"
          />
          {/*<Ionicons name="eye-outline" size={25} color='#bdbdbd'/>*/}
        </View>
        <View style={styles.searchSection}>
          <Ionicons style={styles.searchIcon} name="lock-closed-outline" size={20} color='#bdbdbd' />
          <TextInput
            style={styles.input}
            placeholder="Nhập lại mật khẩu mới"
            secureTextEntry={true}
            autoCompleteType='password'
            onChangeText={(newpassword2) => { this.setState({ newpassword2 }) }}
            value={this.state.newpassword2}
            underlineColorAndroid="transparent"
          />
        </View>
        <View style={styles.buyBook}>
          <TouchableOpacity
            style={styles.buttonContinue}
            onPress={() => this.confirmPassword()}
          >
            <Text style={styles.buttonText} >Xác nhận</Text>
          </TouchableOpacity>
        </View>
      </View>
    } else {
      mainBody = <View>
        <View style={styles.searchSection}>
          <Ionicons style={styles.searchIcon} name="person-outline" size={20} color='#bdbdbd' />
          <TextInput
            style={styles.input}
            placeholder="Nhập emaill của bạn"
            autoCompleteType='email'
            onChangeText={(email) => { this.setState({ email }) }}
            underlineColorAndroid="transparent"
            value={this.state.email}
          />
        </View>
        <View style={styles.buyBook}>
          <TouchableOpacity
            style={styles.buttonContinue}
            onPress={() => this.confirmEmail()}
            disabled={isDisable}
          >
            <Text style={styles.buttonText} >Xác nhận</Text>
          </TouchableOpacity>
        </View>
      </View>
    }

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
              <Text style={styles.title}>Quên mật khẩu</Text>
            </View>
            {mainBody}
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
  textLine: {
    color: '#df0101',
    alignItems: 'center'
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

export default ForgetPasswordScreen;
