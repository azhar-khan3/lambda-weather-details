import axios from 'axios';
import { ErrorResponse, WeatherInput, WeatherResponse } from './interfaces';

export const weatherHandler = async (
    event: WeatherInput
): Promise<any> => {

    const { city } = event;
    if (!city) {
        return { error: 'City is required.' };
    }
    try {
        const response = await axios.get(
            'https://api.openweathermap.org/data/2.5/weather',
            {
                params: {
                    q: city,
                    appid: 'b8e53fa9ca0a8c67ae37ca882bf4aa3a',
                },
            }
        );

        const { name, main, weather } = response.data;
        const result: WeatherResponse = {
            city: name,
            temp: parseFloat((main.temp - 273.15).toFixed(2)), // Kelvin to Celsius
            conditions: weather[0]?.main || 'Unknown',
        };
        console.log("_____46", result)
        return result;
    } catch (error: any) {
        if (axios.isAxiosError(error)) {
            const status = error.response?.status;
            if (status === 404) {
                return { error: `City "${city}" not found.` };
            } else if (status === 429) {
                return { error: 'Rate limit exceeded. Please try again later.' };
            }
        }

        return { error: 'Unexpected error fetching weather data.' };
    }
};
