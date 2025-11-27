import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, Button, TouchableOpacity, Dimensions, Pressable } from 'react-native';
import MyCarousel from '../components/MyCarousel';
import axios from "axios";
import HeaderSearch from '../components/HeaderSearch';
import { NumericFormat } from 'react-number-format';
import ReadMore from 'react-native-read-more-text';
import GLOBAL from '../../global.js';
import { currencyFormat } from "../utility/common";
import { NXBSERVER_URL } from '@/utility/constants';
const styles = require('../styles');
// import { Icon } from "react-native-vector-icons";

const screenWidth = Dimensions.get('window').width;

class HomeScreen extends React.Component {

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
      this.refreshList();
    });
  }

  refreshList = () => {
    axios
      .get(NXBSERVER_URL + "/books?is_part_data=true&number_element=8")
      .then((res) => {
        this.setState({ books: res.data })
      })
      .catch((err) => console.log(err));
    axios
      .get(NXBSERVER_URL + "/specialcategories?is_part_data=true&number_element=8")
      .then((res) => this.setState({ specialCategories: res.data }))
      .catch((err) => console.log(err));
    axios
      .get(NXBSERVER_URL + "/setting?is_part_data=true&number_element=8")
      .then((res) => {
        setting = res.data.filter((x) => x.id === 1);
        this.setState({ setting: setting[0] })
      })
      .catch((err) => console.log(err));
  };

  onLayout(e) {
    const { width, height } = Dimensions.get('window')
    let sliderBoxHeight = width / 4.3
    this.setState({
      sliderBoxWidth: width,
      sliderBoxHeight: width / 4.3
    })
  }

  render() {
    let { books, specialCategories, sliderBoxWidth, sliderBoxHeight, setting } = this.state;

    if (specialCategories != undefined && books != undefined && setting != undefined) {
      let images = []
      setting.banners.filter(sta => sta.status == 'A').map((banner) => {
        images.push(banner.image_data.upload)//add element to array
      })

      let BookPrice = ({ value, style }) => {
        const price = parseInt(value, 10) || 0;
        const formatted = new Intl.NumberFormat('vi-VN').format(price);
        return <Text style={[styles.priceText, style]}>{formatted} đ</Text>;
      };

      console.log("images slide box", images)
      return (
        <SafeAreaView style={styles.container} onLayout={this.onLayout.bind(this)}>
          <ScrollView>
            <MyCarousel
              images={images}
              sliderBoxHeight={sliderBoxHeight}
              sliderBoxWidth={sliderBoxWidth}
            />
            {
              specialCategories.map((cate) => {
                let booksToGet = []
                let navigateRoute = <TouchableOpacity></TouchableOpacity>

                // Get books of special categories if not All Categories
                booksToGet = cate.books
                if (cate.id == 1) {
                  navigateRoute = <TouchableOpacity>
                    <Text style={[styles.paragraph, styles.viewAll]}>
                    </Text>
                  </TouchableOpacity>
                }
                if (cate.id == 2) {
                  // Get books of categories if All Categories
                  booksToGet = cate.books

                  // View all text
                  navigateRoute = <TouchableOpacity onPress={() => {
                    GLOBAL.cateIdForScreen = 0
                    this.props.navigation.navigate('Category')
                  }
                  }>
                    <Text style={[styles.paragraph, styles.viewAll]}>Xem tất cả
                    </Text>
                  </TouchableOpacity>
                } else if (cate.id == 3) {
                  navigateRoute = <TouchableOpacity onPress={() => this.props.navigation.navigate('SpecialField', { "isBieuMau": true, "specialCategoryId": cate.id })}>
                    <Text style={[styles.paragraph, styles.viewAll]}>Xem tất cả
                    </Text>
                  </TouchableOpacity>
                }

                return (
                  <View style={{ padding: 5, marginTop: 10, backgroundColor: '#fff' }}>
                    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                      <Text style={styles.title}>{cate.cate_name}</Text>
                      {navigateRoute}
                    </View>
                    <View style={styles.productView}>
                      <ScrollView horizontal={true}
                        showsHorizontalScrollIndicator={false}
                        pagingEnabled={false}
                        decelerationRate={0.5} >
                        {
                          booksToGet.filter(x => x.specialCategory === cate.id).slice(0, 8).map((book) => {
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
                              <TouchableOpacity style={styles.productBooks} onPress={() =>
                                this.props.navigation.navigate('Detail', { "id": book.id, "isBieuMau": cate.id == 3 ? true : false })}>
                                <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.logoImages} />
                                <View style={{ padding: 5 }}>
                                  <Text style={styles.paragraph} numberOfLines={2}>{book.book_name}</Text>
                                  {(book.status != 'A')
                                    ?
                                    <Text style={styles.newPriceBooks}>HẾT HÀNG</Text>
                                    :
                                    <View>
                                      {priceText}
                                      {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                                    </View>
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

export default HomeScreen;
