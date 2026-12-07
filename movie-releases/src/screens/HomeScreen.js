import React, { useState } from 'react';
import { View, FlatList, RefreshControl } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AnimatedBackground from '../components/AnimatedBackground';
import Header from '../components/Header';
import TabSwitch from '../components/TabSwitch';
import MovieCard from '../components/MovieCard';
import Skeleton from '../components/Skeleton';
import Loader from '../components/Loader';
import ErrorView from '../components/ErrorView';
import useMovies from '../hooks/useMovies';
import { colors } from '../theme/colors';
import { spacing } from '../theme/layout';
import { homeStyles as s } from '../styles/homeStyles';

export default function HomeScreen({ navigation }) {
  const [tab, setTab] = useState('now');
  const insets = useSafeAreaInsets();
  const { movies, loading, loadingMore, refreshing, error, loadMore, refresh, retry } =
    useMovies(tab);

  const renderItem = ({ item, index }) => (
    <MovieCard
      movie={item}
      index={index}
      onPress={() => navigation.navigate('Detail', { id: item.id })}
    />
  );

  let body;
  if (loading) {
    body = [1, 2, 3, 4].map((i) => <Skeleton key={i} />);
  } else if (error && movies.length === 0) {
    body = <ErrorView message={error} onRetry={retry} />;
  } else {
    body = (
      <FlatList
        data={movies}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={s.list}
        showsVerticalScrollIndicator={false}
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={loadingMore ? <Loader label="Loading more..." /> : null}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={refresh}
            tintColor={colors.white}
            colors={[colors.pink500]}
          />
        }
      />
    );
  }

  return (
    <AnimatedBackground>
      <View style={[s.container, { paddingTop: insets.top + spacing.md }]}>
        <Header />
        <TabSwitch active={tab} onChange={setTab} />
        {body}
      </View>
    </AnimatedBackground>
  );
}