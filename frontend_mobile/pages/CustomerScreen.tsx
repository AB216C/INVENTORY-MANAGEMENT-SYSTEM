import {View, Text, Pressable, StyleSheet} from 'react-native';

import {useState} from 'react';
import ProductScreen from './ProductScreen';
import AddCustomerScreen from './AddCustomerScreen';
import CustomerInfoScreen from './CustomerInfoScreen';
import {Product} from '../types/product';
import PurchaseScreen from './PurchaseScreen';



interface CustomerScreenProps{
    onGoHome:() => void;
}


export default function CustomerScreen({onGoHome}:CustomerScreenProps)
{

        const [showProducts, setShowProducts] = useState(false);
        const [showAddCustomer, setShowAddCustomer]=useState(false);
        const [showCustomerInfo, setShowCustomerInfo]=useState(false);

        //Purchase Navigation: Store the selected product and control the purchase screen

        const [showPurchase, setShowPurchase] = useState(false);
        const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);


        //Product Information Navigation
        if(showProducts){
    
            return (
                <ProductScreen
                    onGoBack={()=>setShowProducts(false)}
                    viewMode="Customer"
                    onBuyProduct={(product)=>{
                        setSelectedProduct(product);
                        setShowProducts(false);
                        setShowPurchase(true);
                    }}
                
                />
            );
        }

         //Customer Registration Navigation

        if(showAddCustomer) {
            return (
                <AddCustomerScreen
                    onGoBack={()=>setShowAddCustomer(false)}
                />
            );

        }

        //Customer Information Navigation
        if(showCustomerInfo){
            return(
                <CustomerInfoScreen
                    onGoBack={()=> setShowCustomerInfo(false)}
                />
            );
        }

        //Purchase Navigation
        if(showPurchase&&selectedProduct){
            return (
                <PurchaseScreen 
                    product={selectedProduct}
                    onGoBack={()=>setShowPurchase(false)}
                />
            );
        }


    return (

        <View  style={styles.container}>
            <Text  style={styles.title}>Customer Management</Text>


            <Pressable 
            style={styles.backButton}
            onPress={onGoHome}
            >
            
                <Text>Back to IMS Dashboard</Text>
            </Pressable>


            <Text>Inventory Products</Text>

            <Pressable  
                style={styles.button}
                onPress={()=>setShowProducts(true)}

            >
                <Text  style={styles.textButton}>View Products</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={()=> setShowAddCustomer(true)}
            >
                <Text  style={styles.textButton}>Register as Customer</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={()=> setShowCustomerInfo(true)}
            >
                <Text  style={styles.textButton}>My Customer Information</Text>
            </Pressable>

        </View>

        
    )
}


const styles = StyleSheet.create({
    container:{

        flex:1,
        padding:15,
        backgroundColor:'#F0F5F1'

    },

    title:{
        fontSize:24,
        fontWeight: 'bold',
        color:'#176B45',
        marginBottom:15,

    },

    backButton:{

        backgroundColor:'#F4C542',
        padding:12,
        marginBottom:12,
        alignSelf:'flex-start',
        borderRadius:6,

    },

    button:{

        backgroundColor:'#176B45',
        padding:14,
        marginBottom:12,
        borderRadius:8,

    },

    textButton:{
        color:'#FFFFFF',
        fontWeight:'600',
        textAlign:'center',

    }
})