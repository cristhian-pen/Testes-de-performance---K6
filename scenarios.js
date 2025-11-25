//shared iterations
//numero fixo de vus completa um numero fixo de iterações
/* import { sleep } from 'k6';
import http from 'k6/http';

export const options = { 
    scenarios: {
        contacts:{
            executor: 'shared-iterations',
            vus: 10,
            iterations: 200,
            maxDuration: '30s'
        },
    },
};

export default function(){
    http.get('https://test-api.k6.io/contacts.php');
    sleep(0.5)
} */

//per-vu-iteration
// cada vu executa um numero exato de iterações

/* import { sleep } from 'k6';
import http from 'k6/http';

export const options2 = { 
    scenarios: {
        contacts:{
            executor: 'per-vu-iterations',
            vus: 10,
            iterations: 20,
            maxDuration: '30s'
        },
    },
};

export default function(){
    http.get('https://test-api.k6.io/contacts.php');
    sleep(0.5)
} */

//constant-vus
//numero fixo de vus executam quantas requisições forem possivel

/* import { sleep } from 'k6';
import http from 'k6/http';

export const options = { 
    scenarios: {
        contacts:{
            executor: 'constant-vus',
            vus: 10,
            duration: '30s'
        },
    },
};

export default function(){
    http.get('https://test-api.k6.io/contacts.php');
    sleep(0.5)
} */

//constant-arrival-rate
//numero fixo de iterações iniciados pelo k6 || novas iterações iniciadas enquanto houver VUs disponiveis

import { sleep } from 'k6';
import http from 'k6/http';

export const options = { 
    scenarios: {
        contacts:{
            executor: 'constant-arrival-rate',
            duration: '30s',
            rate: 30,
            timeUnit: '1s',
            preAllocatedVus: 50,
        },
    },
};

export default function(){
    http.get('https://test-api.k6.io/contacts.php');
    sleep(0.5)
}

//para estudo
//ramping-vus | ramping-arrival-rate | externally-controlled