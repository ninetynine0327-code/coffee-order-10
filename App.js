import { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Pressable, ScrollView } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// ===== ตัวจัดการหน้าจอแบบ Stack (ขั้นที่ 2) =====
const Stack = createNativeStackNavigator();

// ===== ข้อมูลเมนู (ขั้นที่ 3) =====
const MENUS = [
  { id: 1, emoji: '☕', name: 'อเมริกาโน่', desc: 'กาแฟดำ เข้มข้น หอมกรุ่น', price: 45 },
  { id: 2, emoji: '🥛', name: 'ลาเต้', desc: 'กาแฟผสมนมสด นุ่มละมุน', price: 50 },
  { id: 3, emoji: '🍵', name: 'ชาเขียวนม', desc: 'มัทฉะแท้ หวานน้อยได้', price: 45 },
  { id: 4, emoji: '🍫', name: 'โกโก้เย็น', desc: 'โกโก้เข้ม ๆ ชื่นใจ', price: 40 },
];

// ===== หน้าจอที่ 1 : เมนู (ขั้นที่ 2–3) =====
function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.list}>
      <Text style={styles.hint}>แตะเมนูที่ต้องการเพื่อดูรายละเอียด</Text>
      {MENUS.map((item) => (
        <Pressable
          key={item.id}
          style={styles.card}
          onPress={() => navigation.navigate('Detail', { item: item })}
        >
          <Text style={styles.emoji}>{item.emoji}</Text>
          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.desc}>{item.desc}</Text>
          </View>
          <Text style={styles.price}>{item.price} ฿</Text>
        </Pressable>
      ))}
    </ScrollView>
  );
}

// ===== หน้าจอที่ 2 : รายละเอียด (ขั้นที่ 2–5) =====
function DetailScreen({ route, navigation }) {
  const item = route.params.item;

  // ===== จำนวนแก้ว (ขั้นที่ 4) =====
  const [qty, setQty] = useState(1);
  const total = item.price * qty;

  function plus() {
    if (qty < 10) {
      setQty(qty + 1);
    }
  }

  function minus() {
    if (qty > 1) {
      setQty(qty - 1);
    }
  }

  // ===== ฟังก์ชันสั่งซื้อ (ขั้นที่ 5) =====
  function order() {
    navigation.navigate('Order', {
      name: item.name,
      qty: qty,
      total: total,
    });
  }

  return (
    <View style={styles.page}>
      <Text style={styles.bigEmoji}>{item.emoji}</Text>
      <Text style={styles.title}>{item.name}</Text>
      <Text style={styles.desc}>{item.desc}</Text>
      <Text style={styles.priceTag}>ราคาแก้วละ {item.price} ฿</Text>

      {/* ===== ปุ่มเลือกจำนวน (ขั้นที่ 4) ===== */}
      <View style={styles.qtyRow}>
        <Pressable style={styles.qtyBtn} onPress={minus}>
          <Text style={styles.qtyBtnText}>–</Text>
        </Pressable>
        <Text style={styles.qty}>{qty}</Text>
        <Pressable style={styles.qtyBtn} onPress={plus}>
          <Text style={styles.qtyBtnText}>+</Text>
        </Pressable>
      </View>
      <Text style={styles.total}>รวม {total} ฿</Text>

      {/* ===== ปุ่มสั่งเลย (ขั้นที่ 5) ===== */}
      <Pressable style={styles.btn} onPress={order}>
        <Text style={styles.btnText}>สั่งเลย</Text>
      </Pressable>
      <Pressable onPress={() => navigation.goBack()}>
        <Text style={styles.link}>เลือกเมนูอื่น</Text>
      </Pressable>
    </View>
  );
}

// ===== หน้าจอที่ 3 : สรุปการสั่ง (ขั้นที่ 5) =====
function OrderScreen({ route, navigation }) {
  const name = route.params.name;
  const qty = route.params.qty;
  const total = route.params.total;

  return (
    <View style={styles.page}>
      <Text style={styles.bigEmoji}>✅</Text>
      <Text style={styles.title}>สั่งเรียบร้อย!</Text>
      <View style={styles.summary}>
        <Text style={styles.sumText}>เมนู : {name}</Text>
        <Text style={styles.sumText}>จำนวน : {qty} แก้ว</Text>
        <Text style={styles.sumTotal}>ยอดรวม : {total} ฿</Text>
      </View>
      <Text style={styles.desc}>กรุณารอรับเครื่องดื่มที่เคาน์เตอร์</Text>
      <Pressable style={styles.btn} onPress={() => navigation.popToTop()}>
        <Text style={styles.btnText}>กลับหน้าเมนู</Text>
      </Pressable>
    </View>
  );
}

// ===== แอปหลัก : รวมทุกหน้าจอ (ขั้นที่ 2–5) =====
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#6F4E37' },
          headerTintColor: '#FFFFFF',
          headerTitleAlign: 'center',
        }}
      >
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'NC Coffee' }} />
        <Stack.Screen
          name="Detail"
          component={DetailScreen}
          options={({ route }) => ({ title: route.params.item.name })}
        />
        {/* ===== หน้าจอที่ 3 (ขั้นที่ 5) ===== */}
        <Stack.Screen name="Order" component={OrderScreen} options={{ title: 'สรุปการสั่ง' }} />
      </Stack.Navigator>
      <StatusBar style="light" />
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#FFF8F0',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  btn: {
    width: '80%',
    backgroundColor: '#6F4E37',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  btnText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  screen: {
    flex: 1,
    backgroundColor: '#FFF8F0',
  },
  list: {
    padding: 16,
    gap: 12,
  },
  hint: {
    fontSize: 14,
    color: '#8D6E63',
    textAlign: 'center',
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
  },
  emoji: {
    fontSize: 36,
  },
  info: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  desc: {
    fontSize: 14,
    color: '#8D6E63',
  },
  price: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  bigEmoji: {
    fontSize: 80,
  },
  priceTag: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  qtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 24,
    marginTop: 8,
  },
  qtyBtn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    borderWidth: 2,
    borderColor: '#6F4E37',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyBtnText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
  qty: {
    minWidth: 60,
    fontSize: 40,
    fontWeight: 'bold',
    color: '#3E2723',
    textAlign: 'center',
  },
  total: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#3E2723',
  },
  link: {
    marginTop: 4,
    fontSize: 16,
    color: '#8D6E63',
    textDecorationLine: 'underline',
  },
  summary: {
    width: '85%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    gap: 8,
  },
  sumText: {
    fontSize: 18,
    color: '#3E2723',
  },
  sumTotal: {
    marginTop: 4,
    fontSize: 22,
    fontWeight: 'bold',
    color: '#6F4E37',
  },
});