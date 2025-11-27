import React from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import axios from "axios";
import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize, clearBookData, toDateFormat } from "../utility/common";

class DetailNewsScreen extends React.Component {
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
        const { id } = this.props.route.params;
        this.refreshList(id);
    });
  }

  refreshList = (newId) => {
    axios
      .get("/news/")
      .then((res) => {
        news =  res.data.filter( (x) => x.id === newId);
        //console.log(news)
        this.setState({ news: news })
      })
      .catch((err) => console.log(err));
  };

  render() {
    let { news } = this.state;
    if(news != undefined){
      return (
        <SafeAreaView style={styles.container}>
          <ScrollView>
            <View style={styles.newspage}>
              <View style={styles.times}>
                <TouchableOpacity style={{flex: 1, alignItems: 'flex-start', marginLeft: 9}}>
                  <Text style={{color: '#4b4f56', fontSize: 13}}>{toDateFormat(new Date(news[0].created_date))}</Text>
                </TouchableOpacity>
              </View>
              <View style={{padding: 5}}>
                <Text style={styles.title}>{news[0].title}</Text>
                <Text style={styles.paragraph}>{news[0].sub_title}</Text>
              </View>
            </View>
            <View>
              <View>
                <Image source ={{uri: news[0].header_image ? news[0].header_image_data.upload : null}} style={styles.logoImages} />
              </View>
              <View>
                <Text style={styles.paragraph}>{news[0].content}</Text>
              </View>
            </View>
          </ScrollView>
        </SafeAreaView>
      );
    }else{
      return(<View></View>)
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
    color: '#333',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
    paddingLeft: 5,
    paddingRight: 5,
  },
  titleOtherNews: {
    color: '#4b4f56',
    fontSize: 16,
    marginTop: 15,
    marginBottom: 5,
    paddingLeft: 8,
    paddingRight: 8,
  },
  paragraph: {
    color: '#333',
    fontSize: 13,
    paddingLeft: 8,
    paddingRight: 8,
    marginBottom: 15
  },
  logoImages: {
    width: "100%",
    height: 250,
    alignItems: 'center',
    resizeMode: 'stretch'
  },
  newspage: {
    flex: 1,
    marginTop: 5,
  },
  times: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 5,
    width: '70%',
  }
});

export default DetailNewsScreen;

