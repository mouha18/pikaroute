import { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { Ticket, Event } from '../../data/events';

export default function SavedScreen() {
  const { getUserTickets, events, user } = useApp();
  const [refreshing, setRefreshing] = useState(false);

  const userTickets = getUserTickets();

  const getEventById = (eventId: string): Event | undefined => {
    return events.find(e => e.id === eventId);
  };

  const onRefresh = async () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const renderTicketCard = ({ item }: { item: Ticket }) => {
    const event = getEventById(item.eventId);
    if (!event) return null;

    return (
      <TouchableOpacity style={styles.ticketCard}>
        <View style={styles.ticketHeader}>
          <View style={styles.qrPlaceholder}>
            <Ionicons name="qr-code" size={32} color="#6366f1" />
          </View>
          <View style={styles.ticketInfo}>
            <Text style={styles.ticketEventTitle} numberOfLines={1}>
              {event.title}
            </Text>
            <Text style={styles.ticketEventDate}>
              {new Date(event.date).toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </Text>
            <Text style={styles.ticketEventLocation} numberOfLines={1}>
              <Ionicons name="location-outline" size={12} color="#9ca3af" />
              {' '}{event.location}
            </Text>
          </View>
        </View>

        <View style={styles.ticketDivider} />

        <View style={styles.ticketFooter}>
          <View style={styles.qrTokenContainer}>
            <Text style={styles.qrTokenLabel}>Token</Text>
            <Text style={styles.qrToken}>{item.qrToken}</Text>
          </View>
          <View style={[
            styles.statusBadge,
            item.status === 'valid' && styles.statusValid,
            item.status === 'used' && styles.statusUsed,
            item.status === 'cancelled' && styles.statusCancelled,
          ]}>
            <Text style={styles.statusText}>{item.status.toUpperCase()}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  const renderEmptyList = () => (
    <View style={styles.emptyContainer}>
      <Ionicons name="ticket-outline" size={64} color="#d1d5db" />
      <Text style={styles.emptyTitle}>No Tickets Yet</Text>
      <Text style={styles.emptySubtitle}>
        Your event tickets will appear here once approved
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Tickets</Text>
        <Text style={styles.headerSubtitle}>
          {userTickets.length} ticket{userTickets.length !== 1 ? 's' : ''}
        </Text>
      </View>

      <FlatList
        data={userTickets}
        renderItem={renderTicketCard}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        ListEmptyComponent={renderEmptyList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1f2937',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 2,
  },
  listContent: {
    padding: 16,
    paddingBottom: 24,
  },
  ticketCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  ticketHeader: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  qrPlaceholder: {
    width: 64,
    height: 64,
    backgroundColor: '#f0f0ff',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  ticketInfo: {
    flex: 1,
  },
  ticketEventTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  ticketEventDate: {
    fontSize: 14,
    color: '#6366f1',
    marginBottom: 2,
  },
  ticketEventLocation: {
    fontSize: 12,
    color: '#9ca3af',
  },
  ticketDivider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 12,
  },
  ticketFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  qrTokenContainer: {
    flex: 1,
    marginRight: 12,
  },
  qrTokenLabel: {
    fontSize: 10,
    color: '#9ca3af',
    textTransform: 'uppercase',
    marginBottom: 2,
  },
  qrToken: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#6b7280',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
  },
  statusValid: {
    backgroundColor: '#d1fae5',
  },
  statusUsed: {
    backgroundColor: '#fef3c7',
  },
  statusCancelled: {
    backgroundColor: '#fee2e2',
  },
  statusText: {
    fontSize: 10,
    fontWeight: '700',
    color: '#10b981',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 64,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6b7280',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 4,
    textAlign: 'center',
  },
});
