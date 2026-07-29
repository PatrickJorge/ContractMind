import type { ContractAnalysis } from '../types.ts';
import { ShieldAlert, FileText, AlertCircle, Calendar, RefreshCcw, BookOpen } from 'lucide-react';
import styles from './AnalysisResult.module.css';

interface Props {
  analysis: ContractAnalysis;
  onReset: () => void;
}

export default function AnalysisResultView({ analysis, onReset }: Props) {
  return (
    <div className={`${styles.container} animate-fade-in`}>
      <div className={styles.header}>
        <div>
          <h2 className={styles.title}>Analysis Results</h2>
          <p className={styles.subtitle}>Document: {analysis.fileName}</p>
        </div>
        <button className={styles.resetButton} onClick={onReset}>
          <RefreshCcw size={16} />
          Analyze Another
        </button>
      </div>

      <div className={styles.grid}>
        {/* Executive Summary */}
        <div className={`${styles.card} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <FileText className={styles.iconInfo} size={24} />
            <h3>Executive Summary</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.executiveSummary}</p>
          </div>
        </div>

        {/* Legal Risks */}
        <div className={`${styles.card} ${styles.dangerCard}`}>
          <div className={styles.cardHeader}>
            <ShieldAlert className={styles.iconDanger} size={24} />
            <h3>Legal Risks</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.legalRisks}</p>
          </div>
        </div>

        {/* Fines */}
        <div className={`${styles.card} ${styles.warningCard}`}>
          <div className={styles.cardHeader}>
            <AlertCircle className={styles.iconWarning} size={24} />
            <h3>Fines & Penalties</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.fines}</p>
          </div>
        </div>

        {/* Deadlines */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Calendar className={styles.iconInfo} size={24} />
            <h3>Important Deadlines</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.deadlines}</p>
          </div>
        </div>

        {/* Important Clauses */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <BookOpen className={styles.iconInfo} size={24} />
            <h3>Key Clauses</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.importantClauses}</p>
          </div>
        </div>

        {/* Simplified Language */}
        <div className={`${styles.card} ${styles.fullWidth} ${styles.accentCard}`}>
          <div className={styles.cardHeader}>
            <FileText className={styles.iconAccent} size={24} />
            <h3>Simplified Translation (Plain Language)</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.simplifiedLanguage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
