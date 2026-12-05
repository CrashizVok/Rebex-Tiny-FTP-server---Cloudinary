import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';

/**
 * Fetches and displays uploaded files from a GET endpoint.
 * @param {object} props
 * @param {string} props.title Card heading
 * @param {string} props.endpoint URL returning [{ name, url? }]; without `url`, links to `${endpoint}/:name`
 * @param {number} props.refreshKey Change this value to trigger a refetch
 * @param {boolean} [props.imageOnly] Show thumbnails for items that have a url
 * @returns {JSX.Element}
 */
export default function FileList({ title, endpoint, refreshKey, imageOnly }) {
  const [files, setFiles] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(endpoint);
        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not load files');
        }
        setFiles(data);
      } catch (err) {
        toast.error(err.message);
      }
    };
    load();
  }, [endpoint, refreshKey]);

  return (
    <section className="card">
      <h2>{title}</h2>
      {files.length === 0 && <p>No files yet</p>}
      <ul className="file-list">
        {files.map((f) => {
          const href = f.url || `${endpoint}/${encodeURIComponent(f.name)}`;
          return (
            <li key={f.name}>
              {imageOnly && f.url && <img src={f.url} alt={f.name} />}
              <a href={href} target="_blank" rel="noreferrer">
                {f.name}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
