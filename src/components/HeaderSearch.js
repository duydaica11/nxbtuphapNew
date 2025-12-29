import { SearchBar } from 'react-native-elements';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity, TextInput, Dimensions, ScrollView } from 'react-native';
import axios from "axios";
import React from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { NXBSERVER_URL } from '@/utility/constants';

class HeaderSearch extends React.Component {

  constructor(props) {
    super(props)

    this.state = {
      // Set your state here
      data: [],
      searchData: []
    }
  }

  componentDidMount() {

  }

  onFocus = () => {
    let { data } = this.props;
    if (data == null || data == []) {
      axios
        .get(NXBSERVER_URL + "/books/")
        .then((res) => {
          this.setState({ data: res.data })
        }).catch((err) => console.log(err));
    }
  }


  updateSearch = (searchText) => {
    let newData = []
    if (this.state.data) {
      newData = this.state.data.filter(x => (x.book_name.toLowerCase().indexOf(searchText.toLowerCase()) > -1)).slice(0, 4)
    }
    if (!searchText) {
      newData = []
    }

    this.setState({
      searchText: searchText,
      searchData: newData
    });
  };

  clearData = () => {
    this.setState({
      searchText: "",
      searchData: []
    });
  }

  render() {
    const { searchText, searchData } = this.state;
    const windowWidth = Dimensions.get('window').width;
    // console.log(this.props.navigation)
    // const state = this.props.navigation.getState();
    // console.log('All routes:', state.routes);
    // console.log('Current route:', state.routes[state.index]);

    const renderItem = ({ item }) => (
      <TouchableOpacity
        style={{ flex: 1, flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1 }}
        onPress={() => this.props.navigation.navigate('Home', { screen: 'Detail', params: { "id": item.id } })}
      >
        <Image source={{ uri: item.image ? item.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.imageView} />
        <Text style={styles.textView} >{item.book_name}</Text>
      </TouchableOpacity>
    );

    return (
      <View>
        <View style={styles.container}>
          <View style={styles.sectionStyle}>
            <Ionicons name="search" size={20} color="gray" styles={styles.imageStyle} />
            <TextInput style={styles.searchTextStyle}
              value={this.state.searchText}
              onChangeText={this.updateSearch}
              onFocus={this.onFocus}
              autoCompleteType='name' placeholder='Nhập từ khoá tim kiếm' />
            <TouchableOpacity styles={styles.imageCloseStyle}
              onPress={this.clearData}
            >
              <Ionicons name="close" size={20} color="gray" styles={styles.imageCloseStyle} />
            </TouchableOpacity>
          </View>
        </View>
        <ScrollView style={{
          position: 'absolute',
          left: -(windowWidth * 10 / 100),
          top: 33,
          width: windowWidth * 80 / 100
        }}>
          <FlatList
            data={searchData}
            renderItem={renderItem}
            keyExtractor={item => item.book_name}
          />
        </ScrollView>
      </View>
    )
  }
}

const styles = StyleSheet.create(
  {
    flatListStyle: {
      backgroundColor: '#fff'
    },
    container:
    {
      marginBottom: 0,
      shadowColor: 'purple',
      shadowRadius: 0,
      shadowOffset: {
        height: 0,
      },
      marginTop: 5
    },
    searchTextStyle: {
      // Setting up Hint Align center.
      marginLeft: 20,
      width: '70%'
    },
    sectionStyle: {
      flexDirection: 'row',
      backgroundColor: '#fff',
      // Setting up Hint Align center.
      // Setting up TextInput height as 50 pixel.
      height: 25,
      // Set border width.
      borderWidth: 2,
      // Set border Hex Color Code Here.
      borderColor: '#fff',
      // Set border Radius.
      borderRadius: 20,
      fontSize: 12,
      width: 250
    },
    imageStyle: {
      padding: 10,
      margin: 5,
      height: 25,
      width: 25,
      resizeMode: 'stretch',
      alignItems: 'center',
    },

    MainContainer: {

      justifyContent: 'center',
      flex: 1,
      margin: 5,
      marginTop: (Platform.OS === 'ios') ? 20 : 0,

    },

    imageView: {
      width: 70,
      height: 100,
      margin: 7,
      borderRadius: 7,
      marginLeft: 20
    },

    imageCloseStyle: {
      padding: 10,
      marginLeft: 40,
      height: 25,
      width: 25,
      resizeMode: 'stretch',
    },

    textView: {
      flex: 1,
      textAlignVertical: 'center',
      padding: 10,
      color: '#000',
      fontSize: 15

    }
  });

export default HeaderSearch;
