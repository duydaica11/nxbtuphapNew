import React from 'react';
import { StyleSheet, View, Text, Button, ScrollView, SafeAreaView, Image, TouchableOpacity } from 'react-native';

class AboutUsScreen extends React.Component {
  render() {
    return (
      <SafeAreaView style={styles.container}>
        <ScrollView>
          <View style={styles.padding}>
            <Text style={styles.titleTop}>GIỚI THIỆU TỔNG QUAN VỀ NHÀ XUẤT BẢN TƯ PHÁP</Text>
            <View>
              <Text style={styles.title}>1. Vị trí, chức năng</Text>
              <View>
                <Text style={styles.paragraph}>  - Ngày 08/9/2003, Bộ trưởng Bộ Tư pháp đã ban hành Quyết định số 396/2003/QĐ-BTP về việc thành lập Nhà xuất bản Tư pháp thuộc Bộ Tư pháp.</Text>
                <Text style={styles.paragraph}>  - Ngày 11/11/2015, Bộ trưởng Bộ Tư pháp đã ban hành Quyết định số 1988/QĐ-BTP quy định chức năng, nhiệm vụ, quyền hạn và cơ cấu tổ chức của Nhà xuất bản Tư pháp. Theo đó, Nhà xuất bản Tư pháp là đơn vị sự nghiệp công lập trực thuộc Bộ Tư pháp, hoạt động trong lĩnh vực xuất bản, có chức năng xuất bản các xuất bản phẩm nhằm phục vụ yêu cầu quản lý nhà nước của Bộ Tư pháp, nhu cầu nghiên cứu, tìm hiểu pháp luật, đào tạo, bồi dưỡng cán bộ pháp luật, tuyên truyền, phổ biến, giáo dục pháp luật, góp phần xây dựng Nhà nước pháp quyền xã hội chủ nghĩa Việt Nam.</Text>
                <Text style={styles.paragraph}>  Nhà xuất bản Tư pháp chịu sự quản lý, chỉ đạo trực tiếp của Bộ Tư pháp và chịu sự quản lý nhà nước về xuất bản của Bộ Thông tin và Truyền thông.</Text>
              </View>
            </View>
            <View>
              <Text style={styles.title}>2. Nhiệm vụ</Text>
              <View>
                <Text style={styles.paragraph}>  - Xây dựng, trình Bộ trưởng phê duyệt kế hoạch hoạt động dài hạn, 5 năm và hàng năm của Nhà xuất bản; tham gia xây dựng chiến lược, quy hoạch, kế hoạch phát triển dài hạn, 5 năm và hàng năm của ngành Tư pháp.</Text>
                <Text style={styles.paragraph}>  - Tổ chức xuất bản, phát hành các xuất bản phẩm sau:</Text>
                <View style={{marginLeft: 15}}>
                  <Text style={styles.paragraphDetail}>+ Sách, tài liệu về pháp luật;</Text>
                  <Text style={styles.paragraphDetail}>+ Sách nghiên cứu, hướng dẫn xây dựng về kỹ thuật lập pháp;</Text>
                  <Text style={styles.paragraphDetail}>+ Sách nghiệp vụ, giáo trình, tài liệu tham khảo dùng cho các cơ sở đào tạo chuyên ngành Luật;</Text>
                  <Text style={styles.paragraphDetail}>+ Sách văn hoá - xã hội;</Text>
                  <Text style={styles.paragraphDetail}>+ Từ điển pháp luật;</Text>
                  <Text style={styles.paragraphDetail}>+ Các loại biểu mẫu, giấy tờ, sổ sách về hộ tịch, quốc tịch, chứng thực, lý lịch tư pháp, nuôi con nuôi và giấy tờ khác theo quy định của pháp luật, phục vụ công tác quản lý nhà nước của Bộ;</Text>
                  <Text style={styles.paragraphDetail}>+ Các xuất bản phẩm khác phù hợp với tôn chỉ, mục đích, đối tượng phục vụ của Nhà xuất bản.</Text>
                </View>
                <Text style={styles.paragraph}>  - Thực hiện các hoạt động kinh doanh, dịch vụ theo quy định của pháp luật, phù hợp với tôn chỉ, mục đích và chức năng, nhiệm vụ, quyền hạn của Nhà xuất bản....</Text>
              </View>
            </View>
            <View>
              <Text style={styles.title}>3. Cơ cấu tổ chức</Text>
              <View>
                <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>  1. Cơ cấu tổ chức</Text>
                <View style={{marginLeft: 15}}>
                  <Text style={styles.paragraphDetail}>1.1. Lãnh đạo Nhà xuất bản gồm có Giám đốc và không quá 03 (ba) Phó Giám đốc.</Text>
                  <Text style={styles.paragraphDetail}>1.2. Các đơn vị trực thuộc Nhà xuất bản bao gồm:</Text>
                  <View style={{marginLeft: 0}}>
                    <Text style={styles.paragraphDetail}>- Phòng Tổng hợp - Hành chính;</Text>
                    <Text style={styles.paragraphDetail}> + Số điện thoại: 024.62632072/ 73/ 74.</Text>
                    <Text style={styles.paragraphDetail}>- Ban Biên tập;</Text>
                    <Text style={styles.paragraphDetail}> +  Số điện thoại: 024.62632084/ 85.</Text>
                    <Text style={styles.paragraphDetail}>- Phòng Quản lý phát hành;</Text>
                    <Text style={styles.paragraphDetail}> + Số điện thoại 024.62632078/ 79/ 80/ 93.</Text>
                    <Text style={styles.paragraphDetail}>- Phòng Tài chính - Kế toán;</Text>
                    <Text style={styles.paragraphDetail}> + Số điện thoại: 024.62632081/ 82/ 83.</Text>
                  </View>
                  <Text style={styles.paragraphDetail}>* Trụ sở: <Text style={[styles.paragraph, {fontWeight: 'bold', fontStyle: 'italic'}]}>Số 35 Trần Quốc Toản - Hoàn Kiếm - Hà Nội - Việt Nam</Text></Text>
                  <Text style={styles.paragraphDetail}>* Trung tâm Hỗ trợ xuất bản và phát hành sách pháp luật của Nhà xuất bản Tư pháp tại thành phố Hồ Chí Minh; Số ĐT: 028.62909088 - 0906056818</Text>
                </View>
              </View>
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
  titleTop: {
    alignItems: 'flex-start',
    marginTop: 5,
    marginBottom: 5,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#1a73e8'
  },
  title: {
    alignItems: 'flex-start',
    marginTop: 10,
    marginBottom: 10,
    fontWeight: 'bold',
    fontSize: 18,
    color: '#333',
  },
  paragraph: {
    color: '#4b4f56',
    fontSize: 13,
    marginTop: -5,
    padding: 5,
  },
  paragraphDetail: {
    color: '#4b4f56',
    fontSize: 13,
  },
  padding: {
    padding: 10,
  },
});

export default AboutUsScreen;
