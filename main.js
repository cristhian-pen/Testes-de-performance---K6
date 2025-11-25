//inicialização

import sleep from 'k6';

// configuração

export const options = {
   vus: 1,
   duration: '10s' 
}

// execução ou codigo vu
export default function() {
    console.log("testando k6, hello world");
    sleep(1);
}

// desmontagem

export function teardown(data){
    console.log(data)
}