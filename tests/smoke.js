
import http from 'k6/http';
import { sleep } from 'k6';

export const options = {
    vus: 1,
    iterations: 5,
};

const BASE_URL = __ENV.BASE_URL || 'http://127.0.0.1:3000';

export default function () {
    const response = http.get(`${BASE_URL}/api/health`);

    console.log(`Response status: ${response.status}`);

    sleep(1);
}
 