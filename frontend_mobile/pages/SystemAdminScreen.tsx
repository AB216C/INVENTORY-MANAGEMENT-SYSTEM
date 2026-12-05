import {View, Text, Pressable, StyleSheet} from 'react-native';
import {useState} from 'react';
import ProductScreen from './ProductScreen';

interface InventoryScreenProps{
    onGoHome:() => void;
}


export default function InventoryScreen({onGoHome}:InventoryScreenProps)
{
    const [showProducts, setShowProducts] = useState(false);
        
            if(showProducts){
        
                return (
                    <ProductScreen
                        onGoBack={()=>setShowProducts(false)}
                    
                    />
                );
            }
    return (

        <View  style={styles.container}>
            <Text  style={styles.title}>System Administration</Text>


            <Pressable 
            style={styles.backButton}
            onPress={onGoHome}
            >
            
                Back to IMS Dashboard
            </Pressable>


            <Text>Inventory Products</Text>

            <Pressable  style={styles.button}>
                <Text  
                style={styles.textButton}
                onPress={()=>setShowProducts(true)}
                >View Products</Text>
            </Pressable>

            <Pressable  style={styles.button}>
                <Text  style={styles.textButton}>Add Product</Text>
            </Pressable>

            <Pressable  style={styles.button}>
                <Text  style={styles.textButton}>Update Product</Text>
            </Pressable>

            <Pressable  style={styles.button}>
                <Text  style={styles.textButton}> Delete Product</Text>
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