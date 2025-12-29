import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, Button, TouchableOpacity, Dimensions } from 'react-native';
import axios from "axios";
import HeaderSearch from '../components/HeaderSearch';
import NumberFormat from 'react-number-format';
import MyCarousel from '../components/MyCarousel';
import { currencyFormat } from "../utility/common";
const stylesGlobal = require('../styles');

class DetailFieldScreen extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      viewCompleted: false,
      todoList: [],
      modal: false,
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
        isBieuMau: false,
      },
    };
  }

  componentDidMount() {

    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      const { isBieuMau } = this.props.route.params;
      this.refreshList(isBieuMau);
      if (isBieuMau) {
        this.setState({
          isBieuMau: true
        })
      }
    });
  }

  refreshList = (isBieuMau) => {
    const { specialCategoryId, cateId } = this.props.route.params;
    if (isBieuMau) {
      axios
        .get("/specialcategories/" + specialCategoryId)
        .then((res) => {
          this.setState({ books: res.data.books })
        }).catch((err) => console.log(err));
      axios
        .get("/setting?is_part_data=true&number_element=8")
        .then((res) => {
          setting = res.data.filter((x) => x.id === 1);
          //console.log(setting[0])
          this.setState({ setting: setting[0] })
        })
        .catch((err) => console.log(err));
    } else {
      axios
        .get("/categories/" + cateId)
        .then((res) => this.setState({ books: res.data.books }))
        .catch((err) => console.log(err));
      axios
        .get("/setting?is_part_data=true&number_element=8")
        .then((res) => {
          setting = res.data.filter((x) => x.id === 1);
          //console.log(setting[0])
          this.setState({ setting: setting[0] })
        })
        .catch((err) => console.log(err));
    }
  };
  onLayout(e) {
    const { width, height } = Dimensions.get('window')
    let sliderBoxHeight = width / 3.46
    this.setState({
      sliderBoxWidth: width,
      sliderBoxHeight: width / 3.46
    })
  }

  render() {
    let { books, setting, sliderBoxWidth, sliderBoxHeight, isBieuMau } = this.state;
    const { id } = this.props.route.params;

    if (books != undefined && setting != undefined) {
      let BookPrice = ({ value, style }) => {
        const price = parseInt(value, 10) || 0;
        const formatted = new Intl.NumberFormat('vi-VN').format(price);
        return <Text style={[styles.priceText, style]}>{formatted} đ</Text>;
      };

      let mainContent = books.map((book) => {
        let images = []
        setting.banners.filter(sta => sta.status == 'A').map((banner) => {
          images.push(banner.image_data.upload)//add element to array
          //console.log(images);
        })

        let priceText = <View></View>
        if (book.price_discount > 0) {
          priceText = (
            <View>
              <BookPrice value={book.price_discount} style={styles.topPriceBooks} />

              {book.price_per_unit == 0 ? (
                <Text style={styles.newPriceBooks}></Text>
              ) : (
                <BookPrice value={book.price_per_unit} style={styles.newPriceBooks} />
              )}
            </View>
          );
        } else {
          priceText = (
            <View>
              {book.price_per_unit == 0 ? (
                <Text style={styles.newPriceBooks}></Text>
              ) : (
                <BookPrice value={book.price_per_unit} style={styles.newPriceBooks} />
              )}
            </View>
          );
        }
        return (
          <TouchableOpacity
            style={styles.productBooks}
            onPress={() => this.props.navigation.navigate('DetailBookCategory', { "id": book.id, "isBieuMau": isBieuMau ? true : false })}>
            <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={stylesGlobal.logoImages} />
            <View style={{ padding: 5 }}>
              <Text style={stylesGlobal.paragraph} numberOfLines={2}>{book.book_name}</Text>
              {(book.status != 'A')
                ?
                <Text style={stylesGlobal.newPriceBooks}>HẾT HÀNG</Text>
                : priceText
              }
            </View>
          </TouchableOpacity>
        )
      })

      // if (!isBieuMau) {
      //   mainContent = books.filter(x => x.category === id ).map((book) => {
      //     return (
      //       <TouchableOpacity
      //         style={styles.productBooks}
      //         onPress={() => this.props.navigation.navigate('DetailBookCategory', { "id": book.id })}>

      //         <Image source ={{uri: book.image ? book.image_data.upload : null}} defaultSource={require("../assets/HthptLhs.jpg")} style={stylesGlobal.logoImages} />
      //         <View style={{padding: 5}}>
      //           <Text style={stylesGlobal.paragraph} numberOfLines={3}>{book.book_name}</Text>
      //           <NumberFormat value={parseInt(book.price_per_unit)}
      //                         displayType={'text'}
      //                         thousandSeparator={true}
      //                         renderText={value =>
      //                         <Text style={stylesGlobal.newPriceBooks}>{value} đ</Text>}
      //           />
      //           {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
      //         </View>
      //       </TouchableOpacity>
      //     )
      //   })
      // } else {
      //   mainContent = books.filter(x => x.specialCategory === 2 ).map((book) => {
      //     return (
      //       <TouchableOpacity
      //         style={styles.productBooks}
      //         onPress={() => this.props.navigation.navigate('Detail', { "id": book.id, "isBieuMau": true  })}>

      //         <Image source ={{uri: book.image ? book.image_data.upload : null}} defaultSource={require("../assets/HthptLhs.jpg")} style={stylesGlobal.logoImages} />
      //         <View style={{padding: 5}}>
      //           <Text style={stylesGlobal.paragraph} numberOfLines={3}>{book.book_name}</Text>
      //           <NumberFormat value={parseInt(book.price_per_unit)}
      //                         displayType={'text'}
      //                         thousandSeparator={true}
      //                         renderText={value =>
      //                         <Text style={stylesGlobal.newPriceBooks}>{value} đ</Text>}
      //           />
      //           {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
      //         </View>
      //       </TouchableOpacity>
      //     )
      //   })
      // }
      let images = []
      setting.banners.filter(sta => sta.status == 'A').map((banner) => {
        images.push(banner.image_data.upload)//add element to array
        //console.log(images);
      })
      return (
        <SafeAreaView style={styles.container} onLayout={this.onLayout.bind(this)}>
          {/* <HeaderSearch/> */}
          <ScrollView>
            <MyCarousel
              images={images}
              sliderBoxHeight={sliderBoxHeight}
              sliderBoxWidth={sliderBoxWidth}
            />
            <View style={{ padding: 10, marginTop: 5 }}>
              <View style={styles.productView}>
                {mainContent}
                {
                  books.filter(x => x.category === id).map((book) => {
                    let priceText = <View></View>
                    if (book.price_discount > 0) {
                      priceText = <View>
                        <NumberFormat
                          value={parseInt(book.price_discount)}
                          displayType={'text'}
                          thousandSeparator={true}
                          renderText={value => <Text style={stylesGlobal.topPriceBooks}>{value} đ</Text>}
                        />
                        {(book.price_per_unit == 0)
                          ?
                          <Text style={stylesGlobal.newPriceBooks}></Text>
                          :
                          <View>
                            <NumberFormat
                              value={parseInt(book.price_per_unit)}
                              displayType={'text'}
                              thousandSeparator={true}
                              renderText={value => <Text style={stylesGlobal.newPriceBooks}>{value} đ</Text>}
                            />
                            {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                          </View>
                        }
                        {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                      </View>
                    } else {
                      priceText = <View>
                        {(book.price_per_unit == 0)
                          ?
                          <Text style={stylesGlobal.newPriceBooks}></Text>
                          :
                          <View>
                            <NumberFormat
                              value={parseInt(book.price_per_unit)}
                              displayType={'text'}
                              thousandSeparator={true}
                              renderText={value => <Text style={stylesGlobal.newPriceBooks}>{value} đ</Text>}
                            />
                            {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                          </View>
                        }
                        {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                      </View>
                    }
                    return (
                      <TouchableOpacity
                        style={styles.productBooks}
                        onPress={() => this.props.navigation.navigate('DetailBookCategory', { "id": book.id })}>
                        <Text style={{ position: 'absolute', marginBottom: 50 }}>
                          {book.category_data.cate_name}
                        </Text>
                        <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={stylesGlobal.logoImages} />
                        <View style={{ padding: 5 }}>
                          <Text style={stylesGlobal.paragraph} numberOfLines={2}>{book.book_name}</Text>
                          {(book.status != 'A')
                            ?
                            <Text style={stylesGlobal.newPriceBooks}>HẾT HÀNG</Text>
                            : priceText
                          }
                        </View>
                      </TouchableOpacity>
                    )
                  })
                }
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      )
    } else {
      return (<View></View>)
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  title: {
    color: '#616770',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  productBooks: {
    marginRight: 2.5,
    marginLeft: 2.5,
    alignItems: 'center',
    flexDirection: 'column',
    padding: 5,
    marginTop: 15,
    marginBottom: -5,
    flexBasis: '31.86%'
  },
  productView: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    marginTop: 8,
  },
});

export default DetailFieldScreen;
