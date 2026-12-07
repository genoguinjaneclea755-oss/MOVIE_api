import React from 'react';
import { View, Text, Image, ScrollView, Pressable, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedBackground from '../components/AnimatedBackground';
import GenreChip from '../components/GenreChip';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';
import useMovieDetails from '../hooks/useMovieDetails';
import useEntrance from '../hooks/useEntrance';
import useLoop from '../hooks/useLoop';
import { pulse } from '../theme/animations';
import { gradients } from '../theme/colors';
import { backdropUrl, posterUrl } from '../utils/image';
import { formatDate, formatRating, formatRuntime } from '../utils/format';
import { detailStyles as s } from '../styles/detailStyles';

function DetailContent({ movie, navigation }) {
  const insets = useSafeAreaInsets();
  const sheetEnter = useEntrance(100);
  const castEnter = useEntrance(350);
  const beat = useLoop((v) => pulse(v, { min: 1, max: 1.08, duration: 1000 }), 1);
  const image = backdropUrl(movie.backdrop_path) || posterUrl(movie.poster_path);
  const cast = (movie.credits?.cast || []).slice(0, 10);

  return (
    <View style={s.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={s.backdropWrap}>
          {image && <Image source={{ uri: image }} style={s.backdrop} resizeMode="cover" />}
          <LinearGradient colors={gradients.overlay} style={s.overlay} />
        </View>

        <Animated.View style={[s.sheet, sheetEnter]}>
          <Text style={s.title}>{movie.title}</Text>
          {!!movie.tagline && <Text style={s.tagline}>{movie.tagline}</Text>}

          <View style={s.metaRow}>
            <Animated.View style={[s.ratingPill, { transform: [{ scale: beat }] }]}>
              <Text style={s.ratingText}>★ {formatRating(movie.vote_average)}</Text>
            </Animated.View>
            <Text style={s.metaText}>{formatRuntime(movie.runtime)}</Text>
            <Text style={s.metaText}>{formatDate(movie.release_date)}</Text>
          </View>

          <View style={s.genres}>
            {(movie.genres || []).map((g) => (
              <GenreChip key={g.id} label={g.name} />
            ))}
          </View>

          <Text style={s.sectionTitle}>Synopsis</Text>
          <Text style={s.overview}>{movie.overview || 'No synopsis available yet.'}</Text>

          {cast.length > 0 && (
            <Animated.View style={castEnter}>
              <Text style={s.sectionTitle}>Cast</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={s.castRow}>
                {cast.map((c) => {
                  const uri = posterUrl(c.profile_path, 'w185');
                  return (
                    <View key={c.id} style={s.castItem}>
                      {uri ? (
                        <Image source={{ uri }} style={s.castImage} />
                      ) : (
                        <View style={[s.castImage, s.castFallback]}>
                          <Text>👤</Text>
                        </View>
                      )}
                      <Text style={s.castName} numberOfLines={1}>{c.name}</Text>
                      <Text style={s.castRole} numberOfLines={1}>{c.character}</Text>
                    </View>
                  );
                })}
              </ScrollView>
            </Animated.View>
          )}
        </Animated.View>
      </ScrollView>

      <Pressable
        style={[s.backButton, { top: insets.top + 8 }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={s.backIcon}>←</Text>
      </Pressable>
    </View>
  );
}

export default function DetailScreen({ route, navigation }) {
  const { id } = route.params;
  const { movie, loading, error, reload } = useMovieDetails(id);

  if (loading) {
    return (
      <AnimatedBackground>
        <Loader label="Loading movie..." fullscreen />
      </AnimatedBackground>
    );
  }

  if (error || !movie) {
    return (
      <AnimatedBackground>
        <ErrorView message={error} onRetry={reload} />
      </AnimatedBackground>
    );
  }

  return <DetailContent movie={movie} navigation={navigation} />;
}