import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, Platform, TouchableOpacity } from 'react-native';
// import { Icon } from "react-native-vector-icons";
import { Avatar } from 'react-native-elements';
import { Icon } from 'react-native-elements';
import axios from "axios";

import { ImageBackground, storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class PersonalMain extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
    };
  }

  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      if(!checkAuthorize()){
        this.props.navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      }
    });
  }

  logoutButton() {
    console.log(axios.defaults.headers.common.Authorization)
    axios
      .get('/auth/logout/')
      .then(response => {
        axios.defaults.headers.common.Authorization = null
        this.props.navigation.reset({
          index: 0,
          routes: [{ name: 'Login' }],
        });
      })
      .catch(error =>  console.log(error));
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
          <View>
            <TouchableOpacity style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title} onPress={() => this.props.navigation.navigate("PersonalInfo")}>Thông tin cá nhân</Text>
            </TouchableOpacity>
            <View style={styles.lineView}></View>
            <TouchableOpacity style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title} onPress={() => this.props.navigation.navigate("UpdatePass")}>Thay đổi mật khẩu</Text>
            </TouchableOpacity>
            <View style={styles.lineView}></View>
            <TouchableOpacity style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title} onPress={() => this.props.navigation.navigate("OrderList")}>Quản lý đơn hàng</Text>
            </TouchableOpacity>
            <View style={styles.lineView}></View>
            <TouchableOpacity style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title} onPress={() => this.props.navigation.navigate("Guide")}>Hướng dẫn chung</Text>
            </TouchableOpacity>
            <View style={styles.lineView}></View>
            <TouchableOpacity style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title} onPress={() => this.logoutButton()}>Đăng xuất</Text>
            </TouchableOpacity>
            <View style={styles.lineView}></View>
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
  title: {
    alignItems: 'flex-start',
    marginTop: 20,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },
  lineView: {
    borderBottomColor: '#f1f1f1',
    borderBottomWidth: 2,
    marginTop: 15,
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
});

export default PersonalMain;
