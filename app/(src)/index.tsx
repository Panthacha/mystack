import { Link } from "expo-router";
// 1. เพิ่ม Button เข้ามาในวงเล็บของ react-native
import { Button, Image, StyleSheet, Text, View } from "react-native";
import { mainStyles } from "../styles/style";

export default function Index() {
  return (
    <View style={mainStyles.container}> 
      
      <Text style={mainStyles.title}>Mobile App</Text>

      {/* 2. เปลี่ยนมาใช้ Button ตามสไลด์อาจารย์ */}
      <Link href='/education' push asChild>
        <Button title="Go to Education" />
      </Link>
      
      <Link href='/contact' push asChild>
        <Button title="See my Contact" />
      </Link>
      
      {/* รูปภาพเดิมของคุณครับ */}
      <Image 
        source={require('../images/image.webp')} 
        style={{ width: 200, height: 200, alignSelf: 'center', marginTop: 20 }} 
        resizeMode="contain"
      />

    </View>
  );
}

const myStlye = StyleSheet.create({
  title: {
    color: '#F00',
    fontSize: 32,
    textAlign: 'center'
  },
  header: {
    color: '#07F',
    fontSize: 28,
    fontStyle: 'italic',
  },
  ced: {
    fontFamily: 'arial',
    color: 'pink'
  }
});