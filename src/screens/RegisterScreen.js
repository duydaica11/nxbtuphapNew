import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, TextInput, TouchableOpacity, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Avatar } from 'react-native-elements';
import { Icon } from 'react-native-elements';
import axios from "axios";
import GLOBAL from '../../global.js'

import { ImageBackground, storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class RegisterScreen extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
      newpassword2: '',
      newpassword: ''
    };
  }

  confirmButtonRegist() {
    let { username, newpassword, newpassword2 } = this.state
    console.log(username)
    let format = /[ `!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/;
    let isError = false
    if (!username) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền mật khẩu hiện tại");
      isError = true
    } else if (!newpassword) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền mật khẩu mới");
      isError = true
    } else if (format.test(username)) {
      Alert.alert("Thông tin không hợp lệ", "Tên tài khoản không được có ký tự đặc biệt");
      isError = true
    } else if (username.length < 6) {
      Alert.alert("Thông tin không hợp lệ", "Tên tài khoản không được ít hơn 6 kí tự");
      isError = true
    } else if (newpassword.length < 6) {
      Alert.alert("Thông tin không hợp lệ", "Mật khẩu không được ít hơn 6 kí tự");
      isError = true
    } else if (!newpassword2) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền nhập lại mật khẩu mới");
      isError = true
    } else if (newpassword != newpassword2) {
      Alert.alert("Thiếu thông tin", "Mật khẩu mới và nhập lại mật khẩu mới không giống nhau");
      isError = true
    }

    if (!isError) {

      const payload = { username: username, password: newpassword }
      axios
        .post(`/auth/register/`, payload)
        .then(response => {
          Alert.alert("Đăng ký tài khoản", "Tài khoản của quý khách hàng đã được đăng ký thành công!");
          const { token, user } = response.data;

          // We set the returned token as the default authorization header
          axios.defaults.headers.common.Authorization = `Token ${token}`;

          GLOBAL.auth = {
            isAuth: true,
            user: user
          }

          this.props.navigation.reset({
            index: 0,
            routes: [{ name: 'AccountDetail' }],
          });
        })
        .catch(error => {
          if (error.response.data.detail) {
            console.log(error.response.data.detail)
            Alert.alert("Tài khoản đã tồn tại", "Tài khoản của quý khách đã tồn tại!");
          } else {
            console.log(error)
          }
        });
    }
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.textTitle}>
            <Image
              style={stylesGlobal.coverbackgroundWithInside}
              source={require("../assets/profile-menu.jpg")}
            />
          </View>
          <View style={{ marginLeft: 20, marginRight: 20 }}>
            <View style={{ flexDirection: 'column', alignItems: 'center' }}>
              <Text style={styles.title}>ĐĂNG KÝ TÀI KHOẢN MỚI</Text>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="person-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                placeholder="Tên đăng nhập"
                autoCompleteType='password'
                value={this.state.username}
                onChangeText={(text) => this.setState({ username: text })}
                underlineColorAndroid="transparent"
              />
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="lock-closed-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                placeholder="Mật khẩu"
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
                placeholder="Nhập lại mật khẩu"
                secureTextEntry={true}
                autoCompleteType='password'
                onChangeText={(newpassword2) => { this.setState({ newpassword2 }) }}
                value={this.state.newpassword2}
                underlineColorAndroid="transparent"
              />
              {/*<Ionicons name="eye-outline" size={25} color='#bdbdbd'/>*/}
            </View>
            <View style={styles.buyBook}>
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => {
                  this.props.navigation.goBack()
                }}>
                <Text style={styles.buttonText} >HUỶ</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.buttonStyle}
                onPress={() => this.confirmButtonRegist()}>
                <Text style={styles.buttonText} >ĐĂNG KÝ</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  buttonStyle: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    width: "100%",
    borderColor: '#fff',
    flex: 2,
    margin: 20
  },
  title: {
    alignItems: 'flex-start',
    marginTop: 20,
    marginBottom: 20,
    //marginBottom: 10,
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
    flexDirection: 'row',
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
    // marginTop: 10,
    // marginBottom: 10,
    marginTop: 5,
    marginBottom: 5,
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

export default RegisterScreen;
