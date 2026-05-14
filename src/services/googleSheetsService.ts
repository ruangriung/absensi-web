import { API_KEY, SPREADSHEET_ID } from '../utils/constants';

const BASE_URL = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}`;

export const fetchSheetData = async (range: string, accessToken?: string) => {
  const url = accessToken
    ? `${BASE_URL}/values/${range}`
    : `${BASE_URL}/values/${range}?key=${API_KEY}`;

  const headers: HeadersInit = accessToken ? { Authorization: `Bearer ${accessToken}` } : {};

  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`Failed to fetch ${range}`);
  }
  const data = await response.json();
  return data.values || [];
};

export const appendSheetData = async (range: string, values: any[][], accessToken: string) => {
  const url = `${BASE_URL}/values/${range}:append?valueInputOption=USER_ENTERED`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ values }),
  });
  if (!response.ok) {
    throw new Error(`Failed to append to ${range}`);
  }
  return response.json();
};

export const updateSheetData = async (range: string, values: any[][], accessToken: string) => {
  const url = `${BASE_URL}/values/${range}?valueInputOption=USER_ENTERED`;
  const response = await fetch(url, {
    method: 'PUT',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ values }),
  });
  if (!response.ok) {
    throw new Error(`Failed to update ${range}`);
  }
  return response.json();
};

export const clearSheetData = async (range: string, accessToken: string) => {
  const url = `${BASE_URL}/values/${range}:clear`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error(`Failed to clear ${range}`);
  }
  return response.json();
};
