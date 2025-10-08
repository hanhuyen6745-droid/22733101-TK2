import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_URL = 'https://68cccd58da4697a7f3039994.mockapi.io/api/uyen/Product';

export default function AddShoeScreen({ navigation }) {
  const [shoe, setShoe] = useState({
    productCode: '',
    productName: '',
    price: '',
    size: '',
  });

  const addShoe = async () => {
    if (!shoe.productCode || !shoe.productName || !shoe.price || !shoe.size) {
      Alert.alert('Thiếu thông tin', 'Vui lòng nhập đầy đủ và chọn size.');
      return;
    }

    try {
      await axios.post(API_URL, shoe);
      Alert.alert('Thành công', 'Đã thêm sản phẩm!');
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Lỗi', 'Không thể thêm sản phẩm.');
    }
  };

  const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>THÊM SẢN PHẨM MỚI</Text>

      <TextInput
        placeholder="Mã sản phẩm"
        style={styles.input}
        value={shoe.productCode}
        onChangeText={(text) => setShoe({ ...shoe, productCode: text })}
      />

      <TextInput
        placeholder="Tên sản phẩm"
        style={styles.input}
        value={shoe.productName}
        onChangeText={(text) => setShoe({ ...shoe, productName: text })}
      />

      <Text style={styles.label}>Chọn size</Text>
      <View style={styles.sizeContainer}>
        {sizes.map((sz) => (
          <TouchableOpacity
            key={sz}
            style={[
              styles.sizeButton,
              shoe.size === sz && styles.sizeSelected,
            ]}
            onPress={() => setShoe({ ...shoe, size: sz })}
          >
            <Text
              style={{
                fontWeight: 'bold',
                color: shoe.size === sz ? 'white' : '#333',
              }}
            >
              {sz}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        placeholder="Giá (VND)"
        style={styles.input}
        keyboardType="numeric"
        value={shoe.price}
        onChangeText={(text) => setShoe({ ...shoe, price: text })}
      />

      <TouchableOpacity style={styles.saveBtn} onPress={addShoe}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>THÊM SẢN PHẨM</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    borderBottomWidth: 1,
    borderColor: '#ccc',
    paddingBottom: 5,
  },
  label: {
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
  },
  sizeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  sizeButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    width: 55,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sizeSelected: {
    backgroundColor: '#28a745',
    borderColor: '#28a745',
  },
  saveBtn: {
    backgroundColor: '#28a745',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginTop: 15,
  },
});
