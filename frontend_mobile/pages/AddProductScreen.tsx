/**
 * Add Product Screen: 
 * Provides a form for registering new Products by collecting
 * their personal and contact information and submitting it
 * to the backend through the Product service.
 */

import {View, Text, TextInput, Pressable, StyleSheet, Alert} from 'react-native';
import {createProduct} from '../services/productService';

import {useState} from 'react';


//Define the navigation callback required by this screen
interface AddProductScreenProps{
    onGoBack:() => void;
}

export default function AddProductScreen({onGoBack}:AddProductScreenProps){

    //Product form state
    //Store the values entered into the Product registration form
    const [sku, setSku] = useState('');
    const [prodName, setProdName] = useState('');
    const [description, setDescription] = useState('');
    const [prodPrice, setProdPrice] = useState('');
    const [reorderLevel, setReorderLevel] = useState('');

    //Form Feedback State
    //Store succes and eerror messages returned during registration
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');

    //Product Registration handler
    //Collect the form data and submit the new Product to the backend
    async function handleSaveProduct(){
        const newProduct = {
            sku:sku,
            prod_name:prodName,
            description:description,
            prod_price:prodPrice,
            reorder_level:Number(reorderLevel)
        };

        setSuccessMessage('');
        setErrorMessage('');

        try {
            const savedProduct = await createProduct(newProduct);
            //Display confirmation after successful registration
            setSuccessMessage( `${savedProduct.prod_name} has been saved successfully!`);

        }
        catch(error){
            console.error('Error creating product',error);

            setErrorMessage( 'Unable to save prouct. Please try again');
        }
    }
    //Product Registration form
    //Render input fields, registration feedback, and navigation controls

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add New Product</Text>

            {/*Display registration success feedback when product is saved*/}
            {successMessage !== ''&&(
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}

            {/*Display error feeedback when product registrationfails*/}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )

            }
            {/*Product Information Form*/}
            <View style={styles.form}>

                {/*Product SKU input*/}
                <View style={styles.formGroup}>
                    <Text style={styles.label}>SKU</Text>
                    <TextInput 
                        style={styles.input}
                        placeholder="Enter SKU"
                        value = {sku}
                        onChangeText={setSku}            
                    />
                </View>


                {/*Product name input*/}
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

            {/*Form submission and controls*/}
                <View style={styles.formGroup}>
            
                    {/*Save the new product information*/}
                    <Pressable   style={styles.saveButton} onPress={handleSaveProduct}>
                        <Text   style={styles.buttonText}>Save Product Information</Text>
                    </Pressable>
                    {/*Return to the inventory screen*/}
                    <Pressable  style={styles.backButton}  onPress={onGoBack}>
                        <Text   style={styles.buttonText}>Back to Inventory</Text>
                    </Pressable>
                </View>

            </View>

        </View>
    )


}

//Screen styling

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