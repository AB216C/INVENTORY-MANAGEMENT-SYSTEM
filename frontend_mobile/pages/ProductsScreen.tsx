import {useEffect, useState} from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View,Pressable
} from 'react-native';
import {Product} from '../types/product';
import {getProducts} from '../services/productService';


interface ProductsScreenProps{
    onGoHome: () => void;
}

export default function ProductsScreen({onGoHome}:ProductsScreenProps)
{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(()=>{
        async function loadProducts(){
            try
            {
                const data = await getProducts();

                setProducts(data);
            } 
            catch(err)
            {
                console.error('Product loading error:', err)
                setError('Unable to load products')
            }
            finally
            {
                setLoading(false);
            }
        }

        loadProducts();

    }, []);

    if (loading) 
        {
            return <ActivityIndicator size="large"/>;
        }

    if (error)
        {
            return <Text>{error}</Text>
        }


    return(
        <View style={styles.container}>
            <Text style={styles.title}>Products</Text>
            <Pressable
            style={styles.backButton}
            onPress={onGoHome}>
                <Text style={styles.backButtonText}> Back to IMS Dashboard</Text>
            </Pressable>
            <Text  style={{fontSize:17, fontWeight:'bold', marginBottom:12}}>Total Products:{products.length} </Text>

            <FlatList
            data = {products}
            keyExtractor={(item)=>item.product_id}
            renderItem={({item})=>(
                <View style={styles.product}>
                    <Text style={{fontSize:17, fontWeight:'bold'}}>{item.prod_name}</Text>
                    <Text>SKU:{item.sku} </Text>
                    <Text>Price: ${item.prod_price}</Text>
                    <Text>Reorder Level: {item.reorder_level}</Text>
                </View>
            )}/>

        </View>

    );
}

const styles = StyleSheet.create({

    container:{
        flex:1,
        padding:15,
        backgroundColor:'#176B45'
    },
    title:{
        fontSize:28,
        fontWeight:'bold',
        marginBottom:10,
        color:'#202820'
    },

    product:{
        width:'100',
        backgroundColor:'#FFFFFF',
        padding:14,
        marginBottom:12,
        borderRadius:8,
        borderWidth:1,
        borderColor:'#DDDDDD'

    },
    backButton: {
        backgroundColor: '#F4C542',
        padding:12,
        marginTop:10,
        marginBottom:20,
        borderRadius:6,
        alignSelf: 'flex-start',

    },
    backButtonText: {
        color:'#202820',
        fontSize:15,
        fontWeight:600,

    },

});