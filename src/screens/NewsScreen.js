import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, TouchableOpacity, Dimensions } from 'react-native';
import MyCarousel from '../components/MyCarousel';
import axios from "axios";
import ReadMore from 'react-native-read-more-text';
// import { Icon } from "react-native-vector-icons";
class NewsScreen extends React.Component {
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
      .get("/news/")
      .then((res) => this.setState({ news: res.data }))
      .catch((err) => console.log(err));
    axios
      .get("/setting/")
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
    let { news, setting, sliderBoxWidth, sliderBoxHeight } = this.state;
    if (news != undefined && setting != undefined) {
      let images = []
      setting.banners.filter(sta => sta.status == 'A').map((banner) => {
        images.push(banner.image_data.upload) //add element to array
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
              news.map((anew) => {
                return (
                  <TouchableOpacity
                    style={styles.newspage}
                    onPress={() => this.props.navigation.navigate('DetailNews', { "id": anew.id })}
                  >
                    <View>
                      <Image source={{ uri: anew.header_image ? anew.header_image_data.upload : null }} defaultSource={require("../assets/bieu-quyet_abor.jpg")} style={styles.logoImages} />
                    </View>
                    <View>
                      <Text style={styles.title}>{anew.title}</Text>
                      <Text style={styles.paragraph} numberOfLines={4}>{anew.sub_title}</Text>
                    </View>
                  </TouchableOpacity>
                )
              })
            }
          </ScrollView>
        </SafeAreaView>
      )
    } else {
      return (<View></View>)
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center'
  },
  title: {
    color: '#1a73e8',
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    marginBottom: 8,
    paddingLeft: 5,
    paddingRight: 5,
  },
  paragraph: {
    color: '#333',
    fontSize: 13,
    paddingLeft: 8,
    paddingRight: 8,
    marginBottom: 30
  },
  logoImages: {
    width: "100%",
    height: 250,
    alignItems: 'center',
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
    resizeMode: 'stretch',
  },
  boxStyle: {
    position: "absolute",
    bottom: 0,
    padding: 0,
    alignItems: "center",
    alignSelf: "center",
    justifyContent: "center",
    paddingVertical: 10
  },
  dotStyle: {
    width: 6,
    height: 6,
    borderRadius: 5,
    marginHorizontal: 0,
    padding: 0,
    margin: 0,
    backgroundColor: "rgba(128, 128, 128, 0.92)"
  },
  imageComponentStyle: {
    borderRadius: 0,
    marginTop: 0,
  },
  boxStyleSlide: {
    alignItems: 'stretch',
    width: null,
    height: 130
  },
  newspage: {
    flex: 1,
    padding: 5,
    marginTop: 20,
    borderBottomColor: '#df0101',
    borderBottomWidth: 2
  },
  collapse: {
    fontSize: 13,
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    color: '#333',
    marginTop: 5,
    textAlign: 'right'
  }
  // rightNavbar: {
  //   flex: 3,
  //   flexDirection: 'column',
  //   position: 'absolute',
  //   width: 45
  // },
  // rightNavbaritems: {
  //   height: 130,
  //   borderTopLeftRadius: 20,
  //   borderBottomRightRadius: 90,
  //   padding: 6,
  //   alignItems: 'center'
  // },
  // rightTextNav: {
  //   color: '#fff',
  //   marginTop: 8,
  //   fontSize: 15,
  //   fontStyle: 'italic',
  // },

});

export default NewsScreen;

