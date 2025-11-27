import React from 'react';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView, Alert } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from "axios";
import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from 'react-native-simple-radio-button';
import { Table, TableWrapper, Row, Rows, Col, Cols, Cell } from 'react-native-table-component';
import GLOBAL from '../../global.js'
import { ORDER_STATUS_BADGE, ORDER_STATUS } from "../utility/constants"
import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize, sortListByKeyDesc } from "../utility/common";
class OrderScreen extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      // Set your state here
      tableHead: ['Mã đặt hàng', 'Tên sách', 'Số lượng', 'Địa chỉ giao hàng', 'Số điện thoại', 'Tên', 'Trạng thái', ''],
      widthArr: [100, 230, 70, 200, 110, 120, 120, 110]
    }
  }

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    let user = GLOBAL.auth.user
    axios
      .get(`order?userId=${user.id}`)
      .then((res) => {
        let orders = res.data
        orders = sortListByKeyDesc(orders, 'id')
        this.setState({ orders: orders })
      }).catch((err) => console.log(err));
  };

  confirmCancel = (orderId) => {
    const payload = {
      status: 'D',
      orderId: orderId
    }
    axios
      .patch(`/order/${orderId}/`, payload)
      .then((res) => {
        this.refreshList()
      })
  }

  cancelOrder = (orderId) => {
    Alert.alert(
      "Huỷ đơn hàng",
      `Bạn có muốn huỷ đơn hàng với mã là ${orderId}`,
      [
        {
          text: "Bỏ qua",
          style: "cancel"
        },
        { text: "Xác nhận", onPress: () => this.confirmCancel(orderId) }
      ]
    );
  }

  render() {
    const { searchText, searchData, orders, tableHead, widthArr } = this.state;

    if (!orders) {
      return (
        <View></View>
      )
    }

    let tableData = []
    orders.map((order) => {
      order.order_items.map((order_item) => {
        let buttonCancelOrder = (order.status == 'A' ? <View style={{ alignItems: 'center', justifyContent: 'center' }}>
          <TouchableOpacity
            style={styles.buttonStyle}>
            <Text style={styles.buttonText} onPress={() => this.cancelOrder(order.id)}>Huỷ</Text>
          </TouchableOpacity>
        </View> : "")
        let rowData = []
        rowData.push(order.id)
        rowData.push(order_item.book.book_name)
        rowData.push(order_item.quantity)
        rowData.push([order.address, ' - ', order.district, ' - ', order.city])
        rowData.push(order.phone_number)
        rowData.push(order.full_name)
        rowData.push(ORDER_STATUS_BADGE[order.status])
        rowData.push(buttonCancelOrder)
        tableData.push(rowData)
      })
    })
    // console.log(tableData)

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <Text style={styles.title}>Đơn hàng của bạn</Text>
          <ScrollView horizontal={true}>
            <View>
              <Table borderStyle={{ borderWidth: 1, borderColor: '#C1C0B9' }}>
                <Row data={tableHead} widthArr={widthArr} style={styles.header} textStyle={styles.textHeader} />
              </Table>
              <ScrollView style={styles.dataWrapper}>
                <Table borderStyle={{ borderWidth: 1, borderColor: '#C1C0B9' }}>
                  {
                    tableData.map((rowData, index) => (
                      <Row
                        key={index}
                        data={rowData}
                        widthArr={widthArr}
                        style={[styles.row, index % 2 && { backgroundColor: '#E7E6E1' }]}
                        textStyle={styles.text}
                      />
                    ))
                  }
                </Table>
              </ScrollView>
            </View>
          </ScrollView>
        </ScrollView>
      </SafeAreaView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    paddingTop: 30,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  header: {
    height: 50,
    backgroundColor: '#df0101'
  },
  textHeader: {
    textAlign: 'center',
    color: "#fff"
  },
  text: {
    padding: 9,
    textAlign: 'center',
    fontWeight: '200'
  },
  dataWrapper: {
    marginTop: -1,
  },
  row: {
    height: 'auto',
    backgroundColor: '#fff',
  },
  title: {
    alignItems: 'flex-start',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },
  buttonStyle: {
    width: 70,
    height: 30,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff',
    backgroundColor: '#df0101',
    justifyContent: 'center',
    alignItems: 'center'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 12,
  },

});

export default OrderScreen;
