'use strict';
import { StyleSheet } from 'react-native';

module.exports = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#f1f1f1'
    // fontFamily: "Myriad Pro Regular"
  },
  title: {
    color: '#616770',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  paragraph: {
    color: '#4b4f56',
    fontSize: 13,
    alignItems: 'baseline',
    alignContent: 'space-between',
    height: 40
  },
  productBooks: {
    flex: 1,
    width: 105,
    flexDirection: 'column',
    marginLeft: 7,
    marginRight: 7
  },
  logoImages: {
    width: 100,
    height: 150,
    alignItems: 'center',
    resizeMode: 'stretch'
  },
  productView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: -10
  },
  newPriceBooks: {
    color: '#FF0000',
    marginTop: 0,
    fontSize: 13,
    fontWeight: 'bold'
  },
  topPriceBooks: {
    color: 'black',
    paddingTop: 0,
    fontSize: 13,
    textDecorationLine: 'line-through'
  },
  viewAll: {
    marginTop: 6
  },
  arrow: {
    borderWidth: 1,
    borderColor: '#ffffff',
    width: 10,
    height: 1,
    marginTop: 15,
    marginBottom: 10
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
  collapse: {
    color: '#333',
    fontStyle: 'italic',
    textDecorationLine: 'underline',
    textAlign: 'right',
  },
  coverbackground: {
    width: "100%",
    height: "100%",
    resizeMode: 'stretch',
  },
  coverbackgroundWithInside: {
    width: "100%",
    height: "100%",
    resizeMode: 'stretch',
    justifyContent: "center",
    alignItems: 'center',
    position: 'absolute',
  },
  headerTextMain: {
    color: "#fff",
    fontWeight: "bold",
    textAlign: 'center'
  },
  headerTextSub: {
    color: "#fff",
    fontSize: 12,
    textAlign: 'center'
  },
  headerRightButtonStyle: {
    height: 20,
    width: 20,
    marginRight: 5
  }
});
