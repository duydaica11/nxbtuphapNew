import React from 'react';
import { ImageBackground, SafeAreaView, StyleSheet, View, Text, ScrollView, Button, TextInput, Image, TouchableOpacity, Alert } from 'react-native';
import axios from "axios";
import GLOBAL from '../../global.js'

import { storeData, storeDataWithKey, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class PersonalScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      username: '',
      password: '',
      firstName: '',
      lastName: ''
    };
  }

  onUsernameChange(text) {
    this.setState({ username: text });
  }

  onPasswordChange(text) {
    this.setState({ password: text });
  }

  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      if (checkAuthorize()) {
        this.props.navigation.reset({
          index: 0,
          routes: [{ name: 'AccountDetail' }],
        });
      }
    });
  }

  handleRequest() {
    // console.log("abc")
    const endpoint = 'login';
    const { username, password } = this.state;
    if (username != null && username != "" && password != null && password != "") {
      const payload = { username: this.state.username, password: this.state.password }
      axios
        .post(`/auth/${endpoint}/`, payload)
        .then(response => {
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

          // Navigate to the home screen
          // Actions.main();
        })
        .catch(error => {
          Alert.alert(
            "Lỗi đăng nhập",
            "Tài khoản và mật khẩu không đúng",
            [
              { text: "OK" }
            ],
            { cancelable: false }
          );
        });
    } else {
      Alert.alert(
        "Lỗi đăng nhập",
        "Tài khoản và mật khẩu không được để trống",
        [
          { text: "OK" }
        ],
        { cancelable: false }
      );
    }
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={{ flexDirection: 'column' }}>
            <View style={styles.textTitle}>
              <Image
                style={stylesGlobal.coverbackgroundWithInside}
                source={require("../assets/profile-menu.jpg")}
              />
            </View>
            <View style={{ marginLeft: 50, marginTop: 20, marginRight: 50 }}>
              <View>
                <Text style={styles.paragraph}>Tên đăng nhập</Text>
                <TextInput style={styles.perInput} placeholder='Tên đăng nhập ...' onChangeText={text => this.onUsernameChange(text)} />
              </View>
              <View>
                <Text style={styles.paragraph}>Mật khẩu</Text>
                <TextInput style={styles.perInput} secureTextEntry={true} placeholder='Mật khẩu ...' onChangeText={text => this.onPasswordChange(text)} />
              </View>
              <View style={{ width: "100%", alignItems: "center" }}>
                <View style={styles.login}>
                  <TouchableOpacity
                    style={styles.buttonStyle}
                    onPress={() => this.handleRequest()}>
                    <Text style={styles.buttonText}>ĐĂNG NHẬP</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.loginLogout}>
                <TouchableOpacity
                  style={styles.firstButtonStyle}
                  onPress={() => this.props.navigation.navigate('Register')}>
                  <Text style={styles.paragraph}>Đăng ký</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.normalStyle}
                  onPress={() => this.props.navigation.navigate('ForgetPassword')}>
                  <Text style={styles.paragraph}>Quên mật khẩu</Text>
                </TouchableOpacity>
              </View>
              {/*<View style={{alignItems: 'center'}}>
                <Text style={styles.paragraph}>Hoặc đăng nhập bằng</Text>
              </View>
              <View style={styles.loginLogout}>
                <TouchableOpacity
                  style = {styles.facebookStyle}
                  onPress={() => this.props.navigation.navigate('Card')}>
                    <Text style={styles.buttonText}>Facebook</Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style = {styles.googleStyle}
                    onPress={() => this.props.navigation.navigate('Card')}>
                      <Text style={styles.buttonText}>Google +</Text>
                </TouchableOpacity>
              </View>*/}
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
    backgroundColor: '#fff'
  },
  paragraph: {
    color: '#1a73e8',
    fontSize: 13,
    fontWeight: 'bold',
    paddingLeft: 5,
    marginBottom: 6,
    textAlign: 'center'
  },
  paragraphHotline: {
    color: '#1a73e8',
    fontSize: 18,
    fontWeight: 'bold',
    paddingLeft: 5,
    marginBottom: 6
  },
  logo: {
    height: 100,
    width: 100,
    marginTop: 10,
    borderRadius: 20,
  },
  newText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
    paddingBottom: 24,
    marginTop: 10
  },
  perInput: {
    marginBottom: 20,
    height: 40,
    borderColor: '#f1f1f1',
    borderWidth: 1,
    borderRadius: 9,
    backgroundColor: '#f1f1f1',
    color: '#65676b',
    paddingLeft: 20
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
  loginLogout: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    paddingRight: 5,
    marginTop: 25,
    marginBottom: 25
  },
  hotline: {
    alignItems: 'center',
    marginTop: 50,
    marginBottom: 15
  },
  login: {
    width: 140,
    alignItems: 'center',
    flexDirection: 'row'
  },
  buttonStyle: {
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    width: "100%",
    borderColor: '#fff'
  },
  facebookStyle: {
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: 'blue',
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: 'blue',
    flex: 1,
    marginRight: 10
  },
  googleStyle: {
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#df0101',
    flex: 1,
    marginLeft: 10
  },
  firstButtonStyle: {
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
    borderRightWidth: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#df0101',
    flex: 1
  },
  normalStyle: {
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
    borderWidth: 1,
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#fff',
    flex: 1
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    paddingLeft: 10,
    paddingRight: 10
  }
});

export default PersonalScreen;
