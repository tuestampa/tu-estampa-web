import axios from "axios";

const API_URL = "http://localhost:3001/v1";

export interface HelpCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
}
export interface Help {
  id: string;
  name: string;
  category: { id: string; name: string };
  content: string;
}

export const getHelpCategories = async (): Promise<HelpCategory[]> => {
  try {
    const response = await axios.get<HelpCategory[]>(
      `${API_URL}/helps/categories`
    );
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching help categories:", error);
    return [];
  }
};

export const getHelp = async (): Promise<Help[]> => {
  try {
    const response = await axios.get<Help[]>(`${API_URL}/helps`);
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching help", error);
    return [];
  }
};
