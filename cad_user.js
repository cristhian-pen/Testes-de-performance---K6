import http from 'k6/http';
import { check, sleep } from 'k6';
//import { SharedArray } from 'k6/data';


export const options = {
    stages: [
        {duration: '10s', target: 10},
        //{duration: '10s', target: 10},
        //{duration: '10s', target: 0}
    ],
    thresholds: {
        checks: ['rate > 0.95'],
        http_req_failed: ['rate < 0.01'],
        http_req_duration: ['p(95) < 500']
    }
}

//dinamismo das informações que podem ser utilizadas no teste de carga
/* const data = new SharedArray('Leitura_json', () => {
    return JSON.parse(open('dados.json')).crocodiles
}) */

export default function(){
    /* const crocodiles = data[Math.floor(Math.random() * data.length)].id;
    console.log(crocodiles) */
    const USER = `${Math.random()}@mail.com` ;
    const pass = 'user123';
    const BASE_URL = `https://test-api.k6.io/`;

    console.log(USER + pass)

    const res = http.post(`${BASE_URL}/user/register`, {
        username: USER,
        firstname: 'crocodile',
        lastname: 'dino',
        email: USER,
        password: pass
    });
    check(res, {
        'sucesso ao registrar': (r) => r.status === 201
    });

    sleep(1);
}