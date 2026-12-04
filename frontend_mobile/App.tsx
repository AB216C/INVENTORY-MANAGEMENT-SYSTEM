import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import {useState} from 'react';

import ProductsScreen from './pages/ProductsScreen';
import HomeScreen from './pages/HomeScreen';


export default function App() {

  const [currentScreen, setCurrentScreen] = useState('Home');
  return (
    <>

          {currentScreen === 'Home' ?
          (<HomeScreen 
          onOpenProducts ={() => setCurrentScreen('Products')}/>
          ):(
          <ProductsScreen
          onGoHome = {()=> setCurrentScreen('Home')}
          />)}
    
    <StatusBar style="auto"/>


    </>

  );
}
