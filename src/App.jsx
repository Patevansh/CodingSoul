import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeProvider';
import Header from './components/Header';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import AnimatedBackground from './components/AnimatedBackground';
import './App.css';

const BubbleSortVisualizer = lazy(() => import('./components/BubbleSortVisualizer'));
const QuickSortVisualizer = lazy(() => import('./components/QuickSortVisualizer'));
const BinarySearchVisualizer = lazy(() => import('./components/BinarySearchVisualizer'));
const LinearSearchVisualizer = lazy(() => import('./components/LinearSearchVisualizer'));
const MergeSortVisualizer = lazy(() => import('./components/MergeSortVisualizer'));
const SelectionSortVisualizer = lazy(() => import('./components/SelectionSortVisualizer'));
const InsertionSortVisualizer = lazy(() => import('./components/InsertionSortVisualizer'));
const StackVisualizer = lazy(() => import('./components/StackVisualizer'));
const QueueVisualizer = lazy(() => import('./components/QueueVisualizer'));
const LinkedListVisualizer = lazy(() => import('./components/LinkedListVisualizer'));
const BinaryTreeVisualizer = lazy(() => import('./components/BinaryTreeVisualizer'));
const GraphVisualizer = lazy(() => import('./components/GraphVisualizer'));
const AlgorithmsPage = lazy(() => import('./components/AlgorithmsPage'));
const DataStructuresPage = lazy(() => import('./components/DataStructuresPage'));
const ComplexityPage = lazy(() => import('./components/ComplexityPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const SettingsPage = lazy(() => import('./components/SettingsPage'));

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <AnimatedBackground />
          <Header />
          <main>
            <Suspense fallback={<div role="status">Loading page...</div>}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/algorithms" element={<AlgorithmsPage />} />
                <Route path="/data-structures" element={<DataStructuresPage />} />
                <Route path="/complexity" element={<ComplexityPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="/bubble-sort" element={<BubbleSortVisualizer />} />
                <Route path="/quick-sort" element={<QuickSortVisualizer />} />
                <Route path="/merge-sort" element={<MergeSortVisualizer />} />
                <Route path="/selection-sort" element={<SelectionSortVisualizer />} />
                <Route path="/insertion-sort" element={<InsertionSortVisualizer />} />
                <Route path="/binary-search" element={<BinarySearchVisualizer />} />
                <Route path="/linear-search" element={<LinearSearchVisualizer />} />
                <Route path="/stack" element={<StackVisualizer />} />
                <Route path="/queue" element={<QueueVisualizer />} />
                <Route path="/linked-list" element={<LinkedListVisualizer />} />
                <Route path="/binary-tree" element={<BinaryTreeVisualizer />} />
                <Route path="/graph" element={<GraphVisualizer />} />
                <Route path="/bfs" element={<GraphVisualizer algorithm="bfs" />} />
                <Route path="/dfs" element={<GraphVisualizer algorithm="dfs" />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
