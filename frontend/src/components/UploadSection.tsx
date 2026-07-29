import { useState, useRef } from 'react';
import { Upload, FileText, Loader2 } from 'lucide-react';
import styles from './UploadSection.module.css';

interface UploadSectionProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
}

export default function UploadSection({ onUpload, isLoading }: UploadSectionProps) {
  const [dragActive, setDragActive] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type === 'application/pdf') {
        onUpload(file);
      } else {
        alert("Por favor, envie um arquivo PDF válido.");
      }
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      onUpload(e.target.files[0]);
    }
  };

  const onButtonClick = () => {
    inputRef.current?.click();
  };

  return (
    <div className={styles.uploadContainer}>
      <div 
        className={`${styles.dropZone} ${dragActive ? styles.dragActive : ''} ${isLoading ? styles.disabled : ''}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={!isLoading ? onButtonClick : undefined}
      >
        <input 
          ref={inputRef}
          type="file" 
          accept="application/pdf" 
          onChange={handleChange} 
          className={styles.fileInput} 
          disabled={isLoading}
        />
        
        {isLoading ? (
          <div className={styles.content}>
            <Loader2 size={48} className={styles.spinner} />
            <h3 className={styles.title}>Analisando Contrato...</h3>
            <p className={styles.subtitle}>Nossa IA está lendo e processando os termos jurídicos.</p>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.iconCircle}>
              <Upload size={32} />
            </div>
            <h3 className={styles.title}>Envie seu Contrato (PDF)</h3>
            <p className={styles.subtitle}>Arraste e solte o arquivo aqui, ou clique para buscar</p>
            <button className={styles.uploadButton}>
              <FileText size={18} />
              Selecionar Arquivo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
