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
          <h2 className={styles.title}>Resultados da Análise</h2>
          <p className={styles.subtitle}>Documento: {analysis.fileName}</p>
        </div>
        <button className={styles.resetButton} onClick={onReset}>
          <RefreshCcw size={16} />
          Analisar Outro
        </button>
      </div>

      <div className={styles.grid}>
        {/* Executive Summary */}
        <div className={`${styles.card} ${styles.fullWidth}`}>
          <div className={styles.cardHeader}>
            <FileText className={styles.iconInfo} size={24} />
            <h3>Resumo Executivo</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.executiveSummary}</p>
          </div>
        </div>

        {/* Legal Risks */}
        <div className={`${styles.card} ${styles.dangerCard}`}>
          <div className={styles.cardHeader}>
            <ShieldAlert className={styles.iconDanger} size={24} />
            <h3>Riscos Jurídicos</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.legalRisks}</p>
          </div>
        </div>

        {/* Fines */}
        <div className={`${styles.card} ${styles.warningCard}`}>
          <div className={styles.cardHeader}>
            <AlertCircle className={styles.iconWarning} size={24} />
            <h3>Multas e Penalidades</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.fines}</p>
          </div>
        </div>

        {/* Deadlines */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <Calendar className={styles.iconInfo} size={24} />
            <h3>Prazos Importantes</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.deadlines}</p>
          </div>
        </div>

        {/* Important Clauses */}
        <div className={styles.card}>
          <div className={styles.cardHeader}>
            <BookOpen className={styles.iconInfo} size={24} />
            <h3>Cláusulas Principais</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.importantClauses}</p>
          </div>
        </div>

        {/* Simplified Language */}
        <div className={`${styles.card} ${styles.fullWidth} ${styles.accentCard}`}>
          <div className={styles.cardHeader}>
            <FileText className={styles.iconAccent} size={24} />
            <h3>Tradução Simplificada (Linguagem Clara)</h3>
          </div>
          <div className={styles.cardBody}>
            <p>{analysis.simplifiedLanguage}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
