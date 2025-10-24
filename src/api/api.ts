const URL = import.meta.env.VITE_URL_API;

const api = async <T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> => {
  const isFormData = options.body instanceof FormData;

  const config: RequestInit = {
    ...options,
    headers: {
      ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
      ...options.headers,
    },
  };

  const response = await fetch(`${URL}${endpoint}`, config);

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Error ${response.status}: ${errorText}`);
  }

  try {
    return await response.json();
  } catch {
    return null as T;
  }
};

export default api;
