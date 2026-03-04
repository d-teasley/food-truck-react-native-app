import React from "react";
import { ScrollView, Text, View } from "react-native";

export default function Menu() {
  const menuItems = [
    { name: "Smashburger Deluxe", price: "$12" },
    { name: "Loaded Street Fries", price: "$9" },
    { name: "Crispy Chicken Tacos", price: "$11" },
    { name: "Spicy Garlic Wings", price: "$13" },
    { name: "Churro Bites", price: "$6" },
  ];

  return (
    <ScrollView className="flex-1 bg-zinc-900 px-6 pt-20">
      <Text className="text-4xl font-bold text-white mb-2">Full Menu</Text>

      <Text className="text-lg text-zinc-400 mb-8">
        Fresh, bold flavors made to order.
      </Text>

      {/* Menu Items */}
      <View className="mb-10">
        {menuItems.map((item, index) => (
          <View key={index} className="bg-zinc-800 px-4 py-4 rounded-xl mb-4">
            <Text className="text-lg font-semibold text-white">
              {item.name}
            </Text>
            <Text className="text-zinc-400 mt-1">{item.price}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
