import { useEffect, useRef, useState } from 'react';
import { FaUpload, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';

/**
 * Upload form: picks a file, previews images, and POSTs it as multipart/form-data.
 * @param {object} props
 * @param {string} props.title Card heading
 * @param {JSX.Element} props.icon Icon shown beside the heading
 * @param {string} props.endpoint Upload URL; server reads the "file" field
 * @param {string} [props.accept] Input accept filter, e.g. "image/*"
 * @param {boolean} [props.imageOnly] Reject non-images and show a preview
 * @param {() => void} [props.onUploaded] Called after a successful upload
 * @returns {JSX.Element}
 */
export default function FileUpload({ title, icon, endpoint, accept, imageOnly, onUploaded }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (!file || !imageOnly) {
      setPreview(null);
      return;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file, imageOnly]);

  const clearFile = () => {
    setFile(null);
    if (inputRef.current) {
      inputRef.current.value = '';
    }
  };

  const handleChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) {
      setFile(null);
      return;
    }
    if (imageOnly && !selected.type.startsWith('image/')) {
      toast.error('Only images are allowed');
      clearFile();
      return;
    }
    setFile(selected);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      return;
    }
    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('file', file);
      const res = await fetch(endpoint, { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Upload failed');
      }
      toast.success(data.message);
      clearFile();
      if (onUploaded) {
        onUploaded();
      }
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h2>
        {icon} {title}
      </h2>

      <input ref={inputRef} type="file" accept={accept} onChange={handleChange} />

      {file && (
        <p className="filename">
          <span>{file.name}</span>
          <button type="button" className="icon-btn" onClick={clearFile}>
            <FaTimes />
          </button>
        </p>
      )}
      {preview && <img className="preview" src={preview} alt="preview" />}

      <button type="submit" disabled={!file || loading}>
        <FaUpload /> {loading ? 'Uploading...' : 'Upload'}
      </button>
    </form>
  );
}
