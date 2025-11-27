import React from 'react';
import { StyleSheet, View, Text, Button, ScrollView, SafeAreaView, Image, TouchableOpacity } from 'react-native';
class GuideScreen extends React.Component {
   render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.padding}>
            <View>
              <Text style={styles.title}>HƯỚNG DẪN ĐẶT SÁCH</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold'}]}>Để đặt hàng nhanh chóng và hiệu quả nhất, Quý khách thực hiện theo các bước sau đây:</Text>
              <Text style={styles.paragraph}>- Đặt mua sản phẩm trên App Nhà xuất bản Tư pháp, xem lại giỏ hàng của bạn, hãy chắc chắn rằng tên sản phẩm, số lượng là chính xác với nhu cầu của bạn. Bạn cũng có thêm những sản phẩm khác vào chung giỏ để tiếp tục.</Text>
              <Text style={styles.paragraph}>- Điền các thông tin người mua hàng</Text>
              <Text style={styles.paragraph}>- Sau khi nhận được email phản hồi, Quý khách chuyển tiền vào tài khoản sau:</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Thanh toán bằng hình thức chuyển khoản</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Người nhận tiền: Hoàng Thùy Dương,</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Số TK: 12310001131315</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Tại Ngân hàng TMCP Đầu tư và phát triển Việt Nam (BIDV), chi nhánh Hà Nội.</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Số ĐT: 024.62632093, Mobile: 0918063757</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Thanh toán bằng hình thức COD</Text>
              <Text style={styles.paragraph}>- Nhà xuất bản Tư pháp sẽ nhận tiền của Qúy khách và chuyển hàng thông qua dịch vụ chuyển phát COD nhanh chóng và thuận tiện.</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Thanh toán bằng hình thức trực tiếp</Text>
              <Text style={styles.paragraph}>- Nhà xuất bản Tư pháp sẽ liên hệ với Quý khách để trao đổi phương thức thanh toán và vận chuyển cụ thể.</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Hotline: 0989.819.688 ( Nguyễn Văn Quang, Trưởng phòng Quản lý phát hành ).</Text>
            </View>
            {/* <View style={{flexDirection: 'column', alignItems: 'center'}}>
              <Text style={styles.title}>CHẤP NHẬN THANH TOÁN</Text>
              <View style={{flexDirection: 'row', paddingLeft: 30, paddingRight: 30, marginTop: 5}}>
                <Image source={require("../assets/logovisa.png")} style={styles.logoImages} />
                <Image source={require("../assets/mastercard.png")} style={styles.logoImages} />
                <Image source={require("../assets/logojcb.png")} style={styles.logoImages} />
              </View>
              <View style={{flexDirection: 'row', paddingLeft: 30, paddingRight: 30, marginTop: 5}}>
                <Image source={require("../assets/logovisa.png")} style={styles.logoImages} />
                <Image source={require("../assets/mastercard.png")} style={styles.logoImages} />
                <Image source={require("../assets/logojcb.png")} style={styles.logoImages} />
              </View>
              <Text style={styles.title}>THANH TOÁN AN TOÀN</Text>
              <View style={{flexDirection: 'row'}}>
                <Image source={require("../assets/logovisa.png")} style={styles.logoImages} />
                <Image source={require("../assets/mastercard.png")} style={styles.logoImages} />
                <Image source={require("../assets/logojcb.png")} style={styles.logoImages} />
              </View>
            </View> */}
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

export default GuideScreen;
