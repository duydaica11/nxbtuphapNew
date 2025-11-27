// Danh mục sách
import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, ScrollView, TouchableOpacity } from 'react-native';
import ToggleBox from 'react-native-togglebox';
import axios from "axios";
import Ionicons from 'react-native-vector-icons/Ionicons';

class FieldScreen extends React.Component {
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
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get("/categories/")
      .then((res) => {
        let categories = res.data.filter(x=> x.sub_category != null)
        let subcategories = res.data.filter(x=> x.sub_category == null)
        this.setState({
          categories: categories,
          subcategories: subcategories
        })
      })
      .catch((err) => console.log(err));
  };

  render() {
    let {categories, subcategories} = this.state;
    if(categories != undefined && subcategories != undefined) {
      return (
        <ScrollView>
        {
          categories.map((subcate) => {
            return (
              <ScrollView >
                <ToggleBox
                  label={subcate.cate_name}
                  arrowColor='#ff0000'
                  arrowSize={18}
                  arrowDownType='add-circle-outline'
                  arrowUpType='remove-circle-outline'
                  style={styles.label}
                >
                  <View style={styles.showLabel}>
                    {
                      subcategories.map((cate) => {
                        return (
                          <TouchableOpacity style={styles.labelTitle}>
                            <Text onPress={() =>this.props.navigation.navigate('DetailField')}>{cate.sub_title}</Text>
                            <View style={styles.lineView}></View>
                          </TouchableOpacity>
                          )
                        }
                      )
                    }
                  </View>
                </ToggleBox>
              </ScrollView>
            )
          })
        }
        </ScrollView>
      );
    }else{
      return <View></View>
    }
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff'
  },
  title: {
    color: '#616770',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 5,
    backgroundColor: '#f1f1f1',
  },
  label: {
    borderBottomColor: '#bdbdbd',
    borderBottomWidth: 1,
  },
  showLabel: {
    flexDirection: 'column',
    borderColor: '#bdbdbd',
    borderWidth: 1
  },
  labelTitle : {
    flex: 1,
    paddingTop: 10,
    paddingLeft: 50
  },
  lineView: {
    borderBottomColor: '#bdbdbd',
    borderBottomWidth: 1,
    marginTop: 10
  },
});

export default FieldScreen;
