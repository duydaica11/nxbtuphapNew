import { AppRegistry } from 'react-native';

import { name as appName } from './app.json';
import App from './src/App';
import axios from 'axios';

import { storeDataWithKey, readDataWithKey } from "./src/utility/common"
import { NXBSERVER_URL } from '@/utility/constants';

// axios.defaults.baseURL = 'http://192.168.55.131:8000/api';
axios.defaults.baseURL = `${NXBSERVER_URL}`
axios.defaults.timeout = 20000;

axios.interceptors.request.use(request => {
  console.log('Starting Request', JSON.stringify(request, null, 2))
  return request
})

if (__DEV__) {
  import('@/reactotron.config');
}

AppRegistry.registerComponent(appName, () => App);
