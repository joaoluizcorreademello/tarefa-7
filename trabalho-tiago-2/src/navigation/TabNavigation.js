import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import HeroesView from "../views/HeroesView";
import AddHeroView from "../views/AddHeroView";
import TitleView from "../views/TitleView";

const Tab = createBottomTabNavigator();

export default function TabNavigation() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{
          headerTitleAlign: "center",
        }}
      >
        <Tab.Screen name="Heróis" component={HeroesView} />
        <Tab.Screen name="Adicionar" component={AddHeroView} />
        <Tab.Screen name="Título" component={TitleView} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}