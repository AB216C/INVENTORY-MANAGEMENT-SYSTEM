/**
 * Add Supplier Screen
 * Provides a form for registering new Suppliers by collecting
 * their personal and contact information and submitting it
 * to the backend through the Supplier service.
 */
import {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {createSupplier} from '../services/supplierService';

// Define the navigation callback required by this screen
interface AddSupplierScreenProps {
    onGoBack: () => void;
}

export default function AddSupplierScreen({onGoBack}: AddSupplierScreenProps) {
    //Supplier Form state
    // Store the values entered into the Supplier registration form
    const [suppName, setSuppName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');

    //Form feedback State
    //Store success and error messages returned during registration
    const [successMessage,setSuccessMessage]=useState('');
    const [errorMessage, setErrorMessage]=useState('');

    //Supplier Registration Handler
    //Collect the form data and submit the new Supplier to the backend
    async function handleRegisterSupplier(){

        try {
            const newSupplier={
                supp_name:suppName,
                phone:phone || null,
                email,
                address
            };
        await createSupplier(newSupplier);

        //Display confirmation after successful registration
        setSuccessMessage('Supplier registered successfully');

        }catch(error){
            console.error('Supplier registration error:',error);
            setErrorMessage('Unable to register Supplier');
        }

    }

    //Supplier Registration form
    //Render input fields, registration feedback, and navigation controls
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Register Supplier</Text>
            {successMessage !== '' && (
                <Text style={styles.successMessage} >
                    {successMessage}
                </Text>
            )}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage} >
                    {errorMessage}
                </Text>
            )}
            {/*Supplier Information Inputs*/}
            <Text>Supplier Name</Text>
            <TextInput
                style={styles.input}
                value={suppName}
                onChangeText={setSuppName}
                placeholder="Enter Full name"
            />

            <Text>Phone Number</Text>
            <TextInput
                style={styles.input}
                value={phone}
                onChangeText={setPhone}
                placeholder="Enter phone number"
            />

            <Text>Email</Text>
            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter email"
            />

            <Text>Address</Text>
            <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="Enter address"
            />
            {/*Submit Supplier Registration form*/}
            <Pressable 
                style={styles.button}
                onPress={handleRegisterSupplier}
                >
                <Text style={styles.buttonText}>Register Supplier</Text>

            </Pressable>
            {/*Return Supplier Management screen*/}
            <Pressable style={styles.backButton} onPress={onGoBack}>
                <Text>Back to Suppliers</Text>
            </Pressable>
        </View>
    );
}

//Screen Styling: Layouts, color, spacing, and appearance of the form elmeents
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 15,
        backgroundColor: '#F0F5F1',
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 15,
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CCCCCC',
        padding: 10,
        marginTop: 5,
        marginBottom: 12,
        borderRadius: 6,
    },
    button: {
        backgroundColor: '#176B45',
        padding: 14,
        borderRadius: 8,
        marginTop: 10,
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center',
    },
    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 12,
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
});