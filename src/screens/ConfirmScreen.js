import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';

class ConfirmScreen extends React.Component {

  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',//next screen.
    };
  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={{marginTop: 20}}>
            <View style={styles.lineStyle}></View>
            <View style={styles.section}>
              <View style={{flex: 1, alignItems: 'center'}}>
                <View style={[styles.stepOne, styles.step ]}>
                  <Text style={styles.stepNumber}>1</Text>
                </View>
                <Text style={styles.paragraphStep}>Thông tin</Text>
              </View>
              <View style={{flex: 2, alignItems: 'center'}}>
                <View style={[styles.stepTwo, styles.step ]}>
                  <Text style={styles.stepNumber}>2</Text>
                </View>
                <Text style={styles.paragraphStep}>Hình thức thanh toán</Text>
              </View>
              <View style={{flex: 1, alignItems: 'center'}}>
                <View style={[styles.stepThree, styles.step ]}>
                  <Text style={styles.stepNumber}>3</Text>
                </View>
                <Text style={styles.paragraphStep}>Xác nhận</Text>
              </View>
            </View>
            <View style={styles.lineView}></View>
            <View style={{flexDirection: 'column', alignItems: 'center', backgroundColor: '#f1f1f1'}}>
              <Image source={require("../assets/logoIcons.jpg")} style={styles.logo} />
              <Text style={styles.title}>Chúng tôi đã nhận được thông tin của bạn</Text>
              <Text style = {styles.buttonHotline}> Mọi thắc mắc xin liên hệ số: 024.62632093</Text>
              <View style={styles.buyBook}>
                <TouchableOpacity
                  style = {styles.buttonContinue}
                  onPress={() =>
                  this.props.navigation.navigate('GuidePayment')}>
                  <Text style={styles.buttonText}>Hướng dẫn thanh toán</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style = {styles.buttonContinue}
                  onPress={() =>
                  this.props.navigation.navigate('Home')}>
                  <Text style={styles.buttonText}>Tiếp tục mua hàng</Text>
                </TouchableOpacity>
              </View>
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
    backgroundColor: '#f1f1f1'
  },
  section: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: -36,
    marginBottom: 20,
    marginLeft: 10,
    marginRight: 10
  },
  title: {
    alignItems: 'flex-start',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    width: "80%"
  },
  paragraph: {
    color: '#1a73e8',
    fontSize: 13,
    padding: 10,
    marginLeft: 30,
    marginBottom: 6
  },
  paragraphStep: {
    color: '#4b4f56',
    fontSize: 13,
  },
  step: {
    justifyContent: 'center',
    alignItems: 'center',
    height: 30,
    width: 30,
    marginTop: 20,
    marginBottom: 5,
    borderRadius: 50,
    borderColor: '#df0101',
    borderWidth: 1
  },
  stepOne: {
    backgroundColor: '#df0101',
  },
  stepTwo: {
    backgroundColor: '#df0101'
  },
  stepThree: {
    backgroundColor: '#df0101'
  },
  stepNumber: {
    color: '#fff',
    fontWeight: 'bold'
  },
  lineStyle: {
    borderBottomColor: '#df0101',
    borderBottomWidth: 2,
    marginTop: 30,
    textAlign: 'center',
    marginLeft: 40,
    marginRight: 40
  },
  lineView: {
    borderBottomColor: '#f1f1f1',
    borderBottomWidth: 2,
    marginTop: 15,
  },
  buttonHotline: {
    width: '95%',
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    fontWeight: 'bold',
    textAlign:'center',
    paddingLeft : 10,
    paddingRight : 10,
    fontSize: 16,
  },
  buyBook: {
    marginTop: 5,
    alignItems: 'center',
  },
  buttonContinue: {
    marginTop:20,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'red',
    borderRadius:10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    fontWeight: 'bold',
    color:'#fff',
    textAlign:'center',
    paddingLeft : 10,
    paddingRight : 10,
    fontSize: 16,
  },
  logo: {
    marginTop: 20,
    width: 140,
    height: 140,
    borderRadius: 40
  },
});

export default ConfirmScreen;
