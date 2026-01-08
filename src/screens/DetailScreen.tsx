import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Bill } from '../types';

interface DetailScreenProps {
    bill: Bill;
    onBack: () => void;
}

export function DetailScreen({ bill, onBack }: DetailScreenProps) {
    const formatCurrency = (amount: number): string => {
        return amount.toLocaleString('vi-VN') + ' đ';
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={onBack} style={styles.backBtn}>
                    <Text style={styles.backBtnText}>← Quay lại</Text>
                </TouchableOpacity>
                <Text style={styles.title}>Chi tiết hóa đơn</Text>
            </View>

            <ScrollView style={styles.content}>
                <View style={styles.card}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Tháng:</Text>
                        <Text style={styles.value}>{bill.month}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Họ tên:</Text>
                        <Text style={styles.value}>{bill.customerName}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Mã khách hàng:</Text>
                        <Text style={styles.value}>{bill.customerCode}</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Số điện thoại:</Text>
                        <Text style={styles.value}>{bill.phone}</Text>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.row}>
                        <Text style={styles.label}>Số điện tiêu thụ:</Text>
                        <Text style={[styles.value, styles.highlight]}>{bill.kWh} kWh</Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Số tiền tạm tính:</Text>
                        <Text style={[styles.value, styles.amount]}>
                            {formatCurrency(bill.amount)}
                        </Text>
                    </View>

                    <View style={styles.row}>
                        <Text style={styles.label}>Ngày nộp:</Text>
                        <Text style={styles.value}>{bill.dueDates}</Text>
                    </View>
                </View>

                <View style={styles.rawCard}>
                    <Text style={styles.rawLabel}>Nội dung gốc:</Text>
                    <Text style={styles.rawContent}>{bill.rawContent}</Text>
                </View>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#007AFF',
    },
    backBtn: {
        marginRight: 16,
    },
    backBtnText: {
        color: '#FFF',
        fontSize: 16,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    content: {
        flex: 1,
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 16,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    label: {
        fontSize: 14,
        color: '#666',
    },
    value: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
    },
    highlight: {
        color: '#007AFF',
    },
    amount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#E53935',
    },
    divider: {
        height: 1,
        backgroundColor: '#EEE',
        marginVertical: 8,
    },
    rawCard: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
    },
    rawLabel: {
        fontSize: 14,
        fontWeight: '600',
        color: '#333',
        marginBottom: 8,
    },
    rawContent: {
        fontSize: 13,
        color: '#666',
        lineHeight: 20,
    },
});
