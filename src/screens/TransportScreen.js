import React from 'react';
import { StyleSheet, View, Text, Button, ScrollView, SafeAreaView } from 'react-native';

class TransportScreen extends React.Component {
  constructor(props) {
    //constructor to set default state
    super(props);
    this.state = {
      username: '',
    };
  }
  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.padding}>
            <View>
              <Text style={styles.title}>MIỄN PHÍ VẬN CHUYỂN</Text>
              <Text style={styles.paragraph}>  Áp dụng đơn hàng tại nội thành Hồ Chí Minh và nội thành Hà Nội giá trị tư 150.000 VNĐ. Thời gian nhận hàng từ 1 - 3 ngày làm việc ( nội thành Hà Nội và Hồ Chí Minh ), 3 - 7 ngày làm việc ( nội thành Hà Nội và Hồ Chí Minh ) kể từ ngày có đủ sách.</Text>
              <Text style={styles.paragraph}>  Áp dụng đơn hàng tại ngoại thành Hồ Chí Minh, Hà Nội và tỉnh thành khác giá trị từ 250.000 VNĐ. Thời gian nhận hàng từ 3 - 7 ngày làm việc theo quy định về thời gian giao hàng của bưu điện.</Text>
              <Text style={styles.paragraph}> - Các quận nội thành Hồ Chí Minh: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, Tân Bình, Tân phú, Phú Nhuận, Bình Tân, Bình Thạnh</Text>
              <Text style={styles.paragraph}> - Các quận nội thành Hà Nội: Đống Đa, Thanh Xuân, Tây Hồ, Hoàng Mai, Hai Bà Trưng, Cầu Giấy, Ba Đình</Text>
            </View>
            <View>
              <Text style={styles.title}>GIAO HÀNG TRONG NƯỚC</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold'}]}>1. Chuyển tận nơi trong nội thành TP. Hồ Chí Minh:</Text>
              <Text style={styles.paragraph}> - Nhân viên giao hàng của Vinabook sẽ giao hàng tận nơi trong nội thành TP. Hồ Chí Minh từ 1 - 3 ngày làm việc kể từ ngày có đủ sách.</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold'}]}>2. Chuyển thường qua bưu điện</Text>
              <Text style={styles.paragraph}> - Hàng hóa được gửi theo đường bưu điện. Với cách này, quý khách sẽ nhận được hàng trong khoảng thời gian từ 3 - 7 ngày.</Text>
            </View>
            <View>
              <Text style={styles.title}>GIAO HÀNG QUỐC TẾ</Text>
              <Text style={[styles.paragraph, {fontWeight: 'bold'}]}>1. Chuyển phát nhanh DHL:</Text>
              <Text style={styles.paragraph}>  Hàng hóa được vận chuyển nhanh thông qua nhà cung cấp dịch vụ DHL. Với cách gửi này, quý khách sẽ nhận được hàng tận nhà trong khoảng từ 3 - 5 ngày.</Text>
            </View>
          </View>
        </ScrollView>
        <Button
          title="Back Home"
          onPress={() =>
            this.props.navigation.navigate('Cart', {
                userName: this.state.username,
                otherParam: '101',
            })
          }
          color="#df0101"
        />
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
    marginTop: 20,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },
  paragraph: {
    color: '#4b4f56',
    fontSize: 14,
    paddingLeft: 6,
    paddingRight: 6,
    marginTop: 2
  },
  padding: {
    padding: 10
  }
});

export default TransportScreen;
