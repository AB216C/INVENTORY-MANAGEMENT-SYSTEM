/**
 * Supplier Management Screen:
 * Provides access to supplier-related information and product
 * management navigation, with a callback to return to the
 * main Inventory Management System dashboard.
 */


import {View, Text, Pressable, StyleSheet} from 'react-native';
import {useState} from 'react';
import ProductScreen from './ProductScreen';

// Define the navigation callback required by this screen.
interface SupplierScreenProps{
    onGoHome:() => void;
}


export default function SupplierScreen({onGoHome}:SupplierScreenProps)
{
    // Navigation State
    // Track whether the product management screen should be displayed.
    const [showProducts, setShowProducts] = useState(false);
    
    // Product Screen Navigation
    // Display the product screen when the user selects View Products.
        if(showProducts){
    
            return (
                <ProductScreen
                    onGoBack={()=>setShowProducts(false)}
                    viewMode="Supplier"
                
                />
            );
        }

    // Supplier Management Interface
    // Render supplier-related options and navigation controls.
    return (

        <View  style={styles.container}>
            <Text  style={styles.title}>Supplier Management</Text>


            <Pressable 
            style={styles.backButton}
            onPress={onGoHome}
            >
            
                <Text>Back to IMS Dashboard</Text>
            </Pressable>


            <Text>Inventory Products</Text>

            <Pressable  style={styles.button}>
                <Text  
                style={styles.textButton}
                onPress={()=>setShowProducts(true)}
                >View Products</Text>
            </Pressable>

            <Pressable  style={styles.button}>
                <Text  style={styles.textButton}>View Supplier Information</Text>
            </Pressable>

        </View>

        
    )
}

//Screen Styling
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