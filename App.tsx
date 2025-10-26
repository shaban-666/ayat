import React, { useState, useEffect } from 'react';
import { Surah, Reciter } from './types';
import { RECITERS } from './constants';
import { fetchSurahs } from './services/quranService';
import SurahList from './components/SurahList';
import SurahView from './components/SurahView';
import SearchResults from './components/SearchResults';
import Spinner from './components/Spinner';

const App: React.FC = () => {
  type View = 'list' | 'surah' | 'search';

  const [view, setView] = useState<View>('list');
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedSurah, setSelectedSurah] = useState<Surah | null>(null);
  const [selectedReciter, setSelectedReciter] = useState<Reciter>(RECITERS[0]);
  const [searchQuery, setSearchQuery] = useState('');
  const [initialVerseKey, setInitialVerseKey] = useState<string | null>(null);

  useEffect(() => {
    const getSurahs = async () => {
      try {
        const data = await fetchSurahs();
        setSurahs(data);
      } catch (err) {
        console.error("Failed to load surahs list", err);
      } finally {
        setLoading(false);
      }
    };
    getSurahs();
  }, []);

  const handleSurahSelect = (surah: Surah) => {
    setSelectedSurah(surah);
    setInitialVerseKey(null); // Clear previous scroll target
    setView('surah');
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setView('search');
  };

  const handleSearchResultSelect = (verseKey: string) => {
    const surahId = parseInt(verseKey.split(':')[0], 10);
    const surah = surahs.find(s => s.id === surahId);
    if (surah) {
      setSelectedSurah(surah);
      setInitialVerseKey(verseKey);
      setView('surah');
    }
  };

  const handleBack = () => {
    setView('list');
    setSelectedSurah(null);
    setSearchQuery('');
    setInitialVerseKey(null);
  };

  const renderContent = () => {
    if (loading) {
      return <div className="flex justify-center items-center h-screen"><Spinner /></div>;
    }

    switch (view) {
      case 'surah':
        return selectedSurah && (
          <SurahView
            surah={selectedSurah}
            reciter={selectedReciter}
            onBack={handleBack}
            initialVerseKey={initialVerseKey}
          />
        );
      case 'search':
        return (
          <SearchResults
            query={searchQuery}
            surahs={surahs}
            onResultSelect={handleSearchResultSelect}
            onBack={handleBack}
          />
        );
      case 'list':
      default:
        return (
          <div>
            <header className="text-center my-8">
              <h1 className="text-4xl font-bold text-[#F1EAD8]">آيات</h1>
              <p className="text-amber-400/80 mt-2">قارئ القرآن الكريم</p>
            </header>
            <div className="my-6">
              <label htmlFor="reciter" className="block text-sm font-medium text-[#F1EAD8] mb-2">اختر القارئ:</label>
              <select
                id="reciter"
                value={selectedReciter.id}
                onChange={(e) => {
                  const reciter = RECITERS.find(r => r.id === parseInt(e.target.value));
                  if (reciter) setSelectedReciter(reciter);
                }}
                className="w-full bg-[#1A2E46] border border-amber-400/50 text-[#F1EAD8] rounded-lg p-2 focus:ring-amber-400 focus:border-amber-400"
              >
                {RECITERS.map(reciter => (
                  <option key={reciter.id} value={reciter.id}>{reciter.name}</option>
                ))}
              </select>
            </div>
            <SurahList
              surahs={surahs}
              onSurahSelect={handleSurahSelect}
              onSearch={handleSearch}
            />
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-transparent text-white antialiased">
      <div className="container mx-auto max-w-2xl p-4">
        {renderContent()}
      </div>
    </div>
  );
};

export default App;