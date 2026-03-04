import { useRouter } from "expo-router";
import React from "react";
import { Text, View } from "react-native";

export default function Index() {
  const router = useRouter();

  const featuredItems = [
    "Smashburger Deluxe",
    "Loaded Street Fries",
    "Crispy Chicken Tacos",
    "Spicy Garlic Wings",
    "Churro Bites",
  ];

  return (
    <View className="flex-1 bg-zinc-900 px-6 pt-20">
      {/* Food Truck Name & Tagline */}
      <Text className="text-4xl font-bold text-white mb-2">Midnight Bites</Text>
      <Text className="text-lg text-zinc-400 mb-6">
        Street food that hits different.
      </Text>

      {/* Intro Text */}
      <Text className=" text-base text-zinc-300 leading-6 mb-8">
        We serve bold, late night comfort food with a gourmet twist. From
        Smashburgers to Crispy Tacos, we've got it all.
      </Text>

      {/* Featured Menu Items */}
      <Text className="text-2xl font-semibold text-white mb-4">
        Featured Items
      </Text>

      <View className="mb-10">
        {featuredItems.map((item, index) => (
          <Text
            key={index}
            className="text-base text-zinc-200 bg-zinc-800 px-4 py-3 rounded-xl mb-3"
          >
            {item}
          </Text>
        ))}
      </View>
    </View>
  );
}
