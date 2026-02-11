import { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet, Image, Alert } from 'react-native';
import { useLocalSearchParams, router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useApp } from '../../context/AppContext';
import { Event } from '../../data/events';

export default function EventDetailScreen() {
  const { id } = useLocalSearchParams();
  const { events, user, requestToAttend, attendanceRequests } = useApp();
  const [isLoading, setIsLoading] = useState(false);

  const event = events.find((e: Event) => e.id === id);

  if (!event) {
    return (
      <View style={styles.notFoundContainer}>
        <Ionicons name="alert-circle-outline" size={64} color="#9ca3af" />
        <Text style={styles.notFoundText}>Event not found</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const isOrganizer = user?.role === 'organizer';
  const userRequest = attendanceRequests.find(
    r => r.eventId === event.id && r.userId === user?.id
  );

  const handleAttend = () => {
    setIsLoading(true);
    setTimeout(() => {
      requestToAttend(event.id);
      setIsLoading(false);
    }, 500);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const getStatusButton = () => {
    if (isOrganizer) {
      return null;
    }

    if (!user) {
      return (
        <TouchableOpacity 
          style={styles.attendButton} 
          onPress={() => router.push('/(auth)/login')}
        >
          <Text style={styles.attendButtonText}>Login to Attend</Text>
        </TouchableOpacity>
      );
    }

    if (userRequest?.status === 'approved') {
      return (
        <View style={styles.approvedContainer}>
          <Ionicons name="checkmark-circle" size={24} color="#10b981" />
          <Text style={styles.approvedText}>You're attending!</Text>
        </View>
      );
    }

    if (userRequest?.status === 'pending') {
      return (
        <View style={styles.pendingContainer}>
          <Ionicons name="time-outline" size={24} color="#f59e0b" />
          <Text style={styles.pendingText}>Request Pending</Text>
        </View>
      );
    }

    return (
      <TouchableOpacity 
        style={styles.attendButton} 
        onPress={handleAttend}
        disabled={isLoading}
      >
        <Text style={styles.attendButtonText}>
          {isLoading ? 'Processing...' : 'Request to Attend'}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <TouchableOpacity style={styles.backButtonTop} onPress={() => router.back()}>
        <Ionicons name="arrow-back" size={24} color="#1f2937" />
      </TouchableOpacity>

      <View style={styles.hero}>
        <View style={styles.heroOverlay}>
          <Ionicons name="calendar" size={80} color="#fff" style={{ opacity: 0.3 }} />
        </View>
        <View style={styles.heroContent}>
          <View style={styles.dateBadge}>
            <Text style={styles.dateMonth}>
              {new Date(event.date).toLocaleDateString('en-US', { month: 'short' })}
            </Text>
            <Text style={styles.dateDay}>
              {new Date(event.date).getDate()}
            </Text>
          </View>
          <Text style={styles.eventTitle}>{event.title}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={16} color="#fff" />
            <Text style={styles.locationText}>{event.location}</Text>
          </View>
        </View>
      </View>

      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="calendar-outline" size={24} color="#6366f1" />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(event.date)}</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="location-outline" size={24} color="#6366f1" />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Location</Text>
              <Text style={styles.detailValue}>{event.location}</Text>
            </View>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.detailRow}>
          <View style={styles.detailItem}>
            <Ionicons name="pricetag-outline" size={24} color="#6366f1" />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Price</Text>
              <Text style={styles.priceValue}>
                {event.price === 0 ? 'Free' : `$${event.price}`}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={styles.descriptionSection}>
        <Text style={styles.sectionTitle}>About This Event</Text>
        <Text style={styles.description}>{event.description}</Text>
      </View>

      <View style={styles.actionContainer}>
        {getStatusButton()}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    paddingBottom: 32,
  },
  backButtonTop: {
    position: 'absolute',
    top: 16,
    left: 16,
    zIndex: 10,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  hero: {
    height: 240,
    backgroundColor: '#6366f1',
    justifyContent: 'flex-end',
    padding: 20,
  },
  heroOverlay: {
    position: 'absolute',
    right: 20,
    bottom: 20,
  },
  heroContent: {
    zIndex: 1,
  },
  dateBadge: {
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    width: 60,
    marginBottom: 12,
  },
  dateMonth: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
  },
  dateDay: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
  },
  eventTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginLeft: 4,
  },
  detailsCard: {
    backgroundColor: '#fff',
    margin: 16,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  detailRow: {
    paddingVertical: 8,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailTextContainer: {
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 12,
    color: '#9ca3af',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 18,
    color: '#10b981',
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: '#f3f4f6',
    marginVertical: 8,
  },
  descriptionSection: {
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    color: '#6b7280',
    lineHeight: 24,
  },
  actionContainer: {
    padding: 16,
    marginTop: 8,
  },
  attendButton: {
    backgroundColor: '#6366f1',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  attendButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  approvedContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#d1fae5',
    borderRadius: 12,
    padding: 16,
  },
  approvedText: {
    color: '#10b981',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  pendingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fef3c7',
    borderRadius: 12,
    padding: 16,
  },
  pendingText: {
    color: '#f59e0b',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  notFoundText: {
    fontSize: 18,
    color: '#6b7280',
    marginTop: 16,
    marginBottom: 24,
  },
  backButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
  },
  backButtonText: {
    color: '#fff',
    fontWeight: '600',
  },
});
