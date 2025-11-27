import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from "axios";
import moment from 'moment/min/moment-with-locales';

export const readData = async () => {
  let booksInCart = {}
  try {
    booksInCart = await AsyncStorage.getItem("booksInCart")
  } catch (e) {
    console.log("read data error")
    console.log(e)
  }

  return JSON.parse(booksInCart)
}

export const storeData = async (value) => {
  try {
    if (value == null || value == "") {
      value = {}
    }
    await AsyncStorage.setItem('booksInCart', JSON.stringify(value))
  } catch (e) {
    // saving error
    console.log(e)
  }
}

export const clearBookData = async () => {
  try {
    await AsyncStorage.removeItem('booksInCart')
  } catch (e) {
    // saving error
    console.log(e)
  }
}

export const readDataWithKey = async (key) => {
  let booksInCart = {}
  try {
    booksInCart = await AsyncStorage.getItem(key)
  } catch (e) {
    console.log("read data error")
    console.log(e)
  }

  return JSON.parse(booksInCart)
}

export const storeDataWithKey = async (key, value) => {
  try {
    if (value == null || value == "") {
      value = {}
    }
    await AsyncStorage.setItem(key, JSON.stringify(value))
  } catch (e) {
    // saving error
    console.log(e)
  }
}

export function currencyFormat(num) {
  return Number.parseFloat(num).toFixed(0).replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1.') + " đ"
}

export function removeItemFromDictByKey(dict, keyToDelete) {
  let newDict = {}
  Object.keys(dict).map((key) => {
    if (key != keyToDelete) {
      newDict[key] = dict[key];
    }
  });
  return newDict
}

export function checkNull(obj) {
  if (obj == null || obj == "") {
    return true
  }
  return false
}

export function checkAuthorize() {
  if (axios.defaults.headers.common.Authorization == null || axios.defaults.headers.common.Authorization == "") {
    return false
  } else {
    return true
  }
}

const DATE_FORMAT = 'dd. D MMM YYYY hh:mm'

export const toDateFormat = (timeStr, returnEmpty = false) => {
  moment.locale('vi');
  if (timeStr === null) {
    if (returnEmpty) {
      return ''
    } else {
      return new moment().format(DATE_FORMAT)
    }
  } else {
    return new moment(timeStr).format(DATE_FORMAT)
  }
}

// Function to sort ArrayList by asc order
export function sortListByKeyDesc(list, key) {
  //Sort ArrayList by ascending order
  list.sort(function (obj1, obj2) {
    // Ascending: first id less than the previous
    return obj2[key] - obj1[key];
  });
  return list
}

