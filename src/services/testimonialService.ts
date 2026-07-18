import axios from 'axios';

export interface Testimonial {
    title: string;
    content: string;
}

const PROXY_URL = "https://proxy.cors.sh/";
const API_URL = "https://www.astroved.com/wp-json/api/v1/testimonials";

export async function fetchTestimonialsData(): Promise<Testimonial[]> {
    try {
        const response = await axios.get(`${PROXY_URL}${API_URL}`);
        const data = response.data;
        if (Array.isArray(data)) {
            return data;
        }
        throw new Error("Unexpected API response structure");
    } catch (error) {
        throw new Error("Failed to fetch testimonials");
    }
}