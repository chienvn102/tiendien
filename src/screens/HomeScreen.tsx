import React from 'react';
import {
    View,
    Text,
    FlatList,
    StyleSheet,
    TouchableOpacity,
    ActivityIndicator,
    ScrollView,
} from 'react-native';
import { useBills } from '../hooks/useBills';
import { Bill } from '../types';

interface HomeScreenProps {
    onSelectBill: (bill: Bill) => void;
    onLogout: () => void;
    userName: string;
}

const MONTHS = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const YEARS = ['2024', '2025', '2026'];

export function HomeScreen({ onSelectBill, onLogout, userName }: HomeScreenProps) {
    const { bills, loading, error, refetch } = useBills();
    const [selectedMonth, setSelectedMonth] = React.useState<string | null>(null);
    const [selectedYear, setSelectedYear] = React.useState<string | null>(null);

    const filteredBills = React.useMemo(() => {
        return bills.filter(b => {
            const [month, year] = b.month.split('/');
            if (selectedMonth && month !== selectedMonth) return false;
            if (selectedYear && year !== selectedYear) return false;
            return true;
        });
    }, [bills, selectedMonth, selectedYear]);

    const formatCurrency = (amount: number): string => {
        return amount.toLocaleString('vi-VN') + ' đ';
    };

    const renderBill = ({ item }: { item: Bill }) => {
        const [month, year] = item.month.split('/');
        return (
            <TouchableOpacity style={styles.card} onPress={() => onSelectBill(item)}>
                <View style={styles.cardLeft}>
                    <Text style={styles.monthBig}>Tháng {month}</Text>
                    <Text style={styles.yearText}>{year}</Text>
                </View>
                <View style={styles.cardRight}>
                    <Text style={styles.kwh}>{item.kWh} kWh</Text>
                    <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
                </View>
            </TouchableOpacity>
        );
    };

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007AFF" />
                <Text style={styles.loadingText}>Đang tải...</Text>
            </View>
        );
    }

    if (error) {
        return (
            <View style={styles.center}>
                <Text style={styles.errorText}>Lỗi: {error}</Text>
                <TouchableOpacity style={styles.retryButton} onPress={refetch}>
                    <Text style={styles.retryText}>Thử lại</Text>
                </TouchableOpacity>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.greeting}>Xin chào,</Text>
                    <Text style={styles.userName}>{userName}</Text>
                </View>
                <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
                    <Text style={styles.logoutText}>Đăng xuất</Text>
                </TouchableOpacity>
            </View>

            {/* Year Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Năm:</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        style={[styles.filterBtn, !selectedYear && styles.filterBtnActive]}
                        onPress={() => setSelectedYear(null)}>
                        <Text style={[styles.filterBtnText, !selectedYear && styles.filterBtnTextActive]}>Tất cả</Text>
                    </TouchableOpacity>
                    {YEARS.map(year => (
                        <TouchableOpacity
                            key={year}
                            style={[styles.filterBtn, selectedYear === year && styles.filterBtnActive]}
                            onPress={() => setSelectedYear(selectedYear === year ? null : year)}>
                            <Text style={[styles.filterBtnText, selectedYear === year && styles.filterBtnTextActive]}>{year}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            {/* Month Filter */}
            <View style={styles.filterSection}>
                <Text style={styles.filterLabel}>Tháng:</Text>
                <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                    <TouchableOpacity
                        style={[styles.filterBtn, !selectedMonth && styles.filterBtnActive]}
                        onPress={() => setSelectedMonth(null)}>
                        <Text style={[styles.filterBtnText, !selectedMonth && styles.filterBtnTextActive]}>Tất cả</Text>
                    </TouchableOpacity>
                    {MONTHS.map(month => (
                        <TouchableOpacity
                            key={month}
                            style={[styles.filterBtn, selectedMonth === month && styles.filterBtnActive]}
                            onPress={() => setSelectedMonth(selectedMonth === month ? null : month)}>
                            <Text style={[styles.filterBtnText, selectedMonth === month && styles.filterBtnTextActive]}>T{month}</Text>
                        </TouchableOpacity>
                    ))}
                </ScrollView>
            </View>

            <FlatList
                data={filteredBills}
                keyExtractor={item => item.id.toString()}
                renderItem={renderBill}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <Text style={styles.emptyText}>Không có hóa đơn</Text>
                }
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#F5F5F5',
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 16,
        backgroundColor: '#007AFF',
    },
    greeting: {
        fontSize: 14,
        color: 'rgba(255,255,255,0.8)',
    },
    userName: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFF',
    },
    logoutBtn: {
        padding: 8,
    },
    logoutText: {
        color: '#FFF',
        fontSize: 14,
    },
    filterSection: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 16,
        paddingVertical: 8,
        backgroundColor: '#FFF',
    },
    filterLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: '#333',
        marginRight: 8,
        width: 45,
    },
    filterBtn: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 16,
        backgroundColor: '#F0F0F0',
        marginRight: 8,
    },
    filterBtnActive: {
        backgroundColor: '#007AFF',
    },
    filterBtnText: {
        fontSize: 13,
        color: '#666',
    },
    filterBtnTextActive: {
        color: '#FFF',
    },
    list: {
        padding: 16,
    },
    card: {
        backgroundColor: '#FFF',
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cardLeft: {},
    cardRight: {
        alignItems: 'flex-end',
    },
    monthBig: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#007AFF',
    },
    yearText: {
        fontSize: 14,
        color: '#666',
        marginTop: 2,
    },
    kwh: {
        fontSize: 14,
        color: '#666',
    },
    amount: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#E53935',
        marginTop: 4,
    },
    loadingText: {
        marginTop: 12,
        color: '#666',
    },
    errorText: {
        color: '#E53935',
        marginBottom: 12,
    },
    retryButton: {
        padding: 12,
        backgroundColor: '#007AFF',
        borderRadius: 8,
    },
    retryText: {
        color: '#FFF',
        fontWeight: '600',
    },
    emptyText: {
        textAlign: 'center',
        color: '#666',
        marginTop: 40,
    },
});
