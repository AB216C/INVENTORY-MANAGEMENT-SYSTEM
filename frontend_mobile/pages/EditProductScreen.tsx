/* EDIT PRODUCT SCREEN:
    Allows the System Administrator or authorized Inventory Staff 
    to modify existing product information in the Inventory Management System
*/
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {Product} from '../types/product';
import {updateProduct} from  '../services/productService';

import {useState} from 'react';

/*Define the product data and navigation callback received fromt the parent screen*/

interface EditProductScreenProps{
    product:Product;
    onGoBack:() => void;
}

/*Handle Product editing and submission of updated information to the backend*/
export default function EditProductScreen({product,onGoBack}:EditProductScreenProps){

    /*Form State: Initializes the form fields with existing
    product information so the user can modify the values*/
    const [sku, setSku] = useState(product.sku);
    const [prodName, setProdName] = useState(product.prod_name);
    const [description, setDescription] = useState(product.description || '');
    const [prodPrice, setProdPrice] = useState(product.prod_price);
    const [reorderLevel, setReorderLevel] = useState(String(product.reorder_level));
    //Stores the feedback messages after an update attempt
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');

    /*UPDATE PRODUCT: Collects the modified form values and sends them 
        to the backend using the product's xisting ID*/
    async function handleUpdateProduct(){
        const updatedProduct = {
            sku:sku,
            prod_name:prodName,
            description:description,
            prod_price:prodPrice,
            reorder_level:Number(reorderLevel)
        };
        //Clear previous feedback before submitting a new update
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const updated= await updateProduct(
                product.product_id,
                updatedProduct
            );
            //Display confirmation using updated product name
            setSuccessMessage( `${updated.prod_name} information has been updated successfully!`);

        }
        catch(error){
            console.error('Error updating product:', error);
            setErrorMessage( 'Unable to save prouct. Please try again');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Product</Text>
            {successMessage !== ''&&(
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )

            }
            <View style={styles.form}>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>SKU</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter SKU"
                        value = {sku}
                        onChangeText={setSku}            
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Product Name</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter Product Name"
                        value = {prodName}
                        onChangeText={setProdName}            
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Description</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter Description"
                        value = {description}
                        onChangeText={setDescription}
                        multiline            
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Product Price</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter Product Price"
                        value = {prodPrice}
                        onChangeText={setProdPrice}
                        keyboardType="decimal-pad"            
                    />
                </View>

                <View style={styles.formGroup}>
                    <Text style={styles.label}>Reorder Level</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter Reorder Level"
                        value = {reorderLevel}
                        onChangeText={setReorderLevel} 
                        keyboardType="numeric"           
                    />
                </View>

                <View style={styles.formGroup}>
            
                    <Pressable   style={styles.saveButton} onPress={handleUpdateProduct}>
                        <Text   style={styles.buttonText}>Upddate Product Information</Text>
                    </Pressable>

                    <Pressable  style={styles.backButton}  onPress={onGoBack}>
                        <Text   style={styles.buttonText}>Back to Inventory</Text>
                    </Pressable>
                </View>

            </View>

        </View>
    )
}

const styles = StyleSheet.create({

    container:{
        flex:1,
        backgroundColor:'#176B45',
        paddingHorizontal:20,
        paddingVertical:20,
    },

    title:{

        fontSize:26,
        fontWeight:'bold',
        color:'#FFFFFF',
        textAlign:'center',
        marginVertical:25,
    },

    form:{
        backgroundColor: '#FFFFFF',
        width:'100%',
        padding:20,
        borderRadius:12,
        alignSelf:'center',

    },
    formGroup: {
        backgroundColor: '#FFFFFF',
        padding:20,
        borderRadius:12,
        marginBottom:12,
        width:'100%',
        
    },
    label:{
        fontSize:15,
        fontWeight:'bold',
        color:'#176b45',
        marginBottom:6,
    },

    input:{

        width:'100%',
        borderWidth:1,
        borderColor:'#CCCCCC',
        borderRadius:7,
        padding:12,
        fontSize:15,
    },
    description:{
        height:80,
        textAlignVertical:"top",

    },

    saveButton:{
        backgroundColor:'#176B45',
        padding:14,
        borderRadius:8,
        alignItems:'center',
        marginTop:8,
    },

    backButton:{
        backgroundColor:'#F4C542',
        padding:14,
        borderRadius:8,
        alignItems:'center',
        marginTop:12,
        
    },

    buttonText:{

        fontSize: 16,
        fontWeight:'bold',
        color:"#FFFFFF"
    },

    successMessage:{
        backgroundColor:'#D1FAE5',
        color:'#065F46',
        padding:12,
        borderRadius:8,
        marginBottom:15,
        textAlign:'center',
        fontWeight:'bold'

    },
    errorMessage:{
        backgroundColor:'#d4cdcd',
        color:'#610f0f',
        padding:12,
        borderRadius:8,
        marginBottom:15,
        textAlign:'center',
        fontWeight:'bold'
    }

})