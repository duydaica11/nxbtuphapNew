import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import axios from "axios";
import GLOBAL from '../../global.js'
class AddressScreen extends React.Component {

  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      fullname: '',//next screen.
    };
  }

  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      if (GLOBAL.auth) {
        let user = GLOBAL.auth.user
        this.setState({
          fullname: user.full_name,
          phonenumber: user.phone_number,
          city: user.city,
          district: user.district,
          addressnumber: user.address
        })
      }
    });
  }

  processPayment = () => {
    let { fullname, phonenumber, city, district, addressnumber } = this.state

    let isError = false
    if (!fullname) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền họ tên");
      isError = true
    } else if (!phonenumber) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền số điện thoại");
      isError = true
    } else if (!city) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền thành phố");
      isError = true
    } else if (!district) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền quận huyện");
      isError = true
      // } else if(!phuongxa) {
      //   Alert.alert("Thiếu thông tin","Xin quý khách vui lòng điền phường xã");
      //   isError = true
    } else if (!addressnumber) {
      Alert.alert("Thiếu thông tin", "Xin quý khách vui lòng điền địa chỉ cụ thể");
      isError = true
    }

    if (!isError) {
      // update user
      const userId = GLOBAL.auth.user.id
      if (userId) {
        const payload = {
          full_name: fullname,
          phone_number: phonenumber,
          city: city,
          district: district,
          address: addressnumber
        }
        axios
          .patch(`/user/${userId}/`, payload)
          .then(response => {
            GLOBAL.auth.user = response.data
          }).catch(error => console.log(error));
      }

      // switch payment screen
      this.props.navigation.navigate('Payment', {
        fullname: fullname,
        phonenumber,
        city,
        district,
        addressnumber,
        discountcode: this.props.route.params.discountcode,
        totalprice: this.props.route.params.totalprice
      })
    }

  }

  render() {
    return (
      <SafeAreaView style={styles.container}>
        <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', }} behavior={Platform.OS === "ios" ? "padding" : "height"} enabled keyboardVerticalOffset={100}>
          <ScrollView>
            <View style={styles.containerMain}>
              <View style={styles.lineStyle}></View>
              <View style={styles.section}>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={[styles.stepOne, styles.step]}>
                    <Text style={styles.stepNumber}>1</Text>
                  </View>
                  <Text style={styles.paragraphStep}>Thông tin</Text>
                </View>
                <View style={{ flex: 2, alignItems: 'center' }}>
                  <View style={[styles.stepTwo, styles.step]}>
                    <Text style={styles.stepNumber}>2</Text>
                  </View>
                  <Text style={styles.paragraphStep}>Hình thức thanh toán</Text>
                </View>
                <View style={{ flex: 1, alignItems: 'center' }}>
                  <View style={[styles.stepThree, styles.step]}>
                    <Text style={styles.stepNumber}>3</Text>
                  </View>
                  <Text style={styles.paragraphStep}>Xác nhận</Text>
                </View>
              </View>
              <View>
                <Text style={[styles.title]}>ĐỊA CHỈ GIAO HÀNG</Text>
              </View>
              <View>
                <Text style={styles.paragraph}>Họ và tên</Text>
                <TextInput style={styles.perInput}
                  value={this.state.fullname}
                  onChangeText={fullname => this.setState({ fullname })}
                  autoCompleteType='name'
                  placeholder='Họ và tên ...' />
              </View>
              <View>
                <Text style={styles.paragraph}>Điện thoại</Text>
                <TextInput style={styles.perInput}
                  value={this.state.phonenumber}
                  onChangeText={phonenumber => this.setState({ phonenumber })}
                  autoCompleteType='tel' placeholder='Điện thoại ...' />
              </View>
              <View>
                <Text style={styles.paragraph}>Tỉnh thành</Text>
                <TextInput style={styles.perInput}
                  value={this.state.city}
                  onChangeText={city => this.setState({ city })}
                  autoCompleteType='name' placeholder='Hà Nội' />
              </View>
              <View>
                <Text style={styles.paragraph}>Quận huyện</Text>
                <TextInput style={styles.perInput}
                  value={this.state.district}
                  onChangeText={district => this.setState({ district })}
                  autoCompleteType='name' placeholder='Thanh Xuân' />
              </View>
              <View>
                <Text style={styles.paragraph}>Địa chỉ cụ thể</Text>
                <TextInput style={styles.perInput}
                  value={this.state.addressnumber}
                  onChangeText={addressnumber => this.setState({ addressnumber })}
                  autoCompleteType='name' placeholder='Số nhà, tên toà nhà, tên đường, khu vực' />
              </View>
              <View style={styles.continue}>
                <TouchableOpacity
                  style={styles.buttonContinue}
                  onPress={() => this.processPayment()} >
                  <Text style={styles.buttonText}>Tiếp tục</Text>
                </TouchableOpacity>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  containerMain: {
    marginLeft: 10,
    marginTop: 20,
    marginRight: 10
  },
  section: {
    justifyContent: 'space-between',
    flexDirection: 'row',
    marginTop: -36,
    marginBottom: 20
  },
  title: {
    marginBottom: 0,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    marginBottom: 30
  },
  paragraph: {
    color: '#1a73e8',
    fontSize: 13,
    fontWeight: 'bold',
    paddingLeft: 5,
    marginBottom: 6
  },
  paragraphStep: {
    color: '#4b4f56',
    fontSize: 13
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
    backgroundColor: '#a4a4a4'
  },
  stepThree: {
    backgroundColor: '#a4a4a4'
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
    marginLeft: 30,
    marginRight: 30
  },
  continue: {
    marginTop: 20,
    alignItems: 'center',
    flexDirection: 'column',
  },
  buttonContinue: {
    width: '100%',
    marginTop: -5,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    height: 20,
    color: '#fff',
    fontWeight: 'bold',
    textAlign: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 16,
  },
});

export default AddressScreen;
