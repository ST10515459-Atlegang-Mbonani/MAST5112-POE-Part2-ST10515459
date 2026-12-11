//MAST5112 - POE RESUBMISSION 
//ATLEGANG MBONANI 
//ST10515459 



import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, Alert, StyleSheet, ScrollView } from 'react-native';

const MenuItemCard = ({ item, onEdit, onDelete }) => (
  <View style={styles.card}>
    <Text style={styles.dishName}>{item.dishName}</Text>
    <Text style={styles.desc}>{item.description}</Text>
    <Text style={styles.meta}>{item.course}  •  R{item.price}</Text>
    <View style={styles.row}>
      <TouchableOpacity style={[styles.smallBtn, styles.editBtn]} onPress={() => onEdit(item)}>
        <Text style={styles.btnText}>Edit</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.smallBtn, styles.deleteBtn]} onPress={() => onDelete(item.id)}>
        <Text style={styles.btnText}>Delete</Text>
      </TouchableOpacity>
    </View>
  </View>
);

export default function App() {
  const [dishName, setDishName] = useState('');
  const [description, setDescription] = useState('');
  const [course, setCourse] = useState('');
  const [price, setPrice] = useState('');
  const [menuItems, setMenuItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [filterCourse, setFilterCourse] = useState('All');

  const clearForm = () => {
    setDishName(''); setDescription(''); setCourse(''); setPrice(''); setEditingId(null);
  };

  const validate = () => {
    if (!dishName.trim() || !description.trim() || !course.trim() || !price.trim()) {
      Alert.alert('Missing Fields', 'Please fill in all fields');
      return false;
    }
    if (isNaN(price) || parseFloat(price) <= 0) {
      Alert.alert('Invalid Price', 'Please enter a valid price greater than 0');
      return false;
    }
    return true;
  };

  const addItem = () => {
    if (!validate()) return;
    if (editingId) {
      setMenuItems(menuItems.map(item =>
        item.id === editingId ? { ...item, dishName, description, course: course.toUpperCase(), price } : item
      ));
      Alert.alert('Success', 'Dish updated successfully!');
    } else {
      setMenuItems([...menuItems, { id: Date.now().toString(), dishName, description, course: course.toUpperCase(), price }]);
      Alert.alert('Success', 'Dish added successfully!');
    }
    clearForm();
  };

  const startEdit = (item) => {
    setDishName(item.dishName);
    setDescription(item.description);
    setCourse(item.course);
    setPrice(item.price);
    setEditingId(item.id);
  };

  const deleteItem = (id) => {
    Alert.alert('Delete Item', 'Are you sure you want to delete this dish?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => {
            setMenuItems(menuItems.filter(item => item.id !== id));
            Alert.alert('Deleted', 'Dish removed from menu.');
        }}
      ]);
  };

  const filteredItems = menuItems.filter(item => {
    const matchesSearch = item.dishName.toLowerCase().includes(searchText.toLowerCase());
    const matchesCourse = filterCourse === 'All' || item.course.trim().toUpperCase() === filterCourse.trim().toUpperCase();
    return matchesSearch && matchesCourse;
  });

  const totalItems = menuItems.length;
  const averagePrice = totalItems === 0 ? '0.00' : (menuItems.reduce((sum, item) => sum + parseFloat(item.price || 0), 0) / totalItems).toFixed(2);
  const starterCount = menuItems.filter(i => i.course.trim().toUpperCase() === 'STARTER').length;
  const mainCount = menuItems.filter(i => i.course.trim().toUpperCase() === 'MAIN COURSE').length;
  const dessertCount = menuItems.filter(i => i.course.trim().toUpperCase() === 'DESSERT').length;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Chef's Menu Manager</Text>
      <Text style={styles.subHeader}>Atlegang Mbonani - ST10515459</Text>

      <Text style={styles.sectionTitle}>{editingId ? 'Edit Dish' : 'Add Dish'}</Text>
      <TextInput placeholder="Dish Name" value={dishName} onChangeText={setDishName} style={styles.input} />
      <TextInput placeholder="Description" value={description} onChangeText={setDescription} style={styles.input} />
      <TextInput placeholder="Course - Starter / Main Course / Dessert" value={course} onChangeText={setCourse} style={styles.input} />
      <TextInput placeholder="Price" value={price} onChangeText={setPrice} keyboardType="numeric" style={styles.input} />
      <TouchableOpacity style={styles.addBtn} onPress={addItem}>
        <Text style={styles.btnText}>{editingId ? 'Update Dish' : 'Add Dish'}</Text>
      </TouchableOpacity>
      {editingId && (
        <TouchableOpacity style={styles.cancelBtn} onPress={clearForm}>
          <Text style={styles.btnText}>Cancel Edit</Text>
        </TouchableOpacity>
      )}

      <Text style={styles.sectionTitle}>Search & Filter</Text>
      <TextInput placeholder="Search by dish name..." value={searchText} onChangeText={setSearchText} style={styles.input} />
      <View style={styles.row}>
        {['All', 'Starter', 'Main Course', 'Dessert'].map(c => (
          <TouchableOpacity key={c} style={[styles.filterBtn, filterCourse === c && styles.filterActive]} onPress={() => setFilterCourse(c)}>
            <Text style={styles.filterText}>{c}</Text>
          </TouchableOpacity>
        ))}
      </View>
      <TouchableOpacity style={styles.clearBtn} onPress={() => { setSearchText(''); setFilterCourse('All'); }}>
        <Text style={styles.btnText}>Clear Search & Filter</Text>
      </TouchableOpacity>

      <View style={styles.statsBox}>
        <Text style={styles.statsTitle}>Menu Statistics</Text>
        <Text>Total Menu Items: {totalItems}</Text>
        <Text>Average Price: R{averagePrice}</Text>
        <Text>Starters: {starterCount} | Main Courses: {mainCount} | Desserts: {dessertCount}</Text>
      </View>

      <Text style={styles.sectionTitle}>Menu List</Text>
      {filteredItems.length === 0 && <Text style={styles.empty}>No menu items found. Try clearing the search.</Text>}
      <FlatList data={filteredItems} keyExtractor={item => item.id} scrollEnabled={false}
        renderItem={({ item }) => <MenuItemCard item={item} onEdit={startEdit} onDelete={deleteItem} />} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  header: { fontSize: 26, fontWeight: 'bold', textAlign: 'center', marginTop: 20 },
  subHeader: { textAlign: 'center', color: '#666', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginTop: 16, marginBottom: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 10, padding: 12, marginBottom: 10 },
  addBtn: { backgroundColor: '#2e7d32', padding: 14, borderRadius: 10, alignItems: 'center' },
  cancelBtn: { backgroundColor: '#757575', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  clearBtn: { backgroundColor: '#757575', padding: 12, borderRadius: 10, alignItems: 'center', marginTop: 8 },
  btnText: { color: '#fff', fontWeight: 'bold' },
  row: { flexDirection: 'row', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 },
  filterBtn: { backgroundColor: '#e0e0e0', padding: 10, borderRadius: 20, marginBottom: 6 },
  filterActive: { backgroundColor: '#1565c0' },
  filterText: { fontWeight: 'bold' },
  statsBox: { backgroundColor: '#e3f2fd', padding: 14, borderRadius: 10, marginTop: 14 },
  statsTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6 },
  card: { backgroundColor: '#f5f5f5', padding: 14, borderRadius: 10, marginBottom: 10 },
  dishName: { fontSize: 17, fontWeight: 'bold' },
  desc: { color: '#555', marginVertical: 4 },
  meta: { fontWeight: 'bold', marginBottom: 8 },
  smallBtn: { padding: 10, borderRadius: 8, flex: 1, alignItems: 'center' },
  editBtn: { backgroundColor: '#1565c0' },
  deleteBtn: { backgroundColor: '#c62828' },
  empty: { textAlign: 'center', color: '#888', marginVertical: 12 },
});