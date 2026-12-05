import {View, Text, TextInput, Pressable, StyleSheet, Alert} from 'react-native';
import {createProduct} from '../services/productService';

import {useState} from 'react';

interface AddProductScreenProps{
    onGoBack:() => void;
}

export default function AddProductScreen({onGoBack}:AddProductScreenProps){

    const [sku, setSku] = useState('');
    const [prodName, setProdName] = useState('');
    const [description, setDescription] = useState('');
    const [prodPrice, setProdPrice] = useState('');
    const [reorderLevel, setReorderLevel] = useState('');
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');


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

            setSuccessMessage( `${savedProduct.prod_name} has been saved successfully!`);

            setSku('');
            setProdName('');
            setDescription('');
            setProdPrice('');
            setReorderLevel('');

  
        }
        catch(error){
            console.error('Error creating product',error);

            setErrorMessage( 'Unable to save prouct. Please try again');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Add New Product</Text>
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
            
                    <Pressable   style={styles.saveButton} onPress={handleSaveProduct}>
                        <Text   style={styles.buttonText}>Save Product Information</Text>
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