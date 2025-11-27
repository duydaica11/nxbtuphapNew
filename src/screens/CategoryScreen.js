import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, Button, TouchableOpacity, Dimensions } from 'react-native';
import MyCarousel from '../components/MyCarousel';
import axios from "axios";
import HeaderSearch from '../components/HeaderSearch';
import NumberFormat from 'react-number-format';
import { currencyFormat } from "../utility/common";
import ReadMore from 'react-native-read-more-text';
import GLOBAL from '../../global.js'
const styles = require('../styles');
// import { Icon } from "react-native-vector-icons";
class CategoryScreen extends React.Component {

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
        category: null
      },
    };
  }

  componentDidMount() {
    this._unsubscribe = this.props.navigation.addListener('focus', () => {
      // do something
      let cateIdSwitch = GLOBAL.cateIdForScreen
      if (cateIdSwitch != null && cateIdSwitch != 0) {
        // console.log(cateIdSwitch)
        this.props.navigation.reset({
          routes: [{ name: 'DetailCategory', params: { "cateId": cateIdSwitch } }],
        })
      } else {
        this.refreshList();
      }
    });
  }

  refreshList = () => {
    // axios
    //   .get("/books/")
    //   .then((res) => this.setState({ books: res.data }))
    //   .catch((err) => console.log(err));
    axios
      .get("/categories?is_part_data=true&number_element=8")
      .then((res) => {
        this.setState({ categories: res.data })
      }).catch((err) => console.log(err));
    axios
      .get("/setting?is_part_data=true&number_element=8")
      .then((res) => {
        setting = res.data.filter((x) => x.id === 1);
        //console.log(setting[0])
        this.setState({ setting: setting[0] })
      })
      .catch((err) => console.log(err));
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
    let { categories, setting, sliderBoxWidth, sliderBoxHeight } = this.state;
    if (categories != undefined && setting != undefined) {

      let BookPrice = ({ value, style }) => {
        const price = parseInt(value, 10) || 0;
        const formatted = new Intl.NumberFormat('vi-VN').format(price);
        return <Text style={[styles.priceText, style]}>{formatted} đ</Text>;
      };

      let images = []
      setting.banners.filter(sta => sta.status == 'A').map((banner) => {
        images.push(banner.image_data.upload)//add element to array
        //console.log(images);
      })
      return (
        <SafeAreaView style={styles.container} onLayout={this.onLayout.bind(this)}>
          <ScrollView>
            <MyCarousel
              images={images}
              sliderBoxHeight={sliderBoxHeight}
              sliderBoxWidth={sliderBoxWidth}
            />
            {
              categories.map((cate) => {
                return (
                  <View style={{ padding: 5, marginTop: 10, backgroundColor: '#fff' }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text style={styles.title}>{cate.cate_name}</Text>
                      <TouchableOpacity onPress={() => this.props.navigation.navigate('DetailCategory', { "cateId": cate.id })}>
                        <Text style={[styles.paragraph, styles.viewAll]}>Xem tất cả
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <View style={styles.productView}>
                      <ScrollView horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        pagingEnabled={false}
                        decelerationRate={0.5} >
                        {
                          cate.books.map((book) => {
                            let priceText = <View></View>
                            if (book.price_discount > 0) {
                              priceText = <View>
                                <BookPrice value={book.price_discount} style={styles.topPriceBooks} />
                                {(book.price_per_unit == 0)
                                  ?
                                  <Text style={styles.newPriceBooks}></Text>
                                  :
                                  <View>
                                    <BookPrice value={book.price_discount} style={styles.newPriceBooks} />
                                    {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                                  </View>
                                }
                                {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                              </View>
                            } else {
                              priceText = <View>
                                {(book.price_per_unit == 0)
                                  ?
                                  <Text style={styles.newPriceBooks}></Text>
                                  :
                                  <View>
                                    <BookPrice value={book.price_discount} style={styles.newPriceBooks} />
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
                                <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.logoImages} />
                                <View style={{ padding: 5 }}>
                                  <Text style={styles.paragraph} numberOfLines={2}>{book.book_name}</Text>
                                  {(book.status != 'A')
                                    ?
                                    <Text style={styles.newPriceBooks}>HẾT HÀNG</Text>
                                    : priceText
                                  }
                                </View>
                              </TouchableOpacity>
                            )
                          })
                        }
                      </ScrollView>
                    </View>
                  </View>
                )
              })
            }
          </ScrollView>
        </SafeAreaView>
      )
    } else {
      return (<View></View>)
    };
  }
}

export default CategoryScreen;

