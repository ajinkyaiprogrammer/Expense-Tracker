import { useEffect, useState } from "react";
import "./App.css";
import BalanceCard from "./components/balanceCard/BalanceCard";
import Header from "./components/header/Header";
import ProductList from "./components/products/ProductList";
import Sidebar from "./components/sideBar/Sidebar";
import ExpenseCharts from "./components/charts/ExpenseChart";
import LoginPage from "./components/login/Login/LoginPage";

const data = [
  // 2022
  {
    id: 1,
    date: "2022-01-12",
    title: "Grocery Store",
    description: "Weekly grocery stock up",
    price: 120.5,
  },
  {
    id: 2,
    date: "2022-02-14",
    title: "Gas Station",
    description: "Fuel for commuter car",
    price: 48.0,
  },
  {
    id: 3,
    date: "2022-03-10",
    title: "Internet Bill",
    description: "Monthly fiber subscription",
    price: 75.99,
  },
  {
    id: 4,
    date: "2022-04-18",
    title: "Coffee Shop",
    description: "Latte and pastry snack",
    price: 9.25,
  },
  {
    id: 5,
    date: "2022-05-16",
    title: "Restaurant",
    description: "Dinner with friends",
    price: 42.5,
  },
  {
    id: 6,
    date: "2022-06-08",
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    price: 65.2,
  },
  {
    id: 7,
    date: "2022-07-21",
    title: "Movie Theater",
    description: "Weekend movie tickets",
    price: 25.0,
  },
  {
    id: 8,
    date: "2022-08-11",
    title: "Gym Membership",
    description: "Monthly gym fee",
    price: 35.99,
  },
  {
    id: 9,
    date: "2022-09-05",
    title: "Pharmacy",
    description: "Medicine and health supplies",
    price: 18.75,
  },
  {
    id: 10,
    date: "2022-10-22",
    title: "Online Shopping",
    description: "Clothing purchase",
    price: 89.49,
  },
  {
    id: 11,
    date: "2022-11-13",
    title: "Mobile Bill",
    description: "Monthly mobile recharge",
    price: 22.0,
  },
  {
    id: 12,
    date: "2022-12-24",
    title: "Gift Store",
    description: "Holiday gifts purchase",
    price: 150.0,
  },

  // 2023
  {
    id: 13,
    date: "2023-01-09",
    title: "Grocery Store",
    description: "Weekly grocery stock up",
    price: 130.0,
  },
  {
    id: 14,
    date: "2023-02-12",
    title: "Gas Station",
    description: "Fuel for commuter car",
    price: 52.5,
  },
  {
    id: 15,
    date: "2023-03-14",
    title: "Internet Bill",
    description: "Monthly fiber subscription",
    price: 79.99,
  },
  {
    id: 16,
    date: "2023-04-15",
    title: "Coffee Shop",
    description: "Latte and pastry snack",
    price: 8.25,
  },
  {
    id: 17,
    date: "2023-05-17",
    title: "Restaurant",
    description: "Dinner with family",
    price: 56.0,
  },
  {
    id: 18,
    date: "2023-06-20",
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    price: 70.4,
  },
  {
    id: 19,
    date: "2023-07-08",
    title: "Streaming Service",
    description: "Monthly streaming subscription",
    price: 14.99,
  },
  {
    id: 20,
    date: "2023-08-28",
    title: "Gym Membership",
    description: "Monthly gym fee",
    price: 39.99,
  },
  {
    id: 21,
    date: "2023-09-11",
    title: "Pharmacy",
    description: "Healthcare essentials",
    price: 24.5,
  },
  {
    id: 22,
    date: "2023-10-05",
    title: "Online Shopping",
    description: "Electronics accessories",
    price: 112.0,
  },
  {
    id: 23,
    date: "2023-11-18",
    title: "Mobile Bill",
    description: "Monthly mobile recharge",
    price: 25.0,
  },
  {
    id: 24,
    date: "2023-12-26",
    title: "Travel Expense",
    description: "Holiday travel booking",
    price: 320.0,
  },

  // 2024
  {
    id: 25,
    date: "2024-01-10",
    title: "Grocery Store",
    description: "Weekly grocery stock up",
    price: 140.2,
  },
  {
    id: 26,
    date: "2024-02-13",
    title: "Gas Station",
    description: "Fuel for commuter car",
    price: 49.0,
  },
  {
    id: 27,
    date: "2024-03-14",
    title: "Internet Bill",
    description: "Monthly fiber subscription",
    price: 79.99,
  },
  {
    id: 28,
    date: "2024-04-19",
    title: "Coffee Shop",
    description: "Coffee and snacks",
    price: 11.5,
  },
  {
    id: 29,
    date: "2024-05-07",
    title: "Restaurant",
    description: "Weekend dinner outing",
    price: 64.99,
  },
  {
    id: 30,
    date: "2024-06-15",
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    price: 82.75,
  },
  {
    id: 31,
    date: "2024-07-22",
    title: "Movie Theater",
    description: "Cinema tickets and popcorn",
    price: 34.25,
  },
  {
    id: 32,
    date: "2024-08-09",
    title: "Gym Membership",
    description: "Monthly gym fee",
    price: 42.0,
  },
  {
    id: 33,
    date: "2024-09-12",
    title: "Pharmacy",
    description: "Prescription medicines",
    price: 29.99,
  },
  {
    id: 34,
    date: "2024-10-18",
    title: "Online Shopping",
    description: "Home office accessories",
    price: 145.0,
  },
  {
    id: 35,
    date: "2024-11-20",
    title: "Mobile Bill",
    description: "Monthly mobile recharge",
    price: 28.5,
  },
  {
    id: 36,
    date: "2024-12-29",
    title: "Gift Store",
    description: "Year-end gifts shopping",
    price: 210.75,
  },

  // 2025
  {
    id: 37,
    date: "2025-01-08",
    title: "Grocery Store",
    description: "Weekly grocery stock up",
    price: 150.0,
  },
  {
    id: 38,
    date: "2025-02-13",
    title: "Gas Station",
    description: "Fuel for commuter car",
    price: 45.0,
  },
  {
    id: 39,
    date: "2025-03-11",
    title: "Internet Bill",
    description: "Monthly fiber subscription",
    price: 84.99,
  },
  {
    id: 40,
    date: "2025-04-16",
    title: "Coffee Shop",
    description: "Latte and pastry snack",
    price: 10.25,
  },
  {
    id: 41,
    date: "2025-05-19",
    title: "Restaurant",
    description: "Lunch with coworkers",
    price: 38.5,
  },
  {
    id: 42,
    date: "2025-06-21",
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    price: 88.1,
  },
  {
    id: 43,
    date: "2025-07-05",
    title: "Streaming Service",
    description: "Video streaming subscription",
    price: 18.99,
  },
  {
    id: 44,
    date: "2025-08-14",
    title: "Gym Membership",
    description: "Monthly gym fee",
    price: 45.99,
  },
  {
    id: 45,
    date: "2025-09-09",
    title: "Pharmacy",
    description: "Medical supplies purchase",
    price: 31.25,
  },
  {
    id: 46,
    date: "2025-10-23",
    title: "Online Shopping",
    description: "New headphones purchase",
    price: 199.99,
  },
  {
    id: 47,
    date: "2025-11-15",
    title: "Mobile Bill",
    description: "Monthly mobile recharge",
    price: 30.0,
  },
  {
    id: 48,
    date: "2025-12-27",
    title: "Travel Expense",
    description: "Vacation hotel booking",
    price: 450.0,
  },

  // 2026
  {
    id: 49,
    date: "2026-01-12",
    title: "Grocery Store",
    description: "Weekly grocery stock up",
    price: 124.5,
  },
  {
    id: 50,
    date: "2026-02-14",
    title: "Gas Station",
    description: "Fuel for commuter car",
    price: 47.0,
  },
  {
    id: 51,
    date: "2026-03-16",
    title: "Internet Bill",
    description: "Monthly fiber subscription",
    price: 89.99,
  },
  {
    id: 52,
    date: "2026-04-15",
    title: "Coffee Shop",
    description: "Latte and pastry snack",
    price: 12.25,
  },
  {
    id: 53,
    date: "2026-05-18",
    title: "Restaurant",
    description: "Family dinner outing",
    price: 72.5,
  },
  {
    id: 54,
    date: "2026-06-10",
    title: "Electricity Bill",
    description: "Monthly electricity payment",
    price: 95.0,
  },
  {
    id: 55,
    date: "2026-07-08",
    title: "Movie Theater",
    description: "Movie night with snacks",
    price: 40.0,
  },
  {
    id: 56,
    date: "2026-08-13",
    title: "Gym Membership",
    description: "Monthly gym fee",
    price: 49.99,
  },
  {
    id: 57,
    date: "2026-09-17",
    title: "Pharmacy",
    description: "Medicines and supplements",
    price: 35.4,
  },
  {
    id: 58,
    date: "2026-10-20",
    title: "Online Shopping",
    description: "Office desk accessories",
    price: 175.75,
  },
  {
    id: 59,
    date: "2026-11-09",
    title: "Mobile Bill",
    description: "Monthly mobile recharge",
    price: 32.0,
  },
  {
    id: 60,
    date: "2026-12-22",
    title: "Gift Store",
    description: "Festival and holiday shopping",
    price: 260.0,
  },
];

function App() {
  const [newData, setNewData] = useState(data);

  const [user, setUser] = useState(() => {
    const saveUser = localStorage.getItem("userLoginData");
    return saveUser ? JSON.parse(saveUser) : null;
  });

  // function getUser(data) {
  //   setUser(data);
  // }

  useEffect(() => {
    if (user) {
      localStorage.setItem("userLoginData", JSON.stringify(user));
    } else {
      localStorage.removeItem("userLoginData");
    }
  }, [user]);

  const handleLogin = (userData) => setUser(userData);
  const handleLogout = () => setUser(null);

  const handleNewData = (newFormData) => {
    setNewData((prevData) => {
      return [
        {
          id: Date.now(),
          date: newFormData.date,
          title: newFormData.title,
          description: newFormData.description,
          price: parseFloat(newFormData.price),
        },
        ...prevData,
      ];
    });
  };

  const [inputText, setText] = useState(null);

  function setInputText(data) {
    setText(data);
    // console.log(data);
  }

  const checkInput = newData.filter((item) =>
    item.title.toLowerCase().includes(inputText?.toLowerCase() || ""),
  );
  // console.log(checkInput);

  return (
    <>
      {user ? (
        <div className="app-container">
          <div className="side-bar">
            <Sidebar onLogout={handleLogout} />
          </div>

          <div className="main-viewport">
            <Header handleChange={setInputText} />
            <BalanceCard onFormSubmit={handleNewData} data={newData} />
            <ProductList rows={checkInput} />
            <ExpenseCharts data={newData} />
          </div>
        </div>
      ) : (
        <LoginPage onSubmitData={handleLogin} />
      )}
    </>
  );
}

export default App;
