import React, { useState, useEffect } from 'react';
import { SafeAreaView, Image, StyleSheet, View, Text, ScrollView, Button, TouchableOpacity, Dimensions, Platform, Linking } from 'react-native';
import Entypo from 'react-native-vector-icons/Entypo';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import FontAwesome5 from 'react-native-vector-icons/FontAwesome5';
import { NavigationContainer, useNavigation } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createDrawerNavigator } from '@react-navigation/drawer';

import HomeScreen from '../screens/HomeScreen';
import BookScreen from '../screens/BookScreen';
import DetailFieldScreen from '../screens/DetailFieldScreen';
import CategoryScreen from '@/screens/CategoryScreen';
import AboutUsScreen from '@/screens/AboutUsScreen';
import CartScreen from '@/screens/CartScreen';
import NewsScreen from '@/screens/NewsScreen';
import DetailNewsScreen from '@/screens/DetailNewsScreen';
import PersonalScreen from '@/screens/PersonalScreen';
import AddressScreen from '@/screens/AddressScreen';
import PayScreen from '@/screens/PayScreen';
import GuideScreen from '@/screens/GuideScreen';
import PersonalMain from '@/screens/PersonalMain';
import UpdatePassScreen from '@/screens/UpdatePassScreen';
import PersonalInfoScreen from '@/screens/PersonalInfoScreen';
import OrderScreen from '@/screens/OrderScreen';
import RegisterScreen from '@/screens/RegisterScreen';
import ForgetPasswordScreen from '@/screens/ForgetPasswordScreen';
import SearchScreen from '@/screens/SearchScreen';
import ConfirmScreen from '@/screens/ConfirmScreen';
import LinkWebsiteScreen from '@/screens/LinkWebsiteScreen';
import PaymentFormScreen from '@/screens/PaymentFormScreen'

import { NXBSERVER_URL } from '@/utility/constants';

import Ionicons from 'react-native-vector-icons/Ionicons';
import axios from "axios";
import { storeData, readData, currencyFormat, removeItemFromDictByValue, removeItemFromDictByKey, checkAuthorize } from "../utility/common";
const stylesGlobal = require('../styles');
import GLOBAL from '../../global.js'

import HeaderSearch from '../components/HeaderSearch'
import CustomSidebarMenu from '../components/CustomSidebarMenu'

const headerTextNxbNews = <View style={{ alignItems: "center", justifyContent: 'center', flex: 1 }}>
  <Text style={stylesGlobal.headerTextMain}>{`NHÀ XUẤT BẢN TƯ PHÁP`}</Text>
  <Text style={stylesGlobal.headerTextSub}>{`Judicial Publishing House`}</Text>
</View>

const headerTextNxb = <View style={{ alignItems: "center", justifyContent: 'center', width: "100%", }}>
  <Text style={stylesGlobal.headerTextMain}>{`NHÀ XUẤT BẢN TƯ PHÁP`}</Text>
  <Text style={stylesGlobal.headerTextSub}>{`Judicial Publishing House`}</Text>
</View>

const headerTextNxbWithSearch = (navigation) => {
  return <View style={{
    alignItems: "center", justifyContent: 'center', marginTop: 5, width: "100%"
  }}>
    <Text style={stylesGlobal.headerTextMain}>{`NHÀ XUẤT BẢN TƯ PHÁP`}</Text>
    <Text style={stylesGlobal.headerTextSub}>{`Judicial Publishing House`}</Text>
    <HeaderSearch style={{ marginTop: 10 }} navigation={navigation} />
  </View>
}

const headerRightButton = (navigation) => {
  return <TouchableOpacity onPress={() => navigation.navigate('AdvanceSearch')}>
    <Image
      style={stylesGlobal.headerRightButtonStyle}
      source={require("../assets/advance-search-copy.jpg")}
    />
  </TouchableOpacity>
}

const headerStyleHeight = 135

const headerLeftDrawer = (navigation) => {
  return <TouchableOpacity onPress={() => navigation.toggleDrawer()}>
    <Ionicons name="menu" size={25} color="#fff" />
  </TouchableOpacity>
}

const NewsStack = createStackNavigator();

function NewsStackScreen({ navigation }) {
  return (
    <NewsStack.Navigator
      initialRouteName="NewsList"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <NewsStack.Screen
        name="NewsList"
        component={NewsScreen}
        options={{
          title: 'Tin tức',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxbNews,
          headerLeft: () => headerLeftDrawer(navigation),
          headerRight: () => headerRightButton(navigation)
        }}
      />
      <NewsStack.Screen
        name="DetailNews"
        component={DetailNewsScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
        }}
      />
    </NewsStack.Navigator>
  );
}

const AccountStack = createStackNavigator();

function AccountStackScreen({ navigation }) {
  let initialRoute = checkAuthorize() ? "AccountDetail" : "Login"
  return (
    <AccountStack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <AccountStack.Screen
        name="Login"
        component={PersonalScreen}
        options={{
          title: 'Đăng nhập',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
      <AccountStack.Screen
        name="AccountDetail"
        component={PersonalMain}
        options={{
          title: 'Tài khoản',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
      <AccountStack.Screen
        name="Guide"
        component={GuideScreen}
        options={{
          title: 'Hướng dẫn chung',
          headerStyle: { height: headerStyleHeight },
        }}
      />
      <AccountStack.Screen
        name="UpdatePass"
        component={UpdatePassScreen}
        options={{
          title: 'Thay mật khẩu',
          headerStyle: { height: headerStyleHeight },
        }}
      />
      <AccountStack.Screen
        name="PersonalInfo"
        component={PersonalInfoScreen}
        options={{
          title: 'Thông tin tài khoản',
          headerStyle: { height: headerStyleHeight }
        }}
      />
      <AccountStack.Screen
        name="OrderList"
        component={OrderScreen}
        options={{
          title: 'Quản lý đơn hàng',
          headerStyle: { height: headerStyleHeight }
        }}
      />
      <AccountStack.Screen
        name="Register"
        component={RegisterScreen}
        options={{
          title: 'Đăng ký',
          headerStyle: { height: headerStyleHeight }
        }}
      />
      <AccountStack.Screen
        name="ForgetPassword"
        component={ForgetPasswordScreen}
        options={{
          title: 'Quên mật khẩu',
          headerStyle: { height: headerStyleHeight }
        }}
      />
    </AccountStack.Navigator>
  );
}

const CartStack = createStackNavigator();

function CartStackScreen({ navigation }) {
  return (
    <CartStack.Navigator
      initialRouteName="ShoppingCart"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <CartStack.Screen
        name="ShoppingCart"
        component={CartScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
      <CartStack.Screen
        name="Address"
        component={AddressScreen}
        options={{
          title: 'Nhập thông tin',
          headerStyle: { height: headerStyleHeight }
        }}
      />
      <CartStack.Screen
        name="Payment"
        component={PayScreen}
        options={{
          title: 'Thanh toán',
          headerStyle: { height: headerStyleHeight }
        }}
      />
      <CartStack.Screen
        name="Confirm"
        component={ConfirmScreen}
        options={{
          title: 'Xác nhận',
          headerStyle: { height: headerStyleHeight },
          headerLeft: () => null
        }}
      />
      <CartStack.Screen
        name="GuidePayment"
        component={GuideScreen}
        options={{
          title: 'Hướng dẫn thanh toán',
          headerStyle: { height: headerStyleHeight }
        }}
      />
    </CartStack.Navigator>
  );
}

const AboutUsStack = createStackNavigator();

function AboutUsStackScreen({ navigation }) {
  return (
    <AboutUsStack.Navigator
      initialRouteName="AboutUsStackScreen"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <AboutUsStack.Screen
        name="AboutUsStackScreen"
        component={AboutUsScreen}
        options={{
          title: 'Hướng dẫn chung',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
    </AboutUsStack.Navigator>
  );
}

const CategoryStack = createStackNavigator();

function CategoryStackScreen({ route, navigation }) {

  React.useEffect(() => {
    const unsubscribe = navigation.addListener('tabPress', e => {
      // Prevent default behavior
      // Do something manually
      GLOBAL.cateIdForScreen = 0
      if (route.name == "Category") {
        console.log(navigation.getState().routeNames)
        navigation.navigate("CategoryList")
      }

    });

    return unsubscribe;
  }, [navigation]);

  return (
    <CategoryStack.Navigator
      initialRouteName="CategoryList"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <CategoryStack.Screen
        name="CategoryList"
        component={CategoryScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerLeftContainerStyle: { margin: 5 },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxbWithSearch(navigation),
          headerLeft: () => headerLeftDrawer(navigation),
          headerRight: () => headerRightButton(navigation)
        }}
      />
      <CategoryStack.Screen
        name="DetailCategory"
        component={DetailFieldScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerLeftContainerStyle: { margin: 5 },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxbWithSearch(navigation),
          headerLeft: () => headerLeftDrawer(navigation),
          headerRight: () => headerRightButton(navigation)
        }}
      />
      <CategoryStack.Screen
        name="DetailBookCategory"
        component={BookScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitle: props => headerTextNxb,
        }}
      />
    </CategoryStack.Navigator>
  );
}

const HomeStack = createStackNavigator();

function HomeStackScreen({ navigation }) {
  return (
    <HomeStack.Navigator
      initialRouteName="HomeMain"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        headerTitleContainerStyle: { borderColor: '#df0101' }
      }}
    >
      <HomeStack.Screen
        name="HomeMain"
        component={HomeScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitleContainerStyle: {
            left: 0,
            right: 0,
            paddingHorizontal: 0, // This is the main fix
            marginHorizontal: 0,  // Sometimes margin needs to be zeroed too
          },
          headerLeftContainerStyle: { margin: 5 },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxbWithSearch(navigation),
          headerLeft: () => headerLeftDrawer(navigation),
          headerRight: () => headerRightButton(navigation)
        }}
      />
      <HomeStack.Screen
        name="Detail"
        component={BookScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitle: props => headerTextNxb
        }}
      />
      <HomeStack.Screen
        name="SpecialField"
        component={DetailFieldScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerLeftContainerStyle: { margin: 5 },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxbWithSearch(navigation),
          headerRight: () => headerRightButton(navigation)
        }}
      />
    </HomeStack.Navigator>
  );
}

const Tab = createBottomTabNavigator();

const TabStackScreen = ({ route, navigation }) => {

  return (

    <Tab.Navigator
      initialRouteName="Home"
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused
              ? 'home'
              : 'home-outline';
          } else if (route.name === 'News') {
            iconName = focused ? 'newspaper' : 'newspaper-outline';
          } else if (route.name === 'Category') {
            iconName = focused ? 'apps' : 'apps-outline';
          } else if (route.name === 'Cart') {
            iconName = focused ? 'cart' : 'cart-outline';
          } else if (route.name === 'Account') {
            iconName = focused ? 'person-circle' : 'person-circle-outline';
          }

          // You can return any component that you like here!
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
      tabBarOptions={{
        activeTintColor: 'red',
        inactiveTintColor: 'gray',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={{
          title: 'Trang chủ',
          headerShown: false, // still safe, though ignored in tab navigator
        }}
      />
      <Tab.Screen
        name="Category"
        component={CategoryStackScreen}
        options={{
          title: 'Danh mục',
          headerShown: false, // still safe, though ignored in tab navigator
        }}
      />
      <Tab.Screen
        name="Cart"
        component={CartStackScreen}
        options={{
          title: 'Giỏ hàng',
          headerShown: false, // still safe, though ignored in tab navigator
          // tabBarBadge: GLOBAL.cartCount
        }}
      />
      <Tab.Screen
        name="News"
        component={NewsStackScreen}
        options={{
          title: 'Tin tức',
          headerShown: false, // still safe, though ignored in tab navigator
        }}
      />
      <Tab.Screen
        name="Account"
        component={AccountStackScreen}
        options={{
          title: 'Tài khoản',
          headerShown: false, // still safe, though ignored in tab navigator
        }}
      />
    </Tab.Navigator>

  );
};

const SearchStack = createStackNavigator();

function SearchStackScreen({ navigation }) {
  return (
    <SearchStack.Navigator
      initialRouteName="AdvanceSearchScreen"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <SearchStack.Screen
        name="AdvanceSearchScreen"
        component={SearchScreen}
        options={{
          title: 'Tìm kiếm',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
      <SearchStack.Screen
        name="AdvanceSearchDetail"
        component={BookScreen}
        options={{
          title: '',
          headerStyle: { height: headerStyleHeight },
          headerTitle: props => headerTextNxb
        }}
      />
    </SearchStack.Navigator>
  );
}

const PaymentFormStack = createStackNavigator();

function PaymentFormStackScreen({ navigation }) {
  return (
    <PaymentFormStack.Navigator
      initialRouteName="PayFormDrawerScreen"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <PaymentFormStack.Screen
        name="PayFormDrawerScreen"
        component={PaymentFormScreen}
        options={{
          title: 'Hướng dẫn đặt Biểu mẫu, sổ hộ tịch.',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
    </PaymentFormStack.Navigator>
  );
}

const GuideStack = createStackNavigator();

function GuideStackScreen({ navigation }) {
  return (
    <GuideStack.Navigator
      initialRouteName="GuideDrawerScreen"
      screenOptions={{
        headerBackground: () => (
          <Image
            style={stylesGlobal.coverbackground}
            source={require("../assets/bg-color.jpg")}
          />
        ),
        headerTintColor: '#fff',
        headerTitleAlign: 'center',
        headerTitleStyle: {
          fontWeight: 'bold',
        }
      }}
    >
      <GuideStack.Screen
        name="GuideDrawerScreen"
        component={GuideScreen}
        options={{
          title: 'Hướng dẫn chung',
          headerStyle: { height: headerStyleHeight },
          headerTitleAlign: 'center',
          headerTitle: props => headerTextNxb,
          headerLeft: () => headerLeftDrawer(navigation)
        }}
      />
    </GuideStack.Navigator>
  );
}

const Drawer = createDrawerNavigator();

class ApplicationNavigator extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      categories: []
    };
  }

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get(NXBSERVER_URL + "/categories/")
      .then((res) => this.setState({ categories: res.data }))
      .catch((err) => console.log(err));
  };

  render() {
    const { categories } = this.state
    if (categories) {
      let categoryDrawHtml = <View></View>;
      categoryDrawHtml = categories.map((cate) => {
        return (
          <Drawer.Screen
            name={`abc${cate.id}`}
            component={TabStackScreen}
            options={{
              drawerLabel: cate.cate_name,
              // Section/Group Name
              groupName: 'Sách theo lĩnh vực',
              activeTintColor: '#e91e63',
              cateId: cate.id,
              screenName: "Category"
            }}
          />
        )
      })
      return (
        <NavigationContainer>
          <Drawer.Navigator
            initialRouteName="HomeDrawer"
            // For setting Custom Sidebar Menu
            drawerContent={(props) => <CustomSidebarMenu {...props} />}
            screenOptions={{ headerShown: false }}
          >
            <Drawer.Screen
              name="HomeDrawer"
              component={TabStackScreen}
              options={{
                drawerLabel: 'Trang chủ',
                // Section/Group Name
                groupName: 'Trang chính',
                activeTintColor: '#e91e63',
              }}
            />
            <Drawer.Screen
              name="AboutUs"
              component={AboutUsStackScreen}
              options={{
                drawerLabel: 'Giới thiệu',
                // Section/Group Name
                groupName: 'Trang chính',
                activeTintColor: '#e91e63',
                title: 'Hướng dẫn chung',
                headerLeft: () => headerLeftDrawer(navigation)
              }}
            />
            <Drawer.Screen
              name="AdvanceSearch"
              component={SearchStackScreen}
              options={{
                drawerLabel: 'Tìm kiếm',
                // Section/Group Name
                groupName: 'Trang chính',
                activeTintColor: '#e91e63',
                title: 'Tìm kiếm',
                headerLeft: () => headerLeftDrawer(navigation)
              }}
            />
            <Drawer.Screen
              name="GuideSearch"
              component={GuideStackScreen}
              options={{
                drawerLabel: 'Hưỡng dẫn đặt sách',
                // Section/Group Name
                groupName: 'Trang chính',
                activeTintColor: '#e91e63',
                title: 'Hưỡng dẫn đặt sách',
                headerLeft: () => headerLeftDrawer(navigation)
              }}
            />
            <Drawer.Screen
              name="PaymentFormSearch"
              component={PaymentFormStackScreen}
              options={{
                drawerLabel: 'Hướng dẫn đặt Biểu mẫu, sổ hộ tịch',
                // Section/Group Name
                groupName: 'Trang chính',
                activeTintColor: '#e91e63',
                title: 'Hướng dẫn đặt Biểu mẫu, sổ hộ tịch',
                headerLeft: () => headerLeftDrawer(navigation)
              }}
            />
            {categoryDrawHtml}
            <Drawer.Screen
              name="LinkWebsite"
              component={LinkWebsiteScreen}
              options={{
                drawerLabel: 'Nhà xuất bản Tư pháp',
                websiteUrl: 'https://nxbtuphap.moj.gov.vn',
                type: 2,
                // Section/Group Name
                groupName: 'Website',
                activeTintColor: '#e91e63',
                //title: 'https://nxbtuphap.moj.gov.vn',
                headerLeft: () => headerLeftDrawer(navigation)
              }}
            />
          </Drawer.Navigator>
        </NavigationContainer>
      )
    } else {
      return <View><Text>Loading..</Text></View>
    }

  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 0
  },
  headerStyle: {
    backgroundColor: '#f4511e',
  },
  logo: {
    marginRight: 15
  }
});

export default ApplicationNavigator;
