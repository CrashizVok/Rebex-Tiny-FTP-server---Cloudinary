import { useState } from 'react';
import { FaServer, FaCloud } from 'react-icons/fa';
import FileUpload from './FileUpload.jsx';
import FileList from './FileList.jsx';

// Backend base URL; Vite exposes VITE_* env vars via import.meta.env
const API = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Page with an uploader and a file list for each target (FTP, Cloudinary).
 * @returns {JSX.Element}
 */
export default function UploadPage() {
  const [ftpKey, setFtpKey] = useState(0);
  const [cloudKey, setCloudKey] = useState(0);

  return (
    <main className="page">
      <h1>File Upload</h1>
      <div className="columns">
        <div className="column">
          <FileUpload
            title="FTP Upload"
            icon={<FaServer />}
            endpoint={`${API}/api/upload/ftp`}
            onUploaded={() => setFtpKey(ftpKey + 1)}
          />
          <FileList title="FTP Files" endpoint={`${API}/api/files/ftp`} refreshKey={ftpKey} />
        </div>
        <div className="column">
          <FileUpload
            title="Cloudinary Image Upload"
            icon={<FaCloud />}
            endpoint={`${API}/api/upload/cloudinary`}
            accept="image/*"
            imageOnly
            onUploaded={() => setCloudKey(cloudKey + 1)}
          />
          <FileList
            title="Cloudinary Images"
            endpoint={`${API}/api/files/cloudinary`}
            refreshKey={cloudKey}
            imageOnly
          />
        </div>
      </div>
    </main>
  );
}
