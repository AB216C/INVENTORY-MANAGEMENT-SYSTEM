import {useEffect, useState} from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View,Pressable} from 'react-native';
import {Product} from '../types/product';
import {getProducts} from '../services/productService';
import {deleteProduct} from '../services/productService';

interface ProductsScreenProps{
    onGoBack: () => void;
    onEditProduct?:(product:Product)=>void;
    onBuyProduct?:(product:Product)=>void;
    editMode?:boolean;
    deleteMode?:boolean;
    viewMode?:'SystemAdmin'| 'Customer'| 'Supplier'| 'Inventory'| 'Receiving';
}

export default function ProductsScreen({
    onGoBack,
    onEditProduct,
    onBuyProduct,
    editMode=false,
    deleteMode=false,
    viewMode = 'SystemAdmin'
}:ProductsScreenProps)


{
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    const [deleteMessage, setDeleteMessage] = useState('');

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


    async function handleDeleteProduct(productId:string){
        try{

            await deleteProduct(productId);
            setProducts(products.filter(
                product => product.product_id !== productId
            ));

            setDeleteMessage('Product deleted successfully');

        }

        catch(error){
            console.error('Delete product error occured',error);
            setDeleteMessage('Unable to delete product.');

        }
    }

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
            {deleteMessage!==''&&
            (
                <Text style={{fontSize:17, fontWeight:'bold', marginBottom:10, color:'#ab9f9f' }} >
                    {deleteMessage};
                </Text>
            )}
            <Pressable
            style={styles.backButton}
            onPress={onGoBack}>
                <Text style={styles.backButtonText}> Back to Department</Text>
            </Pressable>
            <Text  style={{fontSize:17, fontWeight:'bold', marginBottom:12}}>Total Products:{products.length} </Text>

            <FlatList 
            data={products}
            keyExtractor={(item)=>item.product_id}
            
            renderItem={({item})=> (
            <View style={styles.product}>
                <Text style={{fontSize:17, fontWeight:'bold'}}>
                    {item.prod_name}
                </Text>

                <Text>SKU: {item.sku}</Text>

                {viewMode !== 'Supplier'&& (
                        <Text>Price: ${item.prod_price}</Text>
                )}

                {/* Allow users to expand or collapse product information. */}
                <Pressable onPress={() => setSelectedProduct(
                    selectedProduct === item.product_id
                        ? null
                        : item.product_id
                )}>
                    <Text style={styles.detailsButton}>
                        {selectedProduct === item.product_id
                            ? 'Hide Details'
                            : 'View Details'}
                    </Text>
                </Pressable>

                {/* Allow customers and administrators to purchase products directly. */}

                {viewMode !== 'Supplier'&& onBuyProduct && (

                    <Pressable
                        onPress={() => onBuyProduct?.(item)}
                    >
                        <Text style={styles.buyButton}>Buy Product</Text>
                    </Pressable>

                )}

                {selectedProduct === item.product_id && (
                        <View>
                            <Text>Description: {item.description||'No description available'}</Text>
                            {(viewMode === 'SystemAdmin' || 
                            viewMode === 'Inventory'  ||
                            viewMode === 'Receiving')&& (
                                <Text>Reorder Level: {item.reorder_level}</Text>
                            )}
                        </View>
                    )
                }

                {editMode && onEditProduct&&(
                        <Pressable onPress={()=>onEditProduct(item)}>
                            <Text style={styles.detailsButton}>Edit Product</Text>
                        </Pressable>
                )}


                {deleteMode && 
                (viewMode ==='SystemAdmin' || viewMode === 'Inventory') && (
                <Pressable 
                    onPress={()=>handleDeleteProduct(item.product_id)}
                >
                    <Text style={styles.deleteButton}>Delete Product</Text>
                </Pressable>
                )}
            
            </View>
            )}
            
            />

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
        color:'#FFFFFF'
    },

    product:{
        width:'100%',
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
        fontWeight:'600',

    },
    detailsButton:{
        color:'#176b45',
        fontWeight:'bold',
        marginTop:10,
        marginBottom:8,
    },

        deleteButton:{
        color:'#9f0e0e',
        fontWeight:'bold',
        marginTop:10,
        marginBottom:8,
    },
    buyButton: {
        color: '#176B45',
        fontWeight: 'bold',
        marginTop: 10,
        marginBottom: 8,
    },
})