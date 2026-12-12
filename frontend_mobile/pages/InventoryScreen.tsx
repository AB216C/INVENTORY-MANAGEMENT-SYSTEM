import {View, Text, Pressable, StyleSheet} from 'react-native';

import {useState} from 'react';
import ProductScreen from './ProductScreen';
import AddProductScreen from './AddProductScreen';
import EditProductScreen from './EditProductScreen';
import {Product} from '../types/product';


interface InventoryScreenProps{
    onGoHome:() => void;
}


export default function InventoryScreen({onGoHome}:InventoryScreenProps)
{

    const [showProducts, setShowProducts] = useState(false);
    const [showAddProduct, setShowAddProduct] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product |null>(null);
    const [editMode, setEditMode] = useState(false);
    const [deleteMode, setDeleteMode] = useState(false);


    if(selectedProduct){
        return (
            <EditProductScreen

        product = {selectedProduct}
        onGoBack={()=>setSelectedProduct(null)}
        />);
    }
    if (showProducts) {
        return (
            <ProductScreen
                onGoBack={() => {
                    setShowProducts(false);
                    setEditMode(false);
                    setDeleteMode(false);
                }}
                viewMode="Inventory"
                editMode={editMode}
                deleteMode={deleteMode}
                onEditProduct={(product) => {
                    setSelectedProduct(product);
                    setShowProducts(false);
                }}
            />
        );
    }

    if(showAddProduct){
        return <AddProductScreen
            onGoBack={()=>setShowAddProduct(false)}
        />
    }
    
        return (

        <View  style={styles.container}>
            <Text  style={styles.title}>Inventory Management</Text>
            <Pressable 
            style={styles.backButton}
            onPress={onGoHome}
            >
            <Text> Back to IMS Dashboard </Text>
            </Pressable>


            <Text style={{fontWeight:'bold',marginBottom:10}}>Inventory Products</Text>

            <Pressable
                style={styles.button}
                onPress={() => {
                    setEditMode(false);
                    setShowProducts(true);
                }}
            >
                <Text style={styles.textButton}>View Products</Text>
            </Pressable>

            <Pressable  
                style={styles.button}
                onPress={()=>setShowAddProduct(true)}
                >
                <Text  style={styles.textButton}>Add Product</Text>
            </Pressable>

            <Pressable  
            style={styles.button}
            onPress={()=>{
                setEditMode(true);
                setShowProducts(true);
            }}
            
            >
                <Text  style={styles.textButton}>Update Product</Text>
            </Pressable>

            <Pressable  
                style={styles.button}
                onPress={()=>{
                    setEditMode(false);
                    setDeleteMode(true);
                    setShowProducts(true);
                }}
            >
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