import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet, Alert } from 'react-native';
import axios from 'axios';

const API_URL = 'https://68cccd58da4697a7f3039994.mockapi.io/api/uyen/Product';

export default function EditShoeScreen({ route, navigation }) {
  const { shoe } = route.params;
  const [edited, setEdited] = useState({ ...shoe });

  const updateShoe = async () => {
    try {
      await axios.put(`${API_URL}/${edited.id}`, edited);
      Alert.alert('Thành công', 'Đã cập nhật sản phẩm!');
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert('Lỗi', 'Không thể cập nhật.');
    }
  };

  return (
    <View style={styles.container}>
      {['productCode', 'productName', 'price', 'size'].map((field) => (
        <TextInput
          key={field}
          style={styles.input}
          value={edited[field]}
          onChangeText={(text) => setEdited({ ...edited, [field]: text })}
        />
      ))}

      <TouchableOpacity style={styles.saveBtn} onPress={updateShoe}>
        <Text style={{ color: 'white', fontWeight: 'bold' }}>Cập nhật</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginVertical: 8,
  },
  saveBtn: {
    backgroundColor: '#007bff',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginTop: 15,
  },
});
