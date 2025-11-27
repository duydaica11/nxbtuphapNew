import React from 'react';
import { StyleSheet, View, Text, ScrollView, SafeAreaView } from 'react-native';
export default class PaymentFormScreen extends React.Component {
   render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.padding}>
            <View>
              <Text style={styles.title}>HƯỚNG DẪN ĐẶT MUA BIỂU MẪU,{'\n'}SỔ HỘ TỊCH</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold'}]}>Để đặt hàng nhanh chóng và hiệu quả nhất, Quý khách thực hiện như sau:</Text>
              <Text style={styles.paragraph}>- Đầu mối liên hệ mua: Sở Tư pháp các tỉnh, TPTW và Phòng Tư pháp quận, huyện, TX, TP ( trên toàn quốc).</Text>
              <Text style={styles.paragraph}>- Liên hệ với bộ phận phụ trách Biểu mẫu, sổ hộ tịch của Nhà xuất bản Tư pháp theo số điện thoại:</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold',textAlign: 'center'}]}>024.62632079 - 024.62632086</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Hotline: 0989.819.688 ( Nguyễn Văn Quang, Trưởng phòng Quản lý phát hành ).</Text>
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
    backgroundColor: '#f1f1f1',
    justifyContent: 'center'
  },
  title: {
    alignItems: 'flex-start',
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
  padding: {
    padding: 10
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
    marginTop:10,
    paddingTop:10,
    paddingBottom:10,
    backgroundColor:'#df0101',
    borderRadius:10,
    borderWidth: 1,
    borderColor: '#fff'
  },
  buttonText: {
    color:'#fff',
    textAlign:'center',
    paddingLeft : 10,
    paddingRight : 10,
    fontSize: 16,
  }
});
