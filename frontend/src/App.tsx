import { useState } from 'react';
import { Scale } from 'lucide-react';
import styles from './App.module.css';
import UploadSection from './components/UploadSection.tsx';
import AnalysisResultView from './components/AnalysisResult.tsx';
import type { ContractAnalysis } from './types.ts';

function App() {
  const [analysis, setAnalysis] = useState<ContractAnalysis | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleUpload = async (file: File) => {
    setIsLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      // Use the environment variable for production, or fallback to local port
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8081';
      const response = await fetch(`${apiUrl}/api/contract/analyze`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || 'Failed to analyze contract');
      }

      const data: ContractAnalysis = await response.json();
      setAnalysis(data);
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setAnalysis(null);
    setError(null);
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <div className={styles.iconWrapper}>
            <Scale size={28} strokeWidth={2.5} />
          </div>
          <h1 className={styles.title}>ContractMind</h1>
        </div>
        <p className={styles.subtitle}>
          Upload legal contracts and let AI extract risks, summarize clauses, and simplify the legal jargon instantly.
        </p>
      </header>

      <main className={styles.main}>
        {error && (
          <div style={{ padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', border: '1px solid var(--danger)', textAlign: 'center' }}>
            {error}
          </div>
        )}

        {!analysis && (
          <UploadSection onUpload={handleUpload} isLoading={isLoading} />
        )}

        {analysis && (
          <AnalysisResultView analysis={analysis} onReset={handleReset} />
        )}
      </main>

      <footer className={styles.footer}>
        <p>© {new Date().getFullYear()} ContractMind. Professional AI Contract Analysis.</p>
      </footer>
    </div>
  );
}

export default App;
