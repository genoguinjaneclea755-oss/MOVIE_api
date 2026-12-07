import React, { useRef } from 'react';
import { View, Text, Image, Pressable, Animated } from 'react-native';
import useEntrance from '../hooks/useEntrance';
import { springPress } from '../theme/animations';
import { posterUrl } from '../utils/image';
import { formatDate, formatRating } from '../utils/format';
import { globalStyles as g } from '../styles/globalStyles';
import { cardStyles as s } from '../styles/cardStyles';

export default function MovieCard({ movie, index, onPress }) {
  const entrance = useEntrance(Math.min(index, 6) * 90);
  const scale = useRef(new Animated.Value(1)).current;
  const uri = posterUrl(movie.poster_path);

  return (
    <Animated.View style={[s.wrap, entrance]}>
      <Animated.View style={{ transform: [{ scale }] }}>
        <Pressable
          onPress={onPress}
          onPressIn={() => springPress(scale, 0.96).start()}
          onPressOut={() => springPress(scale, 1).start()}
          style={[s.card, g.shadow]}
        >
          <View style={s.posterWrap}>
            {uri ? (
              <Image source={{ uri }} style={s.poster} resizeMode="cover" />
            ) : (
              <View style={[s.poster, s.posterFallback]}>
                <Text style={s.posterFallbackText}>🎞️</Text>
              </View>
            )}
            <View style={s.ratingBadge}>
              <Text style={s.ratingText}>★ {formatRating(movie.vote_average)}</Text>
            </View>
          </View>

          <View style={s.info}>
            <View>
              <Text style={s.title} numberOfLines={2}>{movie.title}</Text>
              <Text style={s.date}>{formatDate(movie.release_date)}</Text>
              <Text style={s.overview} numberOfLines={3}>
                {movie.overview || 'No synopsis yet.'}
              </Text>
            </View>
            <View style={s.footer}>
              <Text style={s.more}>View details</Text>
              <Text style={s.arrow}>→</Text>
            </View>
          </View>
        </Pressable>
      </Animated.View>
    </Animated.View>
  );
}