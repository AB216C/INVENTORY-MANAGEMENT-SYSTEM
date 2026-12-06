/*
 * Purchase Screen:
 * Allows customers and administrators to purchase products
 * using an existing customer record.
 */

import { useState } from 'react';
import {View, Text,TextInput,Pressable,StyleSheet} from 'react-native';
import { Product } from '../types/product';

import {getCustomers} from '../services/customerService';
import {createSale, createSaleItem} from '../services/saleService';

// Define the information passed from the product listing screen.
interface PurchaseScreenProps {
    product: Product;
    onGoBack: () => void;
}

// Main Purchase Screen component.
export default function PurchaseScreen({
    product,
    onGoBack
}: PurchaseScreenProps) {

    // Store customer identification and purchase quantity.
    const [customerEmail, setCustomerEmail] = useState('');
    const [quantity, setQuantity] = useState('1');

    //Track purchase submission and display feedback to the user
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [purchaseMessage, setPurchaseMessage] = useState('');


    // Process the purchase and create the related sale records.
    async function handleConfirmPurchase() {
        const enteredQuantity = Number(quantity);

        if (!customerEmail.trim()) {
            setPurchaseMessage('Please enter your registered email.');
            return;
        }

        if (!Number.isInteger(enteredQuantity) || enteredQuantity <= 0) {
            setPurchaseMessage('Please enter a valid quantity greater than zero.');
            return;
        }

        try {
            setIsSubmitting(true);
            setPurchaseMessage('');

            // Find the existing customer using their registered email.
            const customers = await getCustomers();

            const customer = customers.find(
                item => item.email.toLowerCase() === customerEmail.trim().toLowerCase()
            );

            if (!customer) {
                setPurchaseMessage('No customer account found with this email.');
                return;
            }

            // Generate today's date in YYYY-MM-DD format.
            const today = new Date();
            const soldDate = [
                today.getFullYear(),
                String(today.getMonth() + 1).padStart(2, '0'),
                String(today.getDate()).padStart(2, '0')
            ].join('-');

            // Create the Sale Header associated with the customer.
            const sale = await createSale({
                customer_id: customer.customer_id,
                sold_date: soldDate
            });

            // Create the Sale Item associated with the sale and product.
            await createSaleItem({
                sale_id: sale.sale_id,
                product_id: product.product_id,
                quantity_sold: enteredQuantity,
                unit_price: product.prod_price
            });

            setPurchaseMessage('Purchase completed successfully!');
        }
        catch (error) {
            console.error('Purchase error:', error);
            setPurchaseMessage('Unable to complete the purchase.');
        }
        finally {
            setIsSubmitting(false);
        }
    }

    return (
        <View style={styles.container}>

            <Text style={styles.title}>Purchase Product</Text>

            {/* Display the selected product information. */}
            <View style={styles.productCard}>
                <Text style={styles.productName}>
                    {product.prod_name}
                </Text>

                <Text>SKU: {product.sku}</Text>
                <Text>Unit Price: ${product.prod_price}</Text>
            </View>

            {/* Collect the customer's existing account email. */}
            <Text style={styles.label}>Customer Email</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter your registered email"
                value={customerEmail}
                onChangeText={setCustomerEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />

            {/* Collect the quantity being purchased. */}
            <Text style={styles.label}>Quantity</Text>

            <TextInput
                style={styles.input}
                placeholder="Enter quantity"
                value={quantity}
                onChangeText={setQuantity}
                keyboardType="numeric"
            />

            {/* Display the purchase total. */}
            <Text style={styles.total}>
                Total: $
                {(Number(product.prod_price) * Number(quantity)).toFixed(2)}
            </Text>

            <Pressable
                style={styles.purchaseButton}
                onPress={handleConfirmPurchase}
                disabled={isSubmitting}
            >
                <Text style={styles.buttonText}>
                    {isSubmitting ? 'Processing Purchase...' : 'Confirm Purchase'}
                </Text>
            </Pressable>

            {purchaseMessage !== '' && (
                <Text style={{ marginBottom: 12, fontWeight: 'bold' }}>
                    {purchaseMessage}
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
    purchaseButton: {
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