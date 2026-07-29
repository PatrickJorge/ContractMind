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
        alert("Please upload a valid PDF file.");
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
            <h3 className={styles.title}>Analyzing Contract...</h3>
            <p className={styles.subtitle}>Our AI is reading and processing the legal terms.</p>
          </div>
        ) : (
          <div className={styles.content}>
            <div className={styles.iconCircle}>
              <Upload size={32} />
            </div>
            <h3 className={styles.title}>Upload your Contract (PDF)</h3>
            <p className={styles.subtitle}>Drag and drop your file here, or click to browse</p>
            <button className={styles.uploadButton}>
              <FileText size={18} />
              Select File
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
