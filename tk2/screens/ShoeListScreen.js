import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import axios from 'axios';

const API_URL = 'https://68cccd58da4697a7f3039994.mockapi.io/api/uyen/Product';

export default function ShoeListScreen({ navigation }) {
  const [shoes, setShoes] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', fetchShoes);
    return unsubscribe;
  }, [navigation]);

  const fetchShoes = async () => {
    try {
      const res = await axios.get(API_URL);
      setShoes(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const deleteShoe = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setShoes((prev) => prev.filter((item) => item.id !== id));
    } catch (err) {
      console.error('Xóa thất bại:', err);
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>{item.productName}</Text>
        <Text>Mã: {item.productCode}</Text>
        <Text>Giá: {item.price}</Text>
        <Text>Size: {item.color}</Text>
      </View>
      <View style={styles.btnGroup}>
        <TouchableOpacity
          style={styles.editBtn}
          onPress={() => navigation.navigate('EditShoe', { shoe: item })}
        >
          <Text style={{ color: 'white' }}>Edit</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteBtn}
          onPress={() => deleteShoe(item.id)}
        >
          <Text style={{ color: 'white' }}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.addBtn}
        onPress={() => navigation.navigate('AddShoe')}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>+ Thêm sản phẩm</Text>
      </TouchableOpacity>

      <FlatList
        data={shoes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f2f2f2', padding: 10 },
  item: {
    flexDirection: 'row',
    backgroundColor: 'white',
    padding: 15,
    marginVertical: 8,
    borderRadius: 10,
    elevation: 3,
  },
  name: { fontWeight: 'bold', fontSize: 16, marginBottom: 5 },
  btnGroup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  deleteBtn: {
    backgroundColor: 'red',
    borderRadius: 8,
    padding: 8,
  },
  editBtn: {
    backgroundColor: '#007bff',
    borderRadius: 8,
    padding: 8,
  },
  addBtn: {
    backgroundColor: '#28a745',
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
});
