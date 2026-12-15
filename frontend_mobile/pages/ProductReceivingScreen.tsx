/*
 * Product Receiving Screen:
 * Allows administrators and receiving staff to record products
 * received from suppliers and update receiving transactions
 */

import { useState } from 'react';
import {View, Text,TextInput,Pressable,StyleSheet} from 'react-native';
import { Product } from '../types/product';

import {getSuppliers} from '../services/supplierService';
import {createReceiving, createReceivingItem} from '../services/receivingService';

//receiving
// Define the information passed from the product listing screen.
interface ProductReceivingScreenProps {
    product: Product;
    onGoBack: () => void;
}

// Main Receiving Screen component.
export default function ProductReceivingScreen({
    product,
    onGoBack
}: ProductReceivingScreenProps) {

    // Store supplier identification and Receiving quantity.
    const [supplierEmail, setsupplierEmail] = useState('');
    const [quantity, setQuantity] = useState('1');
    const [unitCost, setUnitCost] = useState('');

    //Track Receiving submission and display feedback to the user
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [productReceivingMessage, setProductReceivingMessage] = useState('');


    // Process the Receiving and create the related receiving records.
    async function handleConfirmProductReceipt() {
        const enteredQuantity = Number(quantity);
        const enteredUnitCost = Number(unitCost);
        //Validate supplier email
        if (!supplierEmail.trim()) {
            setProductReceivingMessage('Please enter your registered email.');
            return;
        }

        //Validate Receiving Quantity
        if (
            !quantity.trim() || 
            !Number.isFinite(enteredQuantity) || enteredQuantity <= 0 ||
            (quantity.trim().split('.')[1]?.length?? 0)>3) {
            setProductReceivingMessage('Please enter a valid quantity greater than zero(up to 3 decimal places).');
            return;
        }
        //Validate supplier Unit cost
        if(
            !unitCost.trim()|| 
            !Number.isFinite(enteredUnitCost)|| enteredUnitCost<=0 ||
            (unitCost.trim().split('.')[1]?.length?? 0)>2)
            {
            setProductReceivingMessage('Please Enter a valid unit cost greater than zero(up to 2 decimal places).');
            return;
        }

        try {
            setIsSubmitting(true);
            setProductReceivingMessage('');

            // Find the existing supplier using their registered email.
            const suppliers = await getSuppliers();

            const supplier = suppliers.find(
                item => item.email.toLowerCase() === supplierEmail.trim().toLowerCase()
            );

            if (!supplier) {
                setProductReceivingMessage('No supplier account found with this email.');
                return;
            }

            // Generate today's date in YYYY-MM-DD format.
            const today = new Date();
            const receivingDate = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, '0'),
                String(today.getDate()).padStart(2, '0')
            ].join('-');

            // Create the receiving Header associated with the supplier.
            const receiving = await createReceiving({
                supplier_id: supplier.supplier_id,
                receiving_date: receivingDate
            });

            // Create the receiving Item associated with the receiving and product.
            await createReceivingItem({
                receiving_id: receiving.receiving_id,
                product_id: product.product_id,
                quantity_received: enteredQuantity,
                unit_cost: enteredUnitCost.toFixed(2)
            });

            setProductReceivingMessage('Receiving completed successfully!');
        }
        catch (error) {
            console.error('Receiving error:', error);
            setProductReceivingMessage('Unable to complete the Receiving.');
        }
        finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Receiving Product</Text>

            {/* Display the selected product information. */}
            <View style={styles.productCard}>
                <Text style={styles.productName}>
                    {product.prod_name}
                </Text>

                <Text>SKU: {product.sku}</Text>

                <Text>Unit Cost </Text>
                <TextInput 
                    style={styles.input}
                    placeholder="Enter Supplier unit cost"
                    value = {unitCost}
                    onChangeText={setUnitCost}
                    keyboardType="decimal-pad"
                />
            </View>

            {/* Collect the supplier's existing account email. */}
            <Text style={styles.label}>supplier Email</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your registered email"
                value={supplierEmail}
                onChangeText={setsupplierEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            {/* Collect the quantity being received. */}
            <Text style={styles.label}>Quantity</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter  quantity"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
            />

            {/* Display the Receiving total. */}
            <Text style={styles.total}>
                Total: $
                {(Number(product.prod_price) * Number(quantity)).toFixed(2)}

            </Text>

            <Pressable
                style={styles.ReceivingButton}
                onPress={handleConfirmProductReceipt}
                disabled={isSubmitting}
            >
                <Text style={styles.buttonText}>
                    {isSubmitting ? 'Processing Receiving...' : 'Confirm Receiving'}
                </Text>
            </Pressable>

            {productReceivingMessage !== '' && (
                <Text style={{ marginBottom: 12, fontWeight: 'bold' }}>
                    {productReceivingMessage}
                </Text>
            )}

            <Pressable
                style={styles.backButton}
                onPress={onGoBack}
            >
                <Text style={styles.backButtonText}>Back to Products</Text>
            </Pressable>

        </View>
    );
}

// Screen styling.
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#F0F5F1'
    },
    title: {
        fontSize: 26,
        fontWeight: 'bold',
        color: '#176B45',
        marginBottom: 20
    },
    productCard: {
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 8,
        marginBottom: 20
    },
    productName: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8
    },
    label: {
        fontSize: 16,
        fontWeight: '600',
        marginBottom: 6
    },
    input: {
        backgroundColor: '#FFFFFF',
        borderWidth: 1,
        borderColor: '#CCCCCC',
        borderRadius: 6,
        padding: 12,
        marginBottom: 15
    },
    total: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#176B45',
        marginVertical: 15
    },
    ReceivingButton: {
        backgroundColor: '#176B45',
        padding: 14,
        borderRadius: 8,
        marginBottom: 12
    },
    buttonText: {
        color: '#FFFFFF',
        fontWeight: 'bold',
        textAlign: 'center'
    },
    backButton: {
        backgroundColor: '#F4C542',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start'
    },
    backButtonText: {
        color: '#202820',
        fontWeight: '600'
    }
});