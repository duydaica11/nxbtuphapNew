import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, TextInput, TouchableOpacity } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { Avatar } from 'react-native-elements';
import axios from "axios";

import { ImageBackground, storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');

class AccountInfoScreen extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
      text: '',
    };
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.textTitle}>
            <Image
              style={stylesGlobal.coverbackgroundWithInside}
              source={require("../assets/bg-color.jpg")}
            />
            <Image source={require("../assets/logoIcons.jpg")} style={styles.logo} />
            <Text style={styles.newText}>QUANG VINH</Text>
          </View>
          <View style={{marginLeft: 20, marginRight: 20}}>
            <View style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title}>BẢO VỆ TÀI KHOẢN</Text>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="lock-closed-outline" size={20} color='#bdbdbd' />
              <TextInput
                style={styles.input}
                placeholder="********"
                autoCompleteType='password'
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
            {/* <Ionicons style={styles.searchIcon} name="calendar-number-outline" size={20} color='#bdbdbd' /> */}
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="phone-portrait-outline" size={20} color='#bdbdbd'/>
              <TextInput
                style={styles.input}
                placeholder="Số điện thoại"
                autoCompleteType='cc-number'
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="mail-outline" size={20} color='#bdbdbd'/>
              <TextInput
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Địa chỉ email"
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="person-outline" size={20} color='#bdbdbd'/>
              <TextInput
                style={styles.input}
                autoCompleteType='street-address'
                placeholder="Cập nhật thông tin cá nhân"
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
          </View>
          <View style={{marginLeft: 20, marginRight: 20}}>
            <View style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title}>KẾT NỐI TÀI KHOẢN</Text>
            </View>
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="logo-facebook" size={20} color='#0095ff'/>
              <TextInput
                style={styles.input}
                placeholder="Kết nối với Facebook"
                autoCompleteType='name'
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
            {/* <Icon style={styles.searchIcon} name="calendar-number-outline" size={20} color='#bdbdbd' /> */}
            <View style={styles.searchSection}>
              <Ionicons style={styles.searchIcon} name="logo-google" size={20} color='#ea4335'/>
              <TextInput
                style={styles.input}
                placeholder="Kết nối với Google"
                autoCompleteType='cc-exp-year'
                onChangeText={(searchString) => {this.setState({searchString})}}
                underlineColorAndroid="transparent"
              />
              <Ionicons name="chevron-forward-outline" size={25} color='#0095ff'/>
            </View>
            <View style={styles.buyBook}>
              <TouchableOpacity
                style = {styles.buttonContinue}>
                <Text style={styles.buttonText} >CẬP NHẬT</Text>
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
    height: 160,
    width: "100%",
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
    backgroundColor:'#0095ff',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    color:'#fff',
    textAlign:'center',
    paddingLeft : 10,
    paddingRight : 10,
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

export default AccountInfoScreen;
