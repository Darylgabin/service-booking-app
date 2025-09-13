// src/components/DocumentUploader.js
import React from 'react';

export default function DocumentUploader({ onChange }){
  const handleFiles = e => {
    const files = Array.from(e.target.files);
    // send files to parent as mock
    onChange(files);
  };

  return (
    <div className="doc-uploader">
      <label>
        Upload documents (passport, diplomas, etc.)
        <input type="file" multiple onChange={handleFiles} />
      </label>
    </div>
  );
}
