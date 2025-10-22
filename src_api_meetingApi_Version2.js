import axiosClient from './axiosClient';

export const getMeetings = async (params) => {
  const res = await axiosClient.get('/search/meetings', { params });
  return res.data.meetings;
};