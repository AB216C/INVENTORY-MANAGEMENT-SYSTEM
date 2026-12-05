import { StatusBar } from 'expo-status-bar';
import {useState} from 'react';

import HomeScreen from './pages/HomeScreen';
import InventoryScreen from './pages/InventoryScreen';
import CustomerScreen from './pages/CustomerScreen';
import ReceivingScreen from './pages/ReceivingScreen';
import SupplierScreen from './pages/SupplierScreen';
import SystemAdminScreen from './pages/SystemAdminScreen';

export default function App() {

  const [currentScreen, setCurrentScreen] = useState('Home');
  


  return(
    <>
        {currentScreen === 'Home' ? 
        (
            <HomeScreen
                  onOpenCustomer={()=>setCurrentScreen('Customer')}
                  onOpenSupplier={()=>setCurrentScreen('Supplier')}
                  onOpenReceiving={()=>setCurrentScreen('Receiving')}
                  onOpenInventory={()=>setCurrentScreen('Inventory')}
                  onOpenSystemAdmin={()=>setCurrentScreen('SystemAdmin')}
            />
        ):currentScreen=== 'Customer' ? (<CustomerScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Supplier' ? (<SupplierScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Receiving' ? (<ReceivingScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):currentScreen=== 'Inventory' ? (<InventoryScreen onGoHome={()=>setCurrentScreen('Home')}/>
        ):(<SystemAdminScreen onGoHome={()=>setCurrentScreen('Home')}/>
        )}

        <StatusBar style="auto"/>
    </>
  );

}
