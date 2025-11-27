import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, TextInput, TouchableOpacity, Alert } from 'react-native';
import { Icon } from 'react-native-elements';
import GLOBAL from '../../global.js'
import axios from "axios";
import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from 'react-native-simple-radio-button';
import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize, clearBookData } from "../utility/common";

class PayScreen extends React.Component {

  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
      value3Index: 0
    };
  }

  confirmPaymentButton() {
    let { fullname, phonenumber, addressnumber, city, district, phuongxa, note, order_items } = this.props.route.params
    const userId = GLOBAL.auth.user.id
    if (userId) {

      readData().then((booksInCart) => {
        let order_items_payload = order_items
        const order = {
          full_name: fullname,
          phone_number: phonenumber,
          city: city,
          district: district,
          address: addressnumber,
          note: "",
          userId: userId,
          total_price: this.props.route.params.totalprice,
          discount_code: this.props.route.params.discountcode
        }

        order_items = []

        Object.entries(booksInCart).map(([key, value]) => {
          order_items.push({
            bookId: key,
            note: "",
            quantity: value
          })
        })

        const payload = {
          is_order_book: true,
          order: order,
          order_items: order_items
        }

        axios
          .post(`/order/`, payload)
          .then(response => {
            console.log(response.data)
            if (response.data.order_datas) {
              // Clear data
              clearBookData().then(() => {
                this.props.navigation.navigate('Confirm')
              })
            } else {
              Alert.alert("Có lỗi xảy ra");
            }
          }).catch(error => console.log(error));
      })
    }

  }

  render() {

    const radio_props = [
      { label: 'Thanh toán chuyển khoản:', value: 0, shortguide: '- Chuyển khoản bằng tiền mặt.' },
      { label: 'Thanh toán bằng hình thức COD', value: 1, shortguide: '- Nhà xuất bản Tư pháp sẽ nhận tiền của Quý khách và chuyển hàng thông qua dịch vụ chuyển phát COD nhanh chóng và thuận tiện' },
      { label: 'Thanh toán bằng hình thức trực tiếp', value: 2, shortguide: '- Nhà xuất bản Tư pháp sẽ liên hệ với Quý khách để trao đổi phương thức thanh toán và vận chuyển cụ thể' }
    ];

    const radioArea = <RadioForm
      initial={0}
      formHorizontal={false}
      wrapStyle={styles.radioStyle}
      selectedButtonColor={'#df0101'}
      buttonColor={'black'}
      labelStyle={{ fontSize: 13 }}
      buttonSize={18}
    >
      {/* To create radio buttons, loop through your array of options */}
      {
        radio_props.map((obj, i) => (
          <RadioButton labelHorizontal={true} key={i} wrapStyle={{ marginRight: 10, padding: 10 }}>
            {/*  You can set RadioButtonLabel before RadioButtonInput */}
            <View style={{ width: '100%' }}>
              <View style={{ flexDirection: 'row', padding: 5, marginBottom: -20 }}>
                <RadioButtonInput
                  obj={obj}
                  index={i}
                  isSelected={this.state.value3Index === i}
                  onPress={(value) => { this.setState({ value3Index: i }) }}
                  borderWidth={1}
                  buttonInnerColor={'#df0101'}
                  buttonOuterColor={this.state.value3Index === i ? '#df0101' : '#df0101'}
                  buttonSize={16}
                  buttonOuterSize={23}
                  buttonStyle={{}}
                />
                <RadioButtonLabel
                  obj={obj}
                  index={i}
                  labelHorizontal={true}
                  onPress={(value) => { this.setState({ value3Index: i }) }}
                  labelStyle={[styles.titleRadio]}
                  labelWrapStyle={{}}
                />
              </View>
              <View style={{ flexDirection: 'row', padding: 5, marginTop: 20, width: '100%' }}>
                <View style={styles.infoPayment}>
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.para]}>{obj.shortguide}</Text>
                  </View>
                </View>
              </View>
            </View>

          </RadioButton>
        ))
      }
    </RadioForm>

    const paymentInformation = <View style={styles.containerMain}>
      <View>
        <Text style={[styles.title]}>THÔNG TIN CHUYỂN KHOẢN</Text>
      </View>
      <View>
        <View style={{ flexDirection: 'row', padding: 5, marginTop: 20 }}>
          <View style={styles.infoPayment}>
            <View style={{ flex: 1 }}>
              <Text style={[styles.para]}>Người nhận tiền:</Text>
            </View>
            <View style={{ flex: 1.6 }}>
              <Text style={styles.paragraph}>Hoàng Thùy Dương</Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', padding: 5 }}>
          <View style={styles.infoPayment}>
            <View style={{ flex: 1 }}>
              <Text style={styles.para}>Số TK:</Text>
            </View>
            <View style={{ flex: 1.6 }}>
              <Text style={styles.paragraph}>12310001131315</Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', padding: 5 }}>
          <View style={styles.infoPayment}>
            <View style={{ flex: 1 }}>
              <Text style={styles.para}>Tại:</Text>
            </View>
            <View style={{ flex: 1.6 }}>
              <Text style={styles.paragraph}>Ngân hàng TMCP Đầu từ và phát triển Việt Nam (BIDV), chi nhánh Hà Nội.</Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', padding: 5 }}>
          <View style={styles.infoPayment}>
            <View style={{ flex: 1 }}>
              <Text style={styles.para}>Số ĐT:</Text>
            </View>
            <View style={{ flex: 1.6 }}>
              <Text style={styles.paragraph}>024.62632093</Text>
            </View>
          </View>
        </View>
        <View style={{ flexDirection: 'row', padding: 5 }}>
          <View style={styles.infoPayment}>
            <View style={{ flex: 1 }}>
              <Text style={styles.para}>Mobile:</Text>
            </View>
            <View style={{ flex: 1.6 }}>
              <Text style={styles.paragraph}>0918063757</Text>
            </View>
          </View>
        </View>
      </View>
    </View>

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={{ marginTop: 20 }}>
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
            <View style={styles.lineView}></View>
            <View style={styles.containerMain}>
              <View>
                <Text style={[styles.title]}>THÔNG TIN KHÁCH HÀNG</Text>
              </View>
              <View style={{ flexDirection: 'row', marginTop: 5 }}>
                <Text style={styles.paragraphinformation}>{this.props.route.params.fullname} - {this.props.route.params.phonenumber}</Text>
              </View>
              <View style={{ flexDirection: 'row' }}>
                <Text style={styles.paragraphinformation}>{this.props.route.params.addressnumber}, {this.props.route.params.district}, {this.props.route.params.city}</Text>
                {/* <Text style={styles.paragraphinformation}>{this.props.route.params.addressnumber}, {this.props.route.params.city}, {this.props.route.params.district}, {this.props.route.params.phuongxa}</Text> */}
              </View>
            </View>
            <View style={styles.lineView}></View>
            <View style={styles.containerMain}>
              <View>
                <Text style={[styles.title]}>HÌNH THỨC THANH TOÁN</Text>
              </View>
              <View>
                {radioArea}
              </View>
            </View>
            <View style={styles.lineView}></View>
            {this.state.value3Index === 0 ? paymentInformation : <View></View>}
            <View style={styles.continue}>
              <TouchableOpacity
                style={styles.buttonContinue}
                onPress={() => this.confirmPaymentButton()}>
                <Text style={styles.buttonText}>Tiếp tục</Text>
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
    backgroundColor: '#fff'
  },
  containerMain: {
    marginLeft: 10,
    marginRight: 10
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
    marginBottom: 0,
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
    marginTop: 20
  },
  titleRadio: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#333',
  },
  para: {
    color: '#333',
    fontSize: 13,
  },
  paragraph: {
    color: '#1a73e8',
    fontSize: 13,
  },
  paragraphinformation: {
    color: '#1a73e8',
    fontSize: 14,
    marginLeft: 10
  },
  paragraphStep: {
    color: '#4b4f56',
    fontSize: 14,
  },
  perInput: {
    marginBottom: 20,
    height: 40,
    borderColor: '#f1f1f1',
    borderWidth: 1,
    borderRadius: 2,
    backgroundColor: '#f1f1f1',
    color: '#65676b',
    marginTop: 13,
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
    backgroundColor: '#df0101'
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
    marginLeft: 40,
    marginRight: 40
  },
  lineView: {
    borderBottomColor: '#f1f1f1',
    borderBottomWidth: 2,
    marginTop: 15,
  },
  login: {
    width: 140,
    marginTop: 13,
  },
  check: {
    borderColor: '#df0101',
    borderRadius: 50,
    borderWidth: 0,
    marginTop: 8,
    width: 27,
    height: 27
  },
  continue: {
    marginTop: 30,
    alignItems: 'center',
    flexDirection: 'column'
  },
  use: {
    marginTop: 12,
    alignItems: 'center',
  },
  buttonUse: {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: '#fff',
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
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
  infoPayment: {
    flexDirection: 'row',
    flex: 1,
    marginLeft: 15
  },
});

export default PayScreen;
