import api, { unwrap } from './api';

export async function uploadFile(uri, fileName = 'upload.jpg', mimeType = 'image/jpeg') {
  const formData = new FormData();
  formData.append('file', {
    uri,
    name: fileName,
    type: mimeType,
  });
  const response = await api.post('/uploads', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return unwrap(response);
}

export default { uploadFile };
