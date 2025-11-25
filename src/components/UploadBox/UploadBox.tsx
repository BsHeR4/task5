import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import type { UploadBoxProps } from '../../interfaces'
import styles from './UploadBox.module.css'


const UploadBox = ({ name, onFileSelect, className, value }: UploadBoxProps) => {

    const inputRef = useRef<HTMLInputElement | null>(null);

    const [preview, setPreview] = useState<string | null>(null);

    useEffect(() => {
        if (value) {
            setPreview(value);
        }
    }, [value]);


    const handleBoxClick = () => {
        if (inputRef.current) inputRef.current.click();
    };

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0] ?? null;

        onFileSelect(file);

        if (file) {
            const fileURL = URL.createObjectURL(file);
            setPreview(fileURL);
        }
    };

    return (
        <div className={`mb-0 h-100 ${styles.fileUpload} ${className}`}>
            <div
                onClick={handleBoxClick}
                className={`border-2 d-flex justify-content-center align-items-center ${styles.uploadBox}`}
            >
                {preview ? (
                    <img
                        src={preview}
                        alt="preview"
                        className={styles.preview}
                    />
                ) : (
                    <img src="/assets/imgs/UploadIcon.png" alt="" />
                )}
            </div>

            <input
                ref={inputRef}
                type="file"
                name={name}
                style={{ display: "none" }}
                onChange={handleFileChange}
                accept="image/*"
            />
        </div>
    )
}

export default UploadBox
