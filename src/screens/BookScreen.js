import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, Button, ScrollView, TouchableOpacity } from 'react-native';
import { Icon } from 'react-native-elements';
import axios from "axios";
import ReadMore from 'react-native-read-more-text';
import NumberFormat from 'react-number-format';
import { storeData, readData, checkNull } from "../utility/common";
import { currencyFormat } from "../utility/common";
import GLOBAL from '../../global.js';


class BookScreen extends React.Component {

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
    const { id } = this.props.route.params;
    this.refreshList(id);
  }

  refreshList = (bookId) => {
    const { isBieuMau } = this.props.route.params;
    axios
      .get("/books/" + bookId)
      .then((res) => {
        // get book information
        let book = res.data
        // console.log(res.data)
        this.setState({ book: book })

        // get related books
        if (isBieuMau) {
          axios
            .get(`/specialcategories/${book.specialCategory}/?is_part_data=true&number_element=7`)
            .then((res) => {
              let allbooks = res.data.books.filter((x) => x.id != book.id);
              this.setState({ allbooks: allbooks })
            })
        } else {
          if (book.category) {
            axios
              .get(`/categories/${book.category}/?is_part_data=true&number_element=7`)
              .then((res) => {
                let allbooks = res.data.books.filter((x) => x.id != book.id);
                this.setState({ allbooks: allbooks })
              });
          } else {
            this.setState({ allbooks: [] })
          }
        }
      })
      .catch((err) => console.log(err));
  };

  handleCategoryBookPress(bookid) {
    this.refreshList(bookid);
  }

  addBookToCart(bookId) {
    readData().then((booksInCart) => {
      if (checkNull(booksInCart)) {
        booksInCart = {}
      }
      if (bookId in booksInCart) {
        booksInCart[bookId] = booksInCart[bookId]++
      } else {
        booksInCart[bookId] = 1
      }
      storeData(booksInCart).then(() => {
        let nav = this.props.navigation
        this.props.navigation.navigate('HomeDrawer', { screen: 'Cart', });
      })
    })
  }

  render() {
    let { book, allbooks } = this.state;
    const { isBieuMau } = this.props.route.params;
    // console.log(allbooks)
    let BookPrice = ({ value, style }) => {
      const price = parseInt(value, 10) || 0;
      const formatted = new Intl.NumberFormat('vi-VN').format(price);
      return <Text style={[styles.priceText, style]}>{formatted} đ</Text>;
    };

    if (book != undefined && allbooks != undefined) {
      let priceText = <View></View>
      if (book.price_discount > 0) {
        priceText = <View style={styles.detailBooks}>
          <NumberFormat
            value={parseInt(book.price_discount)}
            displayType={'text'} thousandSeparator={true}
            renderText={value => <Text style={{ color: '#333', fontSize: 13, textDecorationLine: 'line-through' }}>{value} đ</Text>}
          />
          {/* <Text style={{color: '#333', fontSize: 13, textDecorationLine: 'line-through'}}>{currencyFormat(books[0].price_per_unit)}</Text> */}
        </View>
      }
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <View style={{ flexDirection: 'column' }}>
              <View style={{ flexDirection: 'row', marginTop: 20, marginBottom: 5 }}>
                <TouchableOpacity style={{ alignItems: 'center', paddingLeft: 15, flex: 1 }}>
                  <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.logoImages} />
                </TouchableOpacity>
                <View style={{ flex: 1, paddingLeft: 5 }}>
                  <View style={{ flexDirection: 'row' }}>
                    <View style={{ alignItems: 'flex-start', flex: 1 }}>
                      {(book.price_discount > 0)
                        ?
                        <View style={styles.detailBooks}>
                          <Text style={styles.paragraphInfo}>Giá bìa: </Text>
                        </View>
                        :
                        <View></View>
                      }
                      {(book.price_per_unit == 0)
                        ?
                        <View></View>
                        :
                        <View style={styles.detailBooks}>
                          <Text style={styles.paragraphInfo}>Giá bán: </Text>
                        </View>
                      }
                      {(book.author == '')
                        ?
                        <View></View>
                        :
                        <View style={styles.detailBooks}>
                          <Text style={styles.paragraphInfo}>Tác giả: </Text>
                        </View>
                      }
                    </View>
                    <View style={{ alignItems: 'flex-start', flex: 1.5 }}>
                      {priceText}
                      {(book.price_per_unit == 0)
                        ?
                        <View></View>
                        :
                        <View style={styles.detailBooks}>
                          <BookPrice value={book.price_per_unit} style={styles.newPriceBooks} />
                          {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                        </View>
                      }
                      {(book.author == '')
                        ?
                        <View></View>
                        :
                        <View style={styles.detailBooks}>
                          <Text style={styles.paragraphInfo}>{book.author}</Text>
                        </View>
                      }
                    </View>
                  </View>
                  <View style={{ marginTop: 8, minHeight: 30 }}>
                    <Text style={styles.titleBooks}>{book.book_name}</Text>
                  </View>
                  {(book.status != 'A')
                    ?
                    <Text style={styles.outOfStock}>HẾT HÀNG</Text>
                    :
                    <View>
                      {(book.price_per_unit == 0)
                        ?
                        <View></View>
                        :
                        <View style={styles.buyBook}>
                          <TouchableOpacity
                            style={styles.buttonStyle}
                            onPress={() => this.addBookToCart(book.id)}>
                            <Text style={styles.buttonText}>Thêm vào giỏ</Text>
                          </TouchableOpacity>
                        </View>
                      }
                    </View>
                  }
                </View>
              </View>
              <View style={styles.contentBook}>
                {(book.sumary != "")
                  ?
                  <View>
                    <View style={{ padding: 5, marginTop: 10 }}>
                      <Text style={[styles.bookInterdepend, { alignItems: 'center' }]}>Tóm tắt tác phẩm:</Text>
                    </View>
                    <ReadMore
                      numberOfLines={1}
                      renderTruncatedFooter={renderTruncatedFooter = (handlePress) =>
                        <Text style={styles.collapse} onPress={handlePress}>
                          Xem thêm
                        </Text>}
                      renderRevealedFooter={renderRevealedFooter = (handlePress) =>
                        <Text style={styles.collapse} onPress={handlePress}>
                          Thu gọn
                        </Text>}
                    >
                      <Text style={{ color: '#333' }}> {book.sumary}</Text>
                    </ReadMore>
                  </View>
                  :
                  <View></View>
                }
                <View style={{ flex: 7, padding: 5, marginBottom: 15 }}>
                  <Text style={[styles.bookInterdepend, { alignItems: 'center' }]}>Thông tin chi tiết:</Text>
                  <View style={{ flexDirection: 'row', marginTop: 10 }}>
                    <View style={{ alignItems: 'flex-start', flex: 1 }}>
                      <View style={[styles.detailBooks, { flexDirection: 'row' }]}>
                        <Text style={[styles.paragraph, { flex: 1 }]}>Tên sách: </Text>
                        <Text style={[styles.paragraphDetail, { flex: 2 }]}>{book.book_name}</Text>
                      </View>
                      {(book.author == '')
                        ?
                        <View></View>
                        :
                        <View style={[styles.detailBooks, { flexDirection: 'row' }]}>
                          <Text style={[styles.paragraph, { flex: 1 }]}>Tác giả: </Text>
                          <Text style={[styles.paragraphDetail, { flex: 2 }]}>{book.author}</Text>
                        </View>
                      }
                      {(book.page_amount > 0)
                        ?
                        <View style={[styles.detailBooks, { flexDirection: 'row' }]}>
                          <Text style={[styles.paragraph, { flex: 1 }]}>Số trang: </Text>
                          <Text style={[styles.paragraphDetail, { flex: 2 }]}>{book.page_amount}</Text>
                        </View>
                        :
                        <View></View>
                      }
                      {(book.price_per_unit == 0)
                        ?
                        <View></View>
                        :
                        <View style={[styles.detailBooks, { flexDirection: 'row' }]}>
                          <Text style={[styles.paragraph, { flex: 1 }]}>Giá bán: </Text>
                          <View style={[styles.paragraphDetail, { flex: 2 }]}>
                            <BookPrice value={book.price_per_unit} style={styles.paragraphDetail} />
                            {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                          </View>
                        </View>
                      }
                      {((book.page_size == null) || (book.page_size == ''))
                        ?
                        <View></View>
                        :
                        <View style={[styles.detailBooks, { flexDirection: 'row' }]}>
                          <Text style={[styles.paragraph, { flex: 1 }]}>Khổ sách: </Text>
                          <Text style={[styles.paragraphDetail, { flex: 2 }]}>{book.page_size}</Text>
                        </View>
                      }
                    </View>
                  </View>
                </View>
              </View>
            </View>
            <View style={{ marginTop: 20, marginBottom: 10, alignItems: 'center' }}>
              <Text style={styles.bookInterdepend}>Các sách liên quan</Text>
            </View>
            <ScrollView horizontal={true}
              showsHorizontalScrollIndicator={false}
              pagingEnabled={false}
              decelerationRate={0}>
              {
                allbooks.map((book) => {
                  return (
                    <TouchableOpacity style={styles.productBooks}
                      onPress={() => this.handleCategoryBookPress(book.id)}
                    >
                      <Image source={{ uri: book.image ? book.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.bookImages} onPress={() =>
                        this.props.navigation.navigate('Detail')} />
                      <View style={{ padding: 5 }}>
                        <Text style={styles.paragraph} numberOfLines={2} onPress={() =>
                          this.props.navigation.navigate('Detail')}>{book.book_name}</Text>
                        {(book.status != 'A')
                          ?
                          <Text style={styles.newPriceBooks}>HẾT HÀNG</Text>
                          :
                          <View>
                            {(book.price_discount > 0)
                              ?
                              <BookPrice value={book.price_discount} style={styles.topPriceBooks} />
                              :
                              <View></View>
                            }
                            {/* <Text style={styles.topPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                            {(book.price_per_unit == 0)
                              ?
                              <Text style={styles.newPriceBooks}></Text>
                              :
                              <View>
                                <BookPrice value={book.price_per_unit} style={styles.newPriceBooks} />
                                {/* <Text style={styles.newPriceBooks}>{currencyFormat(book.price_per_unit)}</Text> */}
                              </View>
                            }
                          </View>
                        }
                      </View>
                    </TouchableOpacity>
                  )
                })
              }
            </ScrollView>
          </ScrollView>
        </SafeAreaView>
      );
    } else {
      return <View></View>
    };
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  title: {
    alignItems: 'flex-start',
    marginBottom: 0,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
    marginBottom: 5,
  },
  paragraph: {
    color: '#4b4f56',
    fontSize: 13,
    alignItems: 'baseline',
    alignContent: 'space-between',
  },
  paragraphInfo: {
    color: '#4b4f56',
    fontSize: 13,
    alignItems: 'baseline',
    alignContent: 'space-between',
    //fontWeight: 'bold'
  },
  paragraphDetail: {
    color: '#ff0000',
    fontSize: 13,
    alignItems: 'flex-start',
  },
  paragraphDetailInfo: {
    color: '#1a73e8',
    fontSize: 13,
    alignItems: 'flex-end',
    textAlign: 'right',
  },
  detailBooks: {
    flexDirection: 'row',
    justifyContent: 'center',
    textAlign: 'center',
  },
  titleBooks: {
    flex: 1,
    alignItems: 'flex-start',
    marginTop: -5,
    fontWeight: 'bold',
    fontSize: 20,
    color: '#333',
  },
  logoImages: {
    width: 140,
    height: 200,
    alignItems: 'center',
    resizeMode: 'stretch'
  },
  buyBook: {
    marginTop: 5,
    alignItems: 'flex-start',
  },
  contentBook: {
    backgroundColor: '#f1f1f1',
    paddingLeft: 10,
    paddingRight: 10,
    marginTop: 15,
  },
  collapse: {
    color: '#333',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    textAlign: 'right',
  },
  check: {
    borderColor: '#df0101',
    borderRadius: 50,
    borderWidth: 2,
    marginBottom: 5,
  },
  productView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  newPriceBooks: {
    color: '#ff0000',
    fontSize: 13,
    fontWeight: 'bold'
  },
  topPriceBooks: {
    color: 'black',
    paddingTop: 8,
    fontSize: 13,
    textDecorationLine: 'line-through'
  },
  productBooks: {
    flex: 1,
    width: 105,
    flexDirection: 'column',
    marginTop: -10,
    padding: 5,
    marginLeft: 7,
    marginRight: 7,
    marginBottom: -5,
  },
  bookImages: {
    width: 100,
    height: 150,
    alignItems: 'center',
    resizeMode: 'stretch'
  },
  bookInterdepend: {
    fontWeight: 'bold',
    color: '#333',
    fontSize: 18
  },
  buttonStyle: {
    width: 150,
    marginTop: 10,
    paddingTop: 10,
    paddingBottom: 10,
    backgroundColor: '#df0101',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    paddingLeft: 10,
    paddingRight: 10
  },
  outOfStock: {
    fontSize: 16,
    color: '#FF0000',
    fontWeight: 'bold'
  },
});

export default BookScreen;

