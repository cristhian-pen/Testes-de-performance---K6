//Importação
import http from 'k6/http';
import {check} from 'k6';
import { Counter, Gauge, Rate, Trend } from 'k6/metrics'

//configuração
export const options = {
    vus: 1,
    duration: '3s',
    thresholds: {
        http_req_failed: ['rate < 0.01'],
        http_req_duration: [{threshold: 'p(95) < 20', abortOnFail: true, delayAbortEval: '10s'}],
        checks: ['rate > 0.99']
    }
}

//criação de metricas personalizadas
//contador
const requests = new Counter('req_count');
//medidor
const gauge = new Gauge('blocked_time');
//taxa
const rate = new Rate('tax_req_200');
//tendencia
const tranding = new Trend('waiting_tax');

//execução
export default function(){
    const res = http.get('http://test.k6.io/');
    requests.add(1);
    gauge.add(res.timings.blocked);
    rate.add(res.status === 200);
    tranding.add(res.timings.waiting);
}

