//import { hostname } from "os";
import {serve} from "bun"

serve({
    fetch(request){
        const url = new URL(request.url);
        if (url.pathname === '/') {
            return new Response('Hello Mr.Nitin Shelar', {status: 200})
        } else if (url.pathname === '/mr-name') {
            return new Response('js is a good option', {status: 200})
        } else {
            return new Response('404 not found', {status: 404})
        }
    },
    port: 3000,
    hostname: '127.0.0.1'
})