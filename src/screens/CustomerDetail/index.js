import React, { useEffect, useState } from "react";
import {
  Image,
  ScrollView,
  View,
  ActivityIndicator,
  Pressable,
} from "react-native";
import { saveRecentlyViewed } from "../../storage/recentlyViewedStorage";
import { useFavorites } from "../../context/FavoritesContext";
import { fetchUserById } from "../../api/userApi";
import CustomText from "../../components/CustomText";
import styles from "./styles";

export default function CustomerDetailScreen({ route }) {
  const { user, userId } = route.params || {};
  const { isFavorite, toggleFavorite } = useFavorites();
  
  const [currentUser, setCurrentUser] = useState(user || null);
  const [loading, setLoading] = useState(!user && !!userId);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currentUser && userId) {
      setLoading(true);
      setError(null);
      fetchUserById(userId)
        .then(data => {
          setCurrentUser(data);
        })
        .catch(err => {
          setError(err?.message || "Failed to load customer details");
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [userId, currentUser]);

  useEffect(() => {
    if (currentUser) {
      saveRecentlyViewed(currentUser);
    }
  }, [currentUser]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#6366f1" />
        <CustomText style={styles.loadingText}>Loading customer details...</CustomText>
      </View>
    );
  }

  if (error || !currentUser) {
    return (
      <View style={styles.center}>
        <CustomText style={styles.errorText}>{error || "Customer details not found"}</CustomText>
      </View>
    );
  }

  const isFav = isFavorite(currentUser.id);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.profileCard}>
        <Image source={{ uri: currentUser.image }} style={styles.avatar} />
        <CustomText style={styles.name}>
          {currentUser.firstName} {currentUser.lastName}
        </CustomText>
        <CustomText style={styles.companyName}>{currentUser.company?.name || "No Company"}</CustomText>
        <CustomText style={styles.role}>{currentUser.company?.title || "Customer"}</CustomText>
      </View>

      <View style={styles.detailsSection}>
        <View style={styles.detailRow}>
          <CustomText style={styles.detailLabel}>Email</CustomText>
          <CustomText style={styles.detailValue}>{currentUser.email || "N/A"}</CustomText>
        </View>

        <View style={styles.detailRow}>
          <CustomText style={styles.detailLabel}>Phone</CustomText>
          <CustomText style={styles.detailValue}>{currentUser.phone || "N/A"}</CustomText>
        </View>

        <View style={styles.detailRow}>
          <CustomText style={styles.detailLabel}>Age / Gender</CustomText>
          <CustomText style={styles.detailValue}>
            {currentUser.age} years old / {currentUser.gender}
          </CustomText>
        </View>

        <View style={styles.detailRow}>
          <CustomText style={styles.detailLabel}>Address</CustomText>
          <CustomText style={styles.detailValue}>
            {currentUser.address?.address}, {currentUser.address?.city}
          </CustomText>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [
          styles.favoriteBtn,
          isFav ? styles.favoriteBtnActive : styles.favoriteBtnInactive,
          pressed && styles.pressed,
        ]}
        onPress={() => toggleFavorite(currentUser)}
      >
        <CustomText style={[styles.favoriteBtnText, isFav && styles.favoriteBtnTextActive]}>
          {isFav ? "★ Remove from Favorites" : "☆ Add to Favorites"}
        </CustomText>
      </Pressable>
    </ScrollView>
  );
}
