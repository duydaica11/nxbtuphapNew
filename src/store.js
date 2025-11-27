import { createStore } from 'state-pool';
import GLOBAL from "../../global"

// Create a global store
const globalStore = createStore();  // Create store for storing our state

// Define a global state variable (e.g., `user` and `count`)
globalStore.setState("isMoreInfo", false);
globalStore.setState("avatar", GLOBAL.userPicture);

export default globalStore;