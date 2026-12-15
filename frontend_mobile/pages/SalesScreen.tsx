/*
 * Sales Screen: Displays sales transactions and allows administrators
 * to view the products associated with each transaction.
 */

import { useEffect, useState } from 'react';
import {View,Text,Pressable, StyleSheet,ActivityIndicator
} from 'react-native';

import { SaleHeader, SaleItem } from '../types/sale';
import { getSales, getSaleItems } from '../services/saleService';

// Define the navigation properties required by the Sales Screen.
interface SalesScreenProps {
    onGoBack: () => void;
}

// Main Sales Screen component responsible for displaying sales transactions.
export default function SalesScreen({ onGoBack }: SalesScreenProps) {

    // Manage sales records, selected sale items, loading status, and error messages.
    const [saleHeader, setSaleHeader] = useState<SaleHeader[]>([]);
    const [saleItems, setSaleItems] = useState<SaleItem[]>([]);
    const [selectedSale, setSelectedSale] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Retrieve all sales transactions when the component first loads.
    useEffect(() => {
        async function loadSales() {
            try {
                const data = await getSales();
                setSaleHeader(data);
            } catch (error) {
                console.error('Retrieve sales error:', error);
                setError('Unable to retrieve sales transactions.');
            } finally {
                setLoading(false);
            }
        }

        loadSales();
    }, []);

    // Retrieve all products associated with the selected sales transaction.
    async function handleViewSaleItems(saleId: string) {
        try {
            setError('');
            const items = await getSaleItems(saleId);
            setSaleItems(items);
            setSelectedSale(saleId);
        } catch (error) {
            console.error('Retrieve sale items error:', error);
            setError('Unable to retrieve sale items.');
        }
    }

    // Display a loading indicator while the sales records are being retrieved.
    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" />
                <Text>Loading sales...</Text>
            </View>
        );
    }

    // Render the Sales Management interface and its transaction details.
    return (
        <View style={styles.container}>

            {/* Navigate back to the System Administrator dashboard. */}
            <Pressable onPress={onGoBack} style={styles.backButton}>
                <Text style={styles.buttonText}>Back</Text>
            </Pressable>

            <Text style={styles.title}>Sales Management</Text>

            {/* Display API errors when sales or sale items cannot be retrieved. */}
            {error ? <Text style={styles.error}>{error}</Text> : null}

            {/* Display products belonging to the selected sales transaction. */}
            {selectedSale ? (
                <View>

                    <Pressable
                        onPress={() => {
                            setSelectedSale(null);
                            setSaleItems([]);
                        }}
                        style={styles.backButton}
                    >
                        <Text style={styles.buttonText}>Back to Sales</Text>
                    </Pressable>

                    <Text style={styles.subtitle}>Sale Items</Text>

                    {/* Display a message when the selected sale has no products. */}
                    {saleItems.length === 0 ? (
                        <Text>No products recorded for this sale.</Text>
                    ) : (
                        saleItems.map((item) => (
                            <View
                                key={`${item.sale_id}-${item.product_id}`}
                                style={styles.card}
                            >
                                <Text>Product ID: {item.product_id}</Text>
                                <Text>Quantity: {item.quantity_sold}</Text>
                                <Text>Unit Price: ${item.unit_price}</Text>
                            </View>
                        ))
                    )}
                </View>
            ) : (

                // Display all available sales transactions.
                saleHeader.length === 0 ? (
                    <Text>No sales transactions found.</Text>
                ) : (
                    saleHeader.map((sale) => (
                        <View key={sale.sale_id} style={styles.card}>

                            <Text>Sale ID: {sale.sale_id}</Text>
                            <Text>Customer ID: {sale.customer_id}</Text>
                            <Text>Sale Date: {sale.sold_date}</Text>

                            {/* Open the products associated with this transaction. */}
                            <Pressable
                                onPress={() => handleViewSaleItems(sale.sale_id)}
                                style={styles.viewButton}
                            >
                                <Text style={styles.buttonText}>View Sale Items</Text>
                            </Pressable>

                        </View>
                    ))
                )
            )}
        </View>
    );
}

// Define the visual appearance of the Sales Management interface.
const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: '#fff'
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20
    },
    subtitle: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 15
    },
    card: {
        padding: 15,
        marginBottom: 12,
        borderWidth: 1,
        borderColor: '#ddd',
        borderRadius: 8
    },
    backButton: {
        backgroundColor: '#555',
        padding: 12,
        borderRadius: 6,
        alignSelf: 'flex-start',
        marginBottom: 15
    },
    viewButton: {
        backgroundColor: '#2563eb',
        padding: 10,
        borderRadius: 6,
        marginTop: 10,
        alignSelf: 'flex-start'
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold'
    },
    error: {
        color: 'red',
        marginBottom: 12
    }
});