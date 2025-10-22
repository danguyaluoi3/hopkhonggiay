import axios from 'axios';

export const getMeetings = async (token) => {
  const res = await axios.get('http://localhost:4000/api/search/meetings', {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data.meetings;
};