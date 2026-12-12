import {View, Text, Pressable, StyleSheet} from 'react-native';

import {useState} from 'react';
import ProductScreen from './ProductScreen';
import AddSupplierScreen from './AddSupplierScreen';
import SupplierInfoScreen from './SupplierInfoScreen';
import {Product} from '../types/product';
import PurchaseScreen from './PurchaseScreen';


//Supplier

interface SupplierScreenProps{
    onGoHome:() => void;
}


export default function SupplierScreen({onGoHome}:SupplierScreenProps)
{

        const [showProducts, setShowProducts] = useState(false);
        const [showAddSupplier, setShowAddSupplier]=useState(false);
        const [showSupplierInfo, setShowSupplierInfo]=useState(false);

        //Purchase Navigation: Store the selected product and control the purchase screen

        const [showPurchase, setShowPurchase] = useState(false);
        const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);


        //Product Information Navigation
        if(showProducts){
    
            return (
                <ProductScreen
                    onGoBack={()=>setShowProducts(false)}
                    viewMode="Supplier"
                    onBuyProduct={(product)=>{
                        setSelectedProduct(product);
                        setShowProducts(false);
                        setShowPurchase(true);
                    }}
                
                />
            );
        }

         //Supplier Registration Navigation

        if(showAddSupplier) {
            return (
                <AddSupplierScreen
                    onGoBack={()=>setShowAddSupplier(false)}
                />
            );

        }

        //Supplier Information Navigation
        if(showSupplierInfo){
            return(
                <SupplierInfoScreen
                    onGoBack={()=> setShowSupplierInfo(false)}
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
            <Text  style={styles.title}>Supplier Management</Text>


            <Pressable 
            style={styles.backButton}
            onPress={onGoHome}
            >
            
                <Text>Back to IMS Dashboard</Text>
            </Pressable>
            <Pressable  
                style={styles.button}
                onPress={()=>setShowProducts(true)}

            >
                <Text  style={styles.textButton}>View Products</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={()=> setShowAddSupplier(true)}
            >
                <Text  style={styles.textButton}>Register as Supplier</Text>
            </Pressable>

            <Pressable
                style={styles.button}
                onPress={()=> setShowSupplierInfo(true)}
            >
                <Text  style={styles.textButton}>My Supplier Information</Text>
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