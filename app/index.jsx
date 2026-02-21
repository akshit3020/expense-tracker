import { useEffect, useState } from "react";
import {
  Keyboard,
  StatusBar,
  Text,
  TextInput,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ExpenseHistory from "../components/ExpenseHistory";
import { initDB } from "../database/db";
import {
  addExpenseDB,
  deleteExpenseDB,
  getExpensesDB
} from "../database/expenseService";


export default function Index() {

  useEffect(() => {
    initDB();
  }, []);
    
  // Header
  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  // expense item parameter
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const [expenses, setExpenses] = useState([]);

  const loadExpenses = () => {
  const data = getExpensesDB();
    setExpenses(data);
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Total Expenditure
  const [range, setRange] = useState("This Month");
  const ranges = ["Today", "This Week", "This Month", "This Year"];


  const addExpense = () => {
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now().toString(),
      title,
      amount: parseFloat(amount),
      category: "General",
      time: new Date().toISOString(),
    };

    addExpenseDB(newExpense);
    loadExpenses();

    setTitle("");
    setAmount("");

    Keyboard.dismiss()
  };

  const deleteExpense = (item) => {
    deleteExpenseDB(item.id);
    loadExpenses();
  };

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <SafeAreaView className="flex-1 bg-[#0B1120]">
        <StatusBar barStyle="light-content" backgroundColor="#0B1120" />

        <View className="flex-1 px-6 pt-6">

          {/* Header */}
          <View className="flex-row justify-between items-center mb-8">

            <View>
              <Text className="text-gray-400 text-sm tracking-wide">
                {formattedDate}
              </Text>

              <Text className="text-white text-3xl font-bold mt-1">
                Your Wallet
              </Text>
            </View>

            {/* Profile Avatar */}
            <TouchableOpacity className="h-12 w-12 rounded-full bg-indigo-600 items-center justify-center border border-indigo-500">
              <Text className="text-white font-semibold text-base">
                AK
              </Text>
            </TouchableOpacity>

          </View>

          {/* Add Expense */}
          <View className="bg-[#111827] p-6 rounded-3xl mb-6 border border-gray-800">
            <Text className="text-white text-lg font-semibold mb-5">
              Add Expense
            </Text>

            <TextInput
              placeholder="Title"
              placeholderTextColor="#6B7280"
              value={title}
              onChangeText={setTitle}
              className="bg-[#1F2937] text-white p-4 rounded-2xl mb-4"
            />

            <TextInput
              placeholder="Amount"
              placeholderTextColor="#6B7280"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              className="bg-[#1F2937] text-white p-4 rounded-2xl mb-6"
            />

            <TouchableOpacity
              onPress={addExpense}
              className="bg-indigo-600 p-4 rounded-2xl active:opacity-80"
            >
              <Text className="text-white text-center font-semibold text-base">
                Add Expense
              </Text>
            </TouchableOpacity>
          </View>

          {/* Total Expenditure */}
          <View className="bg-[#111827] p-6 rounded-3xl mb-6 border border-gray-800">

            <View className="flex-row justify-between items-center mb-5">
              <Text className="text-gray-400 text-sm tracking-wide">
                Total Expenditure
              </Text>
            </View>

            <Text className="text-white text-4xl font-bold mb-6">
              ₹ {total.toLocaleString("en-IN", {
              minimumFractionDigits: 2,
              maximumFractionDigits: 2,
              })}
            </Text>

            {/* Range Selector */}
            <View className="flex-row justify-between bg-[#1F2937] p-1 rounded-2xl">
              {ranges.map((item) => {
                const active = range === item;
                return (
                  <TouchableOpacity
                    key={item}
                    onPress={() => setRange(item)}
                    className={`flex-1 py-2 rounded-xl ${
                      active ? "bg-indigo-600" : ""
                    }`}
                  >
                    <Text
                      className={`text-center text-xs font-medium ${
                        active ? "text-white" : "text-gray-400"
                      }`}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </View>

          </View>

          <ExpenseHistory
            expenses={expenses}
            deleteExpense={deleteExpense} 
          />

        </View>
    </SafeAreaView>
  </TouchableWithoutFeedback>
  );
}
