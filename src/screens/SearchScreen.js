import React from 'react';
import { StyleSheet, View, Text, FlatList, Image, TouchableOpacity, TextInput, Dimensions, ScrollView, SafeAreaView } from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from "axios";
import RadioForm, { RadioButton, RadioButtonInput, RadioButtonLabel } from 'react-native-simple-radio-button';
import { NXBSERVER_URL } from '@/utility/constants';
class SearchScreen extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      // Set your state here
      data: [],
      searchData: [],
      value3Index: 0
    }
  }

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get("/books/")
      .then((res) => {
        this.setState({ data: res.data })
      }).catch((err) => console.log(err));
  };


  updateSearch = (searchText) => {
    let { data, value3Index } = this.state
    let newData = []
    if (data) {
      if (value3Index == 0) {
        newData = this.state.data.filter(x => (x.book_name.toLowerCase().indexOf(searchText.toLowerCase()) > -1)).splice(0, 30)
      } else if (value3Index == 1) {
        newData = this.state.data.filter(x => (x.author.toLowerCase().indexOf(searchText.toLowerCase()) > -1)).splice(0, 30)
      }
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
    const { searchText, searchData, data } = this.state;

    if (!data) {
      return (
        <View></View>
      )
    }
    const windowWidth = Dimensions.get('window').width;

    const renderItem = ({ item }) => (
      <TouchableOpacity
        style={{ flex: 1, flexDirection: 'row', backgroundColor: '#fff', borderBottomWidth: 1 }}
        onPress={() => this.props.navigation.navigate('AdvanceSearchDetail', { "id": item.id, "isBieuMau": false })}
      >
        <Image source={{ uri: item.image ? item.image_data.upload : null }} defaultSource={require("../assets/HthptLhs.jpg")} style={styles.imageView} />
        <View style={styles.textView}>
          <Text style={styles.textView} >Tên sách: {item.book_name}</Text>
          <Text style={styles.textView} >Tác giả: {item.author}</Text>
        </View>
      </TouchableOpacity>
    );

    const radio_props = [
      { label: 'Tên sách', value: 0 },
      { label: 'Tác giả', value: 1 }
    ];

    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View>
            <View>
              <Text style={styles.title}>Tìm kiếm nâng cao</Text>
              <View style={styles.alignMid}>
                <View style={styles.sectionStyle}>
                  <Ionicons name="search" size={20} color="gray" styles={styles.imageStyle} />
                  <TextInput style={styles.searchTextStyle}
                    value={this.state.searchText}
                    onSubmitEditing={(event) => { this.updateSearch(event.nativeEvent.text) }}
                    onChangeText={(text) => this.setState({ searchText: text })}
                    autoCompleteType='name' placeholder='Nhập từ khoá tim kiếm' />
                  <View styles={styles.imageCloseStyleSection}>
                    <TouchableOpacity styles={styles.imageCloseStyle}
                      onPress={this.clearData}
                    >
                      <Ionicons name="close" size={20} color="gray" styles={styles.imageCloseStyleIcon} />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View style={styles.radioSection}>
                <RadioForm
                  initial={0}
                  formHorizontal={true}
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
                          labelStyle={{ fontSize: 13 }}
                          labelWrapStyle={{}}
                        />
                      </RadioButton>
                    ))
                  }
                </RadioForm>
              </View>
              <ScrollView style={{
                marginTop: 10
              }}>
                <FlatList
                  data={searchData}
                  renderItem={renderItem}
                  keyExtractor={item => item.book_name}
                />
              </ScrollView>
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
    backgroundColor: '#fff',
    justifyContent: 'center'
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
  paragraph: {
    color: '#4b4f56',
    fontSize: 13,
    padding: 6,
  },
  logoImages: {
    flex: 1,
    height: 60,
    width: 20,
    borderColor: '#f1f1f1',
    borderWidth: 2,
    margin: 5,
    resizeMode: 'stretch'
  },
  buttonStyle: {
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
    paddingLeft: 10,
    paddingRight: 10,
    fontSize: 16,
  },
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
    width: '90%',
    textAlign: 'center'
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
    height: 25,
    width: 25,
    resizeMode: 'stretch'
  },
  imageCloseStyleSection: {
    width: '100%',
    justifyContent: 'flex-end',
  },

  textView: {
    flex: 1,
    textAlignVertical: 'center',
    padding: 10,
    color: '#000',
    fontSize: 15

  },

  alignMid: {
    alignItems: 'center'
  },
  radioStyle: {
    backgroundColor: '#fff'
  },
  radioSection: {
    marginTop: 10,
    marginLeft: 10,
    marginRight: 10
  }
});

export default SearchScreen;
