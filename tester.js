import http from 'k6/http';
import { check, group } from 'k6';


export const options = {
    vus: 1,
    duration: '3s',
    tags: {
        name: "meu-test"
    },
    thresholds: {
        'http_req_duration{tipo:busca-todos}': ['p(95) < 500']
    }
}

const id = 7;

export default function(){
    group('exemplo post', () => {
        const req = http.get('https://test-api.k6.io/public/crocodiles/', {
            tags: {
                tipo: "busca-todos"
            }
        });
        check(req, {

        })
    })
}