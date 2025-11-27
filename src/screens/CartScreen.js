import React, { Component } from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, Button, Image, TouchableOpacity, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import axios from "axios";
import GLOBAL from '../../global.js'
// import { withNavigationFocus } from "react-navigation";
import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";

class CartScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      viewCompleted: false,
      todoList: [],
      modal: false,
      count: 0,
      activeItem: {
        bookId: "",
        book_name: "",
        sub_name: "",
        author: "",
        price_per_unit: null,
        amount: null,
        is_stock: false,
        sumary: "",
        note: "",
        status: null,
        image: null,
        category: null,
      },
      booksInCart: {},
      totalprice: 0,
      discontcodes: [],
      inputDiscountCode: '',
      isDiscount: false
    };
  }


  componentDidMount() {
    // console.log(a)
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      readData().then((booksInCart) => {
        let params = "?ids="
        if (booksInCart != null && booksInCart != "") {
          let i = 0
          let count = 0
          Object.entries(booksInCart).map(([key, value]) => {
            if (i == 0) {
              params += key
              i++;
            } else {
              params += "," + key
            }
            count += booksInCart[key]
          })
          axios
            .get("books/" + params)
            .then((res) => {
              let totalprice = this.calTotalPrice(booksInCart, res.data)
              GLOBAL.cartCount = count
              this.setState({
                books: res.data,
                booksInCart: booksInCart,
                count: count,
                totalprice: totalprice
              })
              axios
                .get("discountcode/")
                .then((res) => {
                  this.setState({
                    discontcodes: res.data
                  })
                })
            })
            .catch((err) => console.log(err));
        } else {
          this.setState({
            books: [],
            booksInCart: [],
            count: 0,
            totalprice: 0,
            isDiscount: false,
            inputDiscountCode: ''
          })
        }
      })
    });
  }

  processDisscountCode() {
    let { discontcodes, inputDiscountCode, totalprice } = this.state
    let discountcode = discontcodes.filter(x => x.code == inputDiscountCode)
    if (discountcode.length > 0) {
      let totalPriceAfterDiscount = (totalprice * (100 - discountcode[0].discount_percent) / 100)
      this.setState({
        totalPriceAfterDiscount: totalPriceAfterDiscount,
        differentprice: totalprice - totalPriceAfterDiscount,
        isDiscount: true
      })
    } else {
      this.setState({
        totalPriceAfterDiscount: 0,
        isDiscount: false
      })
      Alert.alert('', 'Mã giảm giá không chính xác hoặc không tồn tại!')
    }
  }

  componentWillUnmount() {
    this._unsubscribe();
  }

  calTotalPrice(booksInCart, books) {
    let totalprice = 0
    Object.entries(booksInCart).map(([key, value]) => {
      totalprice += booksInCart[key] * books.filter(x => x.id == key)[0].price_per_unit
    })
    return totalprice
  }

  decrement = (bookId) => {
    let { books, count, booksInCart } = this.state

    if ((booksInCart[bookId] - 1) > 0) {
      booksInCart[bookId] = booksInCart[bookId] - 1

      // // Store data to local storage
      storeData(booksInCart).then(() => {

        let totalprice = this.calTotalPrice(booksInCart, books)
        // Set state
        this.setState({
          books: books,
          count: this.state.count - 1,
          booksInCart: booksInCart,
          totalprice: totalprice
        })
      })
    } else {
      booksInCart = removeItemFromDictByKey(booksInCart, bookId)
      books = books.filter(x => x.id != bookId)

      storeData(booksInCart).then(() => {
        let totalprice = this.calTotalPrice(booksInCart, books)
        // Set state
        GLOBAL.cartCount = this.state.count - 1

        this.setState({
          books: books,
          count: this.state.count - 1,
          booksInCart: booksInCart,
          totalprice: totalprice
        })
      })
    }
  }

  processPayment = () => {
    let { books, isDiscount, totalPriceAfterDiscount, totalprice, inputDiscountCode } = this.state
    if (books == null || books == "" || Object.keys(books).length == 0) {
      Alert.alert(
        "Lỗi Thanh toán",
        "Giỏ hàng đang trống",
        [
          { text: "OK" }
        ],
        { cancelable: false }
      );
    } else {
      if (checkAuthorize()) {
        this.props.navigation.navigate('Address', { totalprice: (isDiscount ? totalPriceAfterDiscount : totalprice), discountcode: (isDiscount ? inputDiscountCode : "") })
      } else {
        this.props.navigation.navigate('Account')
      }
    }
  }

  increment = (bookId) => {
    let { books, count, booksInCart } = this.state
    booksInCart[bookId] = booksInCart[bookId] + 1

    // // Store data to local storage
    storeData(booksInCart).then(() => {

      let totalprice = this.calTotalPrice(booksInCart, books)
      // Set state
      GLOBAL.cartCount = this.state.count + 1
      this.setState({
        books: books,
        count: this.state.count + 1,
        booksInCart: booksInCart,
        totalprice: totalprice
      })
    })
  }



  render() {
    let { books, booksInCart, isDiscount } = this.state;
    let bookDiv = <View></View>
    if (books != undefined && books != null) {
      bookDiv = books.map((book) => {
        return (
          <View>
            <View style={styles.detailCard}>
              <View style={{ paddingLeft: 10, flex: 2 }}>
                <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.logoImages} />
              </View>
              <View style={styles.titleBook}>
                <Text style={styles.paragraph}>{book.book_name}</Text>
                <Text style={styles.priceBooks}>{currencyFormat(book.price_per_unit * booksInCart[book.id])}</Text>
              </View>
              <View style={styles.addNumber}>
                <TouchableOpacity
                  style={styles.buttonNumber}
                  onPress={() => this.decrement(book.id)}>
                  <Text style={styles.buttonText}>-</Text>
                </TouchableOpacity>
                <Text style={styles.number}>{booksInCart[book.id]}</Text>
                <TouchableOpacity
                  style={styles.buttonNumber}
                  onPress={() => this.increment(book.id)}>
                  <Text style={styles.buttonText}>+</Text>
                </TouchableOpacity>
                {/* <Button style={styles.stepNumber} title='-' color='#df0101' onPress={()=>this.decrement(book.id)} />
                <Text style={styles.number}>{booksInCart[book.id]}</Text>
                <Button style={styles.stepNumber} title='+' color='#df0101' onPress={()=>this.increment(book.id)} /> */}
              </View>
            </View>
            <View style={styles.line}></View>
          </View>
        )
      })
    }

    let totalPriceText = <View></View>

    if (isDiscount) {
      totalPriceText = <View style={{ backgroundColor: '#f1f1f1', padding: 5 }}>
        <View style={styles.infoPay}>
          <Text style={styles.title}>Số lượng:</Text>
          <Text style={styles.title}>{this.state.count}</Text>
        </View>
        <View style={styles.infoPay}>
          <Text style={styles.title}>Giá gốc:</Text>
          <Text style={styles.title}>{currencyFormat(this.state.totalprice)}</Text>
        </View>
        <View style={styles.infoPay}>
          <Text style={styles.title}>Giảm giá:</Text>
          <Text style={styles.title}>{currencyFormat(this.state.differentprice)}</Text>
        </View>
        <View style={styles.lineView}></View>
        <View style={[styles.infoPay, { marginTop: 5 }]}>
          <Text style={[styles.titleTotal]}>Tổng tiền:</Text>
          <Text style={styles.titleTotal}>{currencyFormat(this.state.totalPriceAfterDiscount)}</Text>
        </View>
      </View>
    } else {
      totalPriceText = <View style={{ backgroundColor: '#f1f1f1', padding: 5 }}>
        <View style={styles.infoPay}>
          <Text style={styles.title}>Số lượng:</Text>
          <Text style={styles.title}>{this.state.count}</Text>
        </View>
        <View style={styles.lineView}></View>
        <View style={[styles.infoPay, { marginTop: 5 }]}>
          <Text style={[styles.titleTotal]}>Tổng tiền:</Text>
          <Text style={styles.titleTotal}>{currencyFormat(this.state.totalprice)}</Text>
        </View>
      </View>
    }

    return (
      <KeyboardAvoidingView style={{ flex: 1, flexDirection: 'column', justifyContent: 'center', }} behavior={Platform.OS === "ios" ? "padding" : "height"} enabled keyboardVerticalOffset={100}>
        <ScrollView>
          {bookDiv}
        </ScrollView>
        <ScrollView
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          pagingEnabled={false}
          decelerationRate={0.5}
        >
        </ScrollView>
        <View style={styles.discount}>
          <Text style={styles.titleTotal}>Nhập mã giảm giá:</Text>
          <View style={{ flexDirection: 'row', marginTop: 5 }}>
            <TextInput
              style={styles.perInput}
              placeholder='Mã giảm giá'
              value={this.state.inputDiscountCode}
              onChangeText={(value) => this.setState({ inputDiscountCode: value })}
            />
            <TouchableOpacity
              style={styles.buttonUse}
              onPress={() => this.processDisscountCode()}>
              <Text style={styles.buttonText}>Sử dụng</Text>
            </TouchableOpacity>
          </View>
        </View>
        {totalPriceText}
        <View style={styles.buyBook}>
          <TouchableOpacity
            style={styles.buttonContinue}
            onPress={() => this.processPayment()}>
            <Text style={styles.buttonText} >Tiếp tục mua hàng</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    );
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  detailCard: {
    flexDirection: 'row',
    flex: 1,
    marginTop: 10,
    marginBottom: 0,
    paddingLeft: 5,
    paddingRight: 5
  },
  line: {
    borderBottomColor: '#f1f1f1',
    borderBottomWidth: 2,
    marginTop: 10,
  },
  lineView: {
    borderBottomColor: '#bdbdbd',
    borderBottomWidth: 1,
  },
  title: {
    color: '#333',
    fontSize: 14,
    marginBottom: 5,
    marginLeft: 10,
    marginRight: 10
  },
  titleTotal: {
    color: '#333',
    fontSize: 14,
    fontWeight: 'bold',
    marginLeft: 10,
    marginRight: 10
  },
  paragraph: {
    color: '#1a73e8',
    fontSize: 13,
    paddingLeft: 5,
    marginBottom: 6
  },
  titleBook: {
    paddingLeft: 35,
    flex: 5,
    flexDirection: 'column',
    justifyContent: 'space-between'
  },
  logoImages: {
    height: 140,
    alignItems: 'center',
    width: 100,
    resizeMode: 'stretch',

  },
  priceBooks: {
    color: '#FF0000',
    fontSize: 13,
    fontWeight: 'bold'
  },
  infoPay: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  buttonNumber: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    backgroundColor: '#df0101',
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#df0101'
  },
  number: {
    fontSize: 16,
    color: '#4b4f56',
    padding: 6,
    marginTop: 5,
    marginBottom: 5,
    textAlign: 'center'
  },
  addNumber: {
    paddingLeft: 10,
    paddingRight: 10,
    flex: 1,
    flexDirection: 'column',
    marginTop: 10
  },
  buyBook: {
    marginTop: 5,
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
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 16,
  },
  discount: {
    flexDirection: 'column',
    padding: 10
  },
  perInput: {
    marginRight: 10,
    paddingLeft: 20,
    height: 40,
    borderColor: '#bdbdbd',
    borderWidth: 1,
    borderRadius: 9,
    backgroundColor: '#fff',
    color: '#65676b',
    width: 230
  },
  buttonUse: {
    width: 100,
    height: 41,
    justifyContent: 'center',
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#bdbdbd'
  },
});

export default CartScreen;
