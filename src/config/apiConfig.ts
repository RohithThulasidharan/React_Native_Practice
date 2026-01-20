const API_SCHEME = "https";
const API_HOST = "boringapi.com";
const API_VERSION = "api/v1";

export const API_BASE_URL = `${API_SCHEME}://${API_HOST}/${API_VERSION}`;

export const defaultHeaders = {
    Accept: "application/json",
    'Content-Type': "application/json"
};

export const fetchOptions = {
    cache: 'no-store',
    credentials: 'same-origin'
}


export const STAR_WARS_API = "https://swapi.py4e.com/api/";