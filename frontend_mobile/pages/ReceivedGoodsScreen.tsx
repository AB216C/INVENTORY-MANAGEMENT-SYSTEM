/*
 * Received Goods Screen: Displays Receivings transactions and allows administrators
 * to view the products associated with each transaction.
 */

//Receiving

import { useEffect, useState } from 'react';
import {View,Text,Pressable, StyleSheet,ActivityIndicator
} from 'react-native';

import { ReceivingHeader, ReceivingItem } from '../types/receiving';
import { getReceivings, getReceivingItems } from '../services/receivingService';

// Define the navigation properties required by the Receivings Screen.
interface ReceivedGoodsScreenProps {
    onGoBack: () => void;
}

// Main Receivings Screen component responsible for displaying Receivings transactions.
export default function ReceivingsScreen({ onGoBack }: ReceivedGoodsScreenProps) {

    // Manage Receivings records, selected Receiving items, loading status, and error messages.
    const [receivingHeader, setReceivingHeader] = useState<ReceivingHeader[]>([]);
    const [receivingItems, setReceivingItems] = useState<ReceivingItem[]>([]);
    const [selectedReceiving, setSelectedReceiving] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [loadingItems, setLoadingItems] = useState(false);
    const [error, setError] = useState('');

    // Retrieve all Receivings transactions when the component first loads.
    useEffect(() => {
        async function loadReceivings() {
            try {
                const data = await getReceivings();
                setReceivingHeader(data);
            } catch (error) {
                console.error('Retrieve Receivings error:', error);
                setError('Unable to retrieve Receivings transactions.');
            } finally {
                setLoading(false);
            }
        }

        loadReceivings();
    }, []);

    // Retrieve all products associated with the selected Receivings transaction.
    async function handleViewReceivingItems(receivingId: string) {
        try {
            setLoadingItems(true);
            setError('');
            const items = await getReceivingItems(receivingId);
            setReceivingItems(items);
            setSelectedReceiving(receivingId);
        } catch (error) {
            console.error('Retrieve Receiving items error:', error);
            setError('Unable to retrieve Receiving items.');
        }
        finally{
            setLoadingItems(false);
        }
    }

    // Display a loading indicator while the Receivings records are being retrieved.
    if (loading) {
        return (
            <View style={styles.container}>
                <ActivityIndicator size="large" />
                <Text>Loading Receivings...</Text>
            </View>
        );
    }

    // Render the Receivings Management interface and its transaction details.
    return (
        <View style={styles.container}>

            {/* Navigate back to the System Administrator dashboard. */}
            <Pressable onPress={onGoBack} style={styles.backButton}>
                <Text style={styles.buttonText}>Back</Text>
            </Pressable>

            <Text style={styles.title}>Receivings Management</Text>

            {/* Display API errors when Receivings or Receiving items cannot be retrieved. */}
            {error ? <Text style={styles.error}>{error}</Text> : null}

            {/* Display products belonging to the selected Receivings transaction. */}
            {selectedReceiving ? (
                <View>

                    <Pressable
                        onPress={() => {
                            setSelectedReceiving(null);
                            setReceivingItems([]);
                            setError('');
                        }}
                        style={styles.backButton}
                    >
                        <Text style={styles.buttonText}>Back to Receivings</Text>
                    </Pressable>

                    <Text style={styles.subtitle}>Receiving Items</Text>

                    {/* Display a message when the selected Receiving has no products. */}
                    {loadingItems?(
                        <ActivityIndicator size="large"/>
                    ): receivingItems.length === 0 ? (
                        <Text>No products recorded for this Receiving.</Text>
                    ) : (
                        receivingItems.map((item) => (
                            <View
                                key={`${item.receiving_id}-${item.product_id}`}
                                style={styles.card}
                            >
                                <Text>Product ID: {item.product_id}</Text>
                                <Text>Quantity: {item.quantity_received}</Text>
                                <Text>Unit Cost: ${Number(item.unit_cost)}</Text>
                            </View>
                        ))
                    )}
                </View>
            ) : (

                // Display all available Receivings transactions.
                receivingHeader.length === 0 ? (
                    <Text>No Receivings transactions found.</Text>
                ) : (
                    receivingHeader.map((Receiving) => (
                        <View key={Receiving.receiving_id} style={styles.card}>

                            <Text>Receiving ID: {Receiving.receiving_id}</Text>
                            <Text>Supplier ID: {Receiving.supplier_id}</Text>
                            <Text>Receiving Date: {Receiving.receiving_date}</Text>

                            {/* Open the products associated with this transaction. */}
                            <Pressable
                                onPress={() => handleViewReceivingItems(Receiving.receiving_id)}
                                style={styles.viewButton}
                            >
                                <Text style={styles.buttonText}>View Receiving Items</Text>
                            </Pressable>

                        </View>
                    ))
                )
            )}
        </View>
    );
}

// Define the visual appearance of the Receivings Management interface.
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