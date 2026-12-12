/**
 * supplier Information Screen:
 * Allows suppliers to retrieve their registered information
 * using their email address and navigate to the supplier
 * information editing screen.
 */

import {View, Text, Pressable, StyleSheet, TextInput} from 'react-native';
import {useState} from 'react';
import {getSuppliers} from '../services/supplierService';
import {Supplier} from '../types/supplier';
import EditSupplierScreen from'./EditSupplierScreen';


//Define the navigation callback required by this screen
interface SupplierInfoScreenProps {
    onGoBack: () => void;
}


export default function SupplierInfoScreen({
    onGoBack
}: SupplierInfoScreenProps) {

    // supplier Information State Variables
    //Store the search mail, retrieved supplier, feedback messages, and current editing mode
    const [email, setEmail] = useState('');
    const [supplier, setsupplier] = useState<Supplier | null>(null);
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [editMode, setEditMode] = useState(false);


    //Display the editing screen when a supplier is selected for editing
    if(editMode&&supplier){
        return (
            <EditSupplierScreen
                supplier={supplier}
                onGoBack={()=>setEditMode(false)}

            />
        )
    }

    // Search Supplier Using Email
    //Retrieve the supplier records and locate the supplier 
    // using the email address entered in the search field
    async function handleSearchsupplier() {
        setSuccessMessage('');
        setErrorMessage('');
        setsupplier(null);

        try {
            const suppliers = await getSuppliers();

            const foundsupplier = suppliers.find(
                supplier =>
                    supplier.email.toLowerCase() === email.trim().toLowerCase()
            );

            if (foundsupplier) {
                setsupplier(foundsupplier);
                setSuccessMessage('Supplier information retrieved successfully');
            } else {
                setErrorMessage('No supplier found with this email address');
            }

        } catch (error) {
            console.error('supplier search error:', error);
            setErrorMessage('Unable to retrieve supplier information');
        }
    }
    // Render the email search form, supplier details, feedback messages,
    // and navigation controls.
    return (
        <View style={styles.container}>
            <Text style={styles.title}>My Supplier Information</Text>

            {/* supplier Email Search */}
            <Text>Enter your registered email:</Text>

            <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                placeholder="Enter your email"
                keyboardType="email-address"
                autoCapitalize="none"
            />

            {/* Search Button */}
            <Pressable
                style={styles.button}
                onPress={handleSearchsupplier}
            >
                <Text style={styles.buttonText}>Search Supplier</Text>
            </Pressable>

            {/* Success Message */}
            {successMessage !== '' && (
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}

            {/* Error Message */}
            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )}

            {/* Display supplier Information */}
            {supplier && (
                <View style={styles.supplierInfo}>
                    <Text>supplier Name: {supplier.supp_name}</Text>
                    <Text>Phone Number: {supplier.phone || 'Not provided'}</Text>
                    <Text>Email: {supplier.email}</Text>
                    <Text>Address: {supplier.address}</Text>
                    <Pressable
                        style={styles.button}
                        onPress={()=>setEditMode(true)}
                    >
                        <Text  style={styles.buttonText}>
                            Edit My Information
                        </Text>
                    </Pressable>
                </View>
            )}

            {/* Back Button */}
            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text>Back to Suppliers</Text>
            </Pressable>
        </View>
    );
}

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

    successMessage: {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    errorMessage: {
        backgroundColor: '#d4cdcd',
        color: '#610f0f',
        padding: 12,
        borderRadius: 8,
        marginTop: 12,
        textAlign: 'center',
        fontWeight: 'bold',
    },

    supplierInfo: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 8,
        marginTop: 15,
        marginBottom: 15,
        gap: 10,
    },

    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 15,
    },
});