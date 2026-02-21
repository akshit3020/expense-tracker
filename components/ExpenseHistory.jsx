import { useRouter } from "expo-router";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

export default function ExpenseHistory({ expenses, deleteExpense }) {
  const router = useRouter();

  if (!expenses.length) {
    return (
      <View className="mt-12 items-center">
        <Text className="text-gray-400 text-base">
          No expenditures yet
        </Text>
        <Text className="text-gray-500 text-sm mt-2">
          Start by adding your first transaction
        </Text>
      </View>
    );
  }

  return (
    <View className="flex-1 mt-4">

      {/* Section Header */}
      <View className="flex-row justify-between items-center mb-5">
        <Text className="text-white text-lg font-semibold tracking-wide">
          Recent Expenditure
        </Text>

        <TouchableOpacity
          onPress={() => router.push("/history")}
          className="px-3 py-1"
        >
          <Text className="text-indigo-400 text-sm font-medium">
            View All
          </Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={expenses}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        renderItem={({ item }) => {
          const formattedTime = new Date(item.time).toLocaleTimeString(
            "en-IN",
            { hour: "2-digit", minute: "2-digit" }
          );

          return (
            <View className="bg-[#111827] px-5 py-4 rounded-2xl mb-3 border border-gray-800">

              <View className="flex-row justify-between items-center">

                {/* Left */}
                <View>
                  <Text className="text-white font-semibold">
                    {item.title}
                  </Text>

                  <Text className="text-gray-500 text-xs mt-1">
                    {formattedTime}
                  </Text>
                </View>

                {/* Right */}
                <View className="items-end">

                  <Text className="text-red-400 font-semibold text-base">
                    - ₹ {item.amount.toLocaleString("en-IN", {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </Text>

                  <TouchableOpacity
                    onPress={() => deleteExpense(item)}
                    className="mt-2 bg-red-500/10 px-3 py-1 rounded-full"
                  >
                    <Text className="text-red-400 text-xs font-medium">
                      Remove
                    </Text>
                  </TouchableOpacity>

                </View>

              </View>

            </View>
          );
        }}
      />
    </View>
  );
}
