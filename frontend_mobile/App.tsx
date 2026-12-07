/**
 * Main Application Component:
 * Serves as the root component of the Inventory Management System.
 * Manages navigation between the main application screens using
 * React state and conditional rendering.
 */

import { StatusBar } from 'expo-status-bar';
import {useState} from 'react';

// Import the main application screens.
import HomeScreen from './pages/HomeScreen';
import InventoryScreen from './pages/InventoryScreen';
import CustomerScreen from './pages/CustomerScreen';
import ReceivingScreen from './pages/ReceivingScreen';
import SupplierScreen from './pages/SupplierScreen';
import SystemAdminScreen from './pages/SystemAdminScreen';

export default function App() {

  // Navigation State
  // Track the currently displayed screen.
  const [currentScreen, setCurrentScreen] = useState('Home');
  


  return(
    <>
    {/* Display the Home Screen and provide navigation to application sections. */}
        {currentScreen === 'Home' ? 
        (
            <HomeScreen
                  onOpenCustomer={()=>setCurrentScreen('Customer')}
                  onOpenSupplier={()=>setCurrentScreen('Supplier')}
                  onOpenReceiving={()=>setCurrentScreen('Receiving')}
                  onOpenInventory={()=>setCurrentScreen('Inventory')}
                  onOpenSystemAdmin={()=>setCurrentScreen('SystemAdmin')}
            />
         // Navigate to the selected application section.
        ):currentScreen=== 'Customer' ? (<CustomerScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Supplier' ? (<SupplierScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Receiving' ? (<ReceivingScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Inventory' ? (<InventoryScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):(<SystemAdminScreen onGoHome={()=>setCurrentScreen('Home')}/>
        )}

        {/* Use Expo's StatusBar component to automatically adjust its appearance to the device theme. */}
        <StatusBar style="auto"/>
    </>
  );

}
