import {useState} from 'react';
import {View, Text, TextInput, Pressable, StyleSheet} from 'react-native';
import {Supplier} from '../types/supplier';
import {updateSupplier} from '../services/supplierService';

interface EditSupplierScreenProps {
    supplier: Supplier;
    onGoBack: () => void;
}

export default function EditSupplierScreen({
    supplier,
    onGoBack
}: EditSupplierScreenProps) {

    // Supplier Information State Variables
    const [suppName, setSuppName] = useState(supplier.supp_name);
    const [phone, setPhone] = useState(supplier.phone || '');
    const [email, setEmail] = useState(supplier.email);
    const [address, setAddress] = useState(supplier.address);

    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    // Update Supplier Information
    async function handleUpdateSupplier() {
        setSuccessMessage('');
        setErrorMessage('');

        try {
            const updatedSupplier = {
                supp_name: suppName,
                phone: phone || null,
                email,
                address
            };

            await updateSupplier(supplier.supplier_id, updatedSupplier);

            setSuccessMessage('Supplier information updated successfully');

        } catch (error) {
            console.error('Supplier update error:', error);
            setErrorMessage('Unable to update supplier information');
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Edit Supplier Information</Text>

            {successMessage !== '' && (
                <Text style={styles.successMessage}>
                    {successMessage}
                </Text>
            )}

            {errorMessage !== '' && (
                <Text style={styles.errorMessage}>
                    {errorMessage}
                </Text>
            )}

            <Text>Supplier Name</Text>
            <TextInput
                style={styles.input}
                value={suppName}
                onChangeText={setSuppName}
                placeholder="Enter supplier name"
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
                autoCapitalize="none"
            />

            <Text>Address</Text>
            <TextInput
                style={styles.input}
                value={address}
                onChangeText={setAddress}
                placeholder="Enter address"
            />

            <Pressable
                style={styles.button}
                onPress={handleUpdateSupplier}
            >
                <Text style={styles.buttonText}>Update supplier</Text>
            </Pressable>

            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text>Back to supplier Information</Text>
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
    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginTop: 12,
    },
    successMessage: {
        backgroundColor: '#D1FAE5',
        color: '#065F46',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontWeight: 'bold',
    },
    errorMessage: {
        backgroundColor: '#d4cdcd',
        color: '#610f0f',
        padding: 12,
        borderRadius: 8,
        marginBottom: 12,
        fontWeight: 'bold',
    },
});